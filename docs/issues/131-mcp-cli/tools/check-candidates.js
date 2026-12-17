#!/usr/bin/env node
// Validates #131 candidate YAML files against schema.json plus the evaluation rules:
// track A candidates need stars > 100, stars_checked is not in the future, every
// "not verified" value is listed in not_verified, env entries are names, and no
// string carries a common token prefix. Duplicate repo values across files are
// warnings (the same repo may repeat inside one file, as a monorepo does).
//
//   node docs/issues/131-mcp-cli/tools/check-candidates.js [files...]
//
// With no arguments, checks docs/issues/131-mcp-cli/data/*.yaml.
// Errors exit 1. Uses the js-yaml devDependency only.
"use strict";

const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");

const SCHEMA_PATH = path.join(__dirname, "..", "schema.json");
const DATA_DIR = path.join(__dirname, "..", "data");

// Token prefixes at a boundary. "sk-" is not matched inside words such as "ask-user".
const TOKEN_PATTERNS = [
  ["ghp_", /ghp_[A-Za-z0-9]/],
  ["sk-", /(?:^|[^A-Za-z0-9])sk-[A-Za-z0-9]/],
  ["xox", /(?:^|[^A-Za-z0-9])xox/],
  ["AKIA", /(?:^|[^A-Za-z0-9])AKIA/],
];

function loadSchema() {
  return JSON.parse(fs.readFileSync(SCHEMA_PATH, "utf8"));
}

function isIsoDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const year = Number(value.slice(0, 4));
  const month = Number(value.slice(5, 7));
  const day = Number(value.slice(8, 10));
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

// js-yaml turns an unquoted YYYY-MM-DD into a Date. Keep the calendar day in UTC.
function normalize(value) {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? value : value.toISOString().slice(0, 10);
  }
  if (Array.isArray(value)) return value.map(normalize);
  if (value && typeof value === "object") {
    const out = {};
    for (const [key, child] of Object.entries(value)) out[key] = normalize(child);
    return out;
  }
  return value;
}

function deref(schema, root) {
  let current = schema;
  for (let depth = 0; depth < 16 && current && current.$ref; depth++) {
    const ref = current.$ref;
    if (!ref.startsWith("#/")) throw new Error(`unsupported $ref ${ref}`);
    let node = root;
    for (const part of ref.slice(2).split("/")) {
      const key = part.replace(/~1/g, "/").replace(/~0/g, "~");
      if (!node || !Object.prototype.hasOwnProperty.call(node, key)) throw new Error(`unresolved $ref ${ref}`);
      node = node[key];
    }
    current = node;
  }
  return current;
}

function jsonType(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (typeof value === "number") return Number.isInteger(value) ? "integer" : "number";
  return typeof value;
}

function typeOk(value, type) {
  const types = Array.isArray(type) ? type : [type];
  const actual = jsonType(value);
  return types.some((expected) => expected === actual || (expected === "number" && actual === "integer"));
}

function joinPath(parent, child) {
  if (typeof child === "number") return `${parent}[${child}]`;
  if (!parent) return String(child);
  return `${parent}.${child}`;
}

function loc(instancePath) {
  return instancePath || "document";
}

function validate(value, schema, root, instancePath, errors) {
  schema = deref(schema, root);

  if (Array.isArray(schema.oneOf)) {
    const branchErrors = schema.oneOf.map((branch) => {
      const found = [];
      validate(value, branch, root, instancePath, found);
      return found;
    });
    const matched = branchErrors.filter((found) => found.length === 0).length;
    if (matched !== 1) {
      const detail = branchErrors.map((found, index) => `#${index + 1} ${found[0] || "ok"}`).join("; ");
      errors.push(`${loc(instancePath)} must match exactly one alternative (${matched} matched): ${detail}`);
    }
  }

  if (schema.type && !typeOk(value, schema.type)) {
    const expected = Array.isArray(schema.type) ? schema.type.join(" or ") : schema.type;
    errors.push(`${loc(instancePath)} must be ${expected}`);
    return;
  }

  if (Object.prototype.hasOwnProperty.call(schema, "const") && value !== schema.const) {
    errors.push(`${loc(instancePath)} must be ${JSON.stringify(schema.const)}`);
  }

  if (Array.isArray(schema.enum) && !schema.enum.includes(value)) {
    errors.push(`${loc(instancePath)} must be one of ${schema.enum.map((item) => JSON.stringify(item)).join(", ")}`);
  }

  if (typeof value === "string") {
    if (typeof schema.minLength === "number" && value.length < schema.minLength) {
      errors.push(`${loc(instancePath)} must be at least ${schema.minLength} character(s)`);
    }
    if (typeof schema.pattern === "string" && !new RegExp(schema.pattern).test(value)) {
      errors.push(`${loc(instancePath)} must match ${schema.pattern}`);
    }
    if (schema.format === "date" && !isIsoDate(value)) {
      errors.push(`${loc(instancePath)} must be a real YYYY-MM-DD date`);
    }
  }

  if (typeof value === "number") {
    if (typeof schema.minimum === "number" && value < schema.minimum) {
      errors.push(`${loc(instancePath)} must be >= ${schema.minimum}`);
    }
    if (typeof schema.maximum === "number" && value > schema.maximum) {
      errors.push(`${loc(instancePath)} must be <= ${schema.maximum}`);
    }
  }

  if (Array.isArray(value)) {
    if (typeof schema.minItems === "number" && value.length < schema.minItems) {
      errors.push(`${loc(instancePath)} must have at least ${schema.minItems} item(s)`);
    }
    if (schema.uniqueItems) {
      const seen = new Set(value.map((item) => JSON.stringify(item)));
      if (seen.size !== value.length) errors.push(`${loc(instancePath)} must contain unique items`);
    }
    if (schema.items) {
      value.forEach((item, index) => validate(item, schema.items, root, joinPath(instancePath, index), errors));
    }
  }

  if (value && typeof value === "object" && !Array.isArray(value)) {
    const properties = schema.properties || {};
    for (const key of schema.required || []) {
      if (!Object.prototype.hasOwnProperty.call(value, key)) {
        errors.push(`${loc(instancePath)} missing required field "${key}"`);
      }
    }
    if (schema.additionalProperties === false) {
      for (const key of Object.keys(value)) {
        if (!Object.prototype.hasOwnProperty.call(properties, key)) {
          errors.push(`${loc(instancePath)} unexpected field "${key}"`);
        }
      }
    }
    for (const [key, propertySchema] of Object.entries(properties)) {
      if (Object.prototype.hasOwnProperty.call(value, key)) {
        validate(value[key], propertySchema, root, joinPath(instancePath, key), errors);
      }
    }
  }
}

function notVerifiedKeys(value, found) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return;
  for (const [key, child] of Object.entries(value)) {
    if (key === "not_verified") continue;
    if (child === "not verified") found.push(key);
    else notVerifiedKeys(child, found);
  }
}

function ruleErrors(doc) {
  const errors = [];
  for (const listName of ["candidates", "excluded"]) {
    const records = doc[listName];
    if (!Array.isArray(records)) continue;
    records.forEach((rec, index) => {
      if (!rec || typeof rec !== "object" || Array.isArray(rec)) return;
      const name = rec.name || rec.repo || "record";
      const where = `${listName}[${index}] ${name}`;
      const trackA = Array.isArray(rec.track) && rec.track.includes("A");
      if (listName === "candidates" && trackA) {
        if (typeof rec.stars !== "number" || !Number.isInteger(rec.stars) || rec.stars <= 100) {
          errors.push(`${where}: track A candidate has stars ${JSON.stringify(rec.stars)}; candidates need stars > 100 (lower counts go in excluded)`);
        }
      }
      if (typeof rec.stars_checked === "string" && isIsoDate(rec.stars_checked) && rec.stars_checked > todayIso()) {
        errors.push(`${where}: stars_checked ${rec.stars_checked} is in the future`);
      }
      const listed = new Set(Array.isArray(rec.not_verified) ? rec.not_verified : []);
      const found = [];
      notVerifiedKeys(rec, found);
      for (const key of found) {
        if (!listed.has(key)) errors.push(`${where}: "${key}" is "not verified" but absent from not_verified`);
      }
      if (Array.isArray(rec.env)) {
        rec.env.forEach((entry, envIndex) => {
          if (typeof entry !== "string" || entry.includes("=") || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(entry)) {
            errors.push(`${where}: env[${envIndex}] must be a variable name with no '='`);
          }
        });
      }
    });
  }
  return errors;
}

function tokenErrors(value, instancePath, errors) {
  if (typeof value === "string") {
    for (const [label, pattern] of TOKEN_PATTERNS) {
      if (pattern.test(value)) errors.push(`${loc(instancePath)} matches token pattern ${label}`);
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => tokenErrors(item, joinPath(instancePath, index), errors));
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      tokenErrors(child, joinPath(instancePath, key), errors);
    }
  }
}

function displayPath(file) {
  const relative = path.relative(process.cwd(), path.resolve(file));
  return relative.startsWith("..") ? path.resolve(file) : relative || file;
}

function loadDocument(file) {
  const parsed = yaml.load(fs.readFileSync(file, "utf8"));
  if (parsed == null) return { error: "document is empty" };
  return { doc: normalize(parsed) };
}

function defaultFiles() {
  if (!fs.existsSync(DATA_DIR)) return [];
  return fs
    .readdirSync(DATA_DIR)
    .filter((name) => name.endsWith(".yaml"))
    .sort()
    .map((name) => path.join(DATA_DIR, name));
}

function duplicateWarnings(parsed) {
  const byRepo = new Map();
  for (const { file, doc } of parsed) {
    for (const listName of ["candidates", "excluded"]) {
      const records = doc[listName];
      if (!Array.isArray(records)) continue;
      for (const rec of records) {
        if (!rec || typeof rec.repo !== "string") continue;
        if (!byRepo.has(rec.repo)) byRepo.set(rec.repo, new Set());
        byRepo.get(rec.repo).add(displayPath(file));
      }
    }
  }
  const warnings = [];
  for (const [repo, files] of byRepo) {
    if (files.size < 2) continue;
    const names = [...files].sort();
    const list = names.length === 2 ? `${names[0]} and ${names[1]}` : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
    warnings.push(`warning: duplicate repo ${repo} in ${list}`);
  }
  return warnings;
}

function checkFiles(files) {
  const schema = loadSchema();
  const errors = [];
  const parsed = [];
  for (const file of files) {
    const shown = displayPath(file);
    if (!fs.existsSync(file)) {
      errors.push(`${shown}: file not found`);
      continue;
    }
    try {
      const loaded = loadDocument(file);
      if (loaded.error) {
        errors.push(`${shown}: ${loaded.error}`);
        continue;
      }
      const local = [];
      validate(loaded.doc, schema, schema, "", local);
      local.push(...ruleErrors(loaded.doc));
      tokenErrors(loaded.doc, "", local);
      for (const message of local) errors.push(`${shown}: ${message}`);
      parsed.push({ file, doc: loaded.doc });
    } catch (err) {
      errors.push(`${shown}: ${err.message}`);
    }
  }
  return { errors, warnings: duplicateWarnings(parsed) };
}

function main(argv) {
  const requested = argv.slice(2);
  const files = requested.length ? requested : defaultFiles();
  const { errors, warnings } = checkFiles(files);
  for (const warning of warnings) console.error(warning);
  if (errors.length) {
    console.error("candidates check failed:");
    for (const error of errors) console.error(`  - ${error}`);
    return 1;
  }
  console.log(`candidates ok - ${files.length} file${files.length === 1 ? "" : "s"}`);
  return 0;
}

if (require.main === module) {
  process.exit(main(process.argv));
}
