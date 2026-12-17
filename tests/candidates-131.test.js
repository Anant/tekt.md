const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");
const yaml = require("js-yaml");

const root = path.join(__dirname, "..");
const script = path.join(root, "docs/issues/131-mcp-cli/tools/check-candidates.js");
const schemaPath = path.join(root, "docs/issues/131-mcp-cli/schema.json");

// Shape example for the schema. Not a research finding. Dates are in the past so
// stars_checked is not in the future whenever this runs.
const EXAMPLE_YAML = `
snapshot:
  checked: "2020-06-01"
  method: "Example for the schema. Not a research finding."
candidates:
  - name: Example MCP Server
    repo: https://github.com/example/example-mcp-server
    stars: 150
    stars_checked: "2020-06-01"
    license: MIT
    install: "npx -y example-mcp-server"
    platforms:
      - linux
      - macos
      - windows
    mcp: true
    cli: false
    track:
      - A
    source:
      - https://github.com/example/example-mcp-server
    commit: 0123456789abcdef0123456789abcdef01234567
    license_class: osi
    kind: mcp-server
    transport:
      - stdio
    needs_account: false
    env:
      - HOME
    maintainer: org
    last_push: "2020-05-01"
    archived: false
    stars_scope: repo
    category: files
    seen_in:
      - hermes
    agent_drivable:
      noninteractive: "yes"
      machine_output: "yes"
      exit_codes: "yes"
      auth_via_env: "no"
    on_shelf: filesystem
    related_issue: "#112"
    notes: "Reference shape for a track A candidate."
excluded: []
`.trim() + "\n";

const REQUIRED_FIELDS = [
  "name",
  "repo",
  "stars",
  "stars_checked",
  "license",
  "install",
  "platforms",
  "mcp",
  "cli",
  "track",
  "source",
];

const OPTIONAL_FIELDS = [
  "commit",
  "license_class",
  "kind",
  "transport",
  "needs_account",
  "env",
  "maintainer",
  "last_push",
  "archived",
  "stars_scope",
  "category",
  "seen_in",
  "agent_drivable",
  "on_shelf",
  "related_issue",
  "exclusion_reason",
  "not_verified",
  "notes",
];

function run(paths) {
  const result = spawnSync(process.execPath, [script, ...paths], { encoding: "utf8" });
  return {
    status: result.status,
    stdout: result.stdout || "",
    stderr: result.stderr || "",
  };
}

function withFiles(files, fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cand131-"));
  try {
    const paths = [];
    for (const [name, contents] of Object.entries(files)) {
      const file = path.join(dir, name);
      fs.writeFileSync(file, contents);
      paths.push(file);
    }
    return fn(paths);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function check(text, name = "fixture.yaml") {
  return withFiles({ [name]: text }, run);
}

function loadExample() {
  return yaml.load(EXAMPLE_YAML);
}

function checkDoc(doc, name) {
  return check(yaml.dump(doc), name);
}

function isoOffset(days) {
  const now = new Date();
  const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + days));
  return date.toISOString().slice(0, 10);
}

test("schema is draft 2020-12 and lists every record field", () => {
  const schema = JSON.parse(fs.readFileSync(schemaPath, "utf8"));
  assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema");
  assert.deepEqual(schema.required, ["snapshot", "candidates", "excluded"]);
  assert.deepEqual(Object.keys(schema.properties).sort(), ["candidates", "excluded", "snapshot", "surface"]);
  assert.deepEqual(schema.$defs.record.required, REQUIRED_FIELDS);
  assert.deepEqual(
    Object.keys(schema.$defs.record.properties).sort(),
    [...REQUIRED_FIELDS, ...OPTIONAL_FIELDS].sort()
  );
  assert.deepEqual(schema.$defs.surfaceItem.required, ["harness", "name", "type", "default", "source"]);
  assert.deepEqual(schema.$defs.snapshot.required, ["checked", "method"]);
});

test("example record exits 0", () => {
  const result = check(EXAMPLE_YAML);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /candidates ok - 1 file/);
  assert.equal(result.stderr, "");
});

test("unquoted YAML dates are accepted", () => {
  const text = EXAMPLE_YAML.replaceAll('"2020-06-01"', "2020-06-01").replaceAll('"2020-05-01"', "2020-05-01");
  const result = check(text);
  assert.equal(result.status, 0, result.stderr);
});

test("schema rejects a record missing any required field", () => {
  for (const field of REQUIRED_FIELDS) {
    const doc = loadExample();
    delete doc.candidates[0][field];
    const result = checkDoc(doc, `missing-${field}.yaml`);
    assert.equal(result.status, 1, field);
    assert.match(result.stderr, new RegExp(`missing required field "${field}"`));
  }
});

test("schema rejects malformed record fields", () => {
  const cases = [
    ["repo", "http://example.com/repo"],
    ["track", []],
    ["source", []],
    ["platforms", ["plan9"]],
    ["stars", -1],
    ["stars_checked", "2020-02-31"],
    ["commit", "abc"],
    ["mcp", "true"],
  ];
  for (const [field, value] of cases) {
    const doc = loadExample();
    doc.candidates[0][field] = value;
    const result = checkDoc(doc, `bad-${field}.yaml`);
    assert.equal(result.status, 1, `${field} should fail\n${result.stderr}`);
  }
});

test("track A stars of 100 in candidates exits 1 and 101 exits 0", () => {
  const low = loadExample();
  low.candidates[0].stars = 100;
  const lowResult = checkDoc(low, "stars-100.yaml");
  assert.equal(lowResult.status, 1);
  assert.match(lowResult.stderr, /stars > 100/);

  const high = loadExample();
  high.candidates[0].stars = 101;
  const highResult = checkDoc(high, "stars-101.yaml");
  assert.equal(highResult.status, 0, highResult.stderr);
});

test("track A stars of not verified in candidates exits 1", () => {
  const doc = loadExample();
  doc.candidates[0].stars = "not verified";
  doc.candidates[0].not_verified = ["stars"];
  const result = checkDoc(doc);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /stars > 100/);
});

test("track A with another track still needs stars > 100 in candidates", () => {
  const doc = loadExample();
  doc.candidates[0].track = ["A", "C"];
  doc.candidates[0].stars = 100;
  const result = checkDoc(doc);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /stars > 100/);
});

test("stars of 100 are allowed in excluded and on a non-A candidate", () => {
  const excluded = loadExample();
  const copy = { ...excluded.candidates[0] };
  copy.name = "Below floor";
  copy.repo = "https://github.com/example/below-floor";
  copy.stars = 100;
  copy.exclusion_reason = "stars <= 100";
  excluded.excluded = [copy];
  const excludedResult = checkDoc(excluded, "excluded.yaml");
  assert.equal(excludedResult.status, 0, excludedResult.stderr);

  const trackC = loadExample();
  trackC.candidates[0].track = ["C"];
  trackC.candidates[0].stars = 10;
  trackC.candidates[0].mcp = false;
  trackC.candidates[0].cli = true;
  const trackCResult = checkDoc(trackC, "track-c.yaml");
  assert.equal(trackCResult.status, 0, trackCResult.stderr);
});

test("future stars_checked exits 1 and today exits 0", () => {
  const future = loadExample();
  future.candidates[0].stars_checked = isoOffset(1);
  const futureResult = checkDoc(future, "future.yaml");
  assert.equal(futureResult.status, 1);
  assert.match(futureResult.stderr, /in the future/);

  const today = loadExample();
  const day = isoOffset(0);
  today.snapshot.checked = day;
  today.candidates[0].stars_checked = day;
  today.candidates[0].last_push = day;
  const todayResult = checkDoc(today, "today.yaml");
  assert.equal(todayResult.status, 0, todayResult.stderr);
});

test("not verified value absent from not_verified exits 1", () => {
  const doc = loadExample();
  doc.candidates[0].license = "not verified";
  doc.candidates[0].not_verified = [];
  const result = checkDoc(doc, "unlisted.yaml");
  assert.equal(result.status, 1);
  assert.match(result.stderr, /"license" is "not verified" but absent from not_verified/);
});

test("nested not verified must name the field that is set", () => {
  const missing = loadExample();
  missing.candidates[0].agent_drivable.exit_codes = "not verified";
  missing.candidates[0].not_verified = ["agent_drivable"];
  const missingResult = checkDoc(missing, "nested-missing.yaml");
  assert.equal(missingResult.status, 1);
  assert.match(missingResult.stderr, /"exit_codes" is "not verified" but absent from not_verified/);

  const listed = loadExample();
  listed.candidates[0].license = "not verified";
  listed.candidates[0].platforms = "not verified";
  listed.candidates[0].needs_account = "not verified";
  listed.candidates[0].agent_drivable.noninteractive = "not verified";
  listed.candidates[0].not_verified = ["license", "platforms", "needs_account", "noninteractive"];
  const listedResult = checkDoc(listed, "nested-listed.yaml");
  assert.equal(listedResult.status, 0, listedResult.stderr);
});

test("env value containing '=' exits 1", () => {
  const doc = loadExample();
  doc.candidates[0].env = ["HOME=/tmp"];
  const result = checkDoc(doc, "env.yaml");
  assert.equal(result.status, 1);
  assert.match(result.stderr, /env\[0\] must be a variable name with no '='/);
});

test("token-like strings exit 1", () => {
  const cases = [
    ["ghp_example", "ghp_"],
    ["sk-example", "sk-"],
    ["xoxb-example", "xox"],
    ["AKIAEXAMPLE", "AKIA"],
  ];
  for (const [token, label] of cases) {
    const doc = loadExample();
    doc.candidates[0].notes = `log line ${token}`;
    const result = checkDoc(doc, `token-${label.replace(/[^A-Za-z0-9]+/g, "")}.yaml`);
    assert.equal(result.status, 1, token);
    assert.match(result.stderr, new RegExp(`matches token pattern ${label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`));
  }
});

test("ordinary hyphenated words are not token matches", () => {
  const doc = loadExample();
  doc.candidates[0].notes = "Supports ask-user prompts and task-list output.";
  const result = checkDoc(doc, "words.yaml");
  assert.equal(result.status, 0, result.stderr);
});

test("duplicate repo across files is a warning and exits 0", () => {
  const left = loadExample();
  const right = loadExample();
  right.candidates[0].name = "Same repo, other file";
  const result = withFiles(
    { "left.yaml": yaml.dump(left), "right.yaml": yaml.dump(right) },
    run
  );
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /candidates ok - 2 files/);
  assert.match(result.stderr, /warning: duplicate repo https:\/\/github.com\/example\/example-mcp-server in/);
  assert.match(result.stderr, /left\.yaml/);
  assert.match(result.stderr, /right\.yaml/);
});

test("the same repo may repeat inside one file", () => {
  const doc = loadExample();
  const other = { ...doc.candidates[0], name: "Other directory" };
  other.source = ["https://github.com/example/example-mcp-server/tree/main/src/other"];
  doc.candidates.push(other);
  const result = checkDoc(doc, "monorepo.yaml");
  assert.equal(result.status, 0, result.stderr);
  assert.doesNotMatch(result.stderr, /duplicate/);
});

test("track B surface item accepts a pinned URL and not verified default", () => {
  const doc = loadExample();
  doc.surface = [
    {
      harness: "hermes",
      name: "terminal",
      type: "builtin-tool",
      default: "not verified",
      source: "https://github.com/example/hermes/blob/0123456789abcdef0123456789abcdef01234567/README.md",
    },
  ];
  const ok = checkDoc(doc, "surface.yaml");
  assert.equal(ok.status, 0, ok.stderr);

  doc.surface[0].source = "https://github.com/example/hermes/blob/main/README.md";
  const unpinned = checkDoc(doc, "unpinned.yaml");
  assert.equal(unpinned.status, 1);
  assert.match(unpinned.stderr, /surface\[0\]\.source/);
});

test("invalid YAML exits 1", () => {
  const result = check("candidates: [\n");
  assert.equal(result.status, 1);
  assert.match(result.stderr, /candidates check failed/);
});

test("full timestamps stay strings and fail the date check", () => {
  const unquoted = EXAMPLE_YAML.replace(
    'stars_checked: "2020-06-01"',
    "stars_checked: 2020-06-01T23:00:00-05:00"
  );
  const unquotedResult = check(unquoted, "timestamp-plain.yaml");
  assert.equal(unquotedResult.status, 1);
  assert.match(unquotedResult.stderr, /stars_checked/);
  assert.doesNotMatch(unquotedResult.stderr, /2020-06-02/);

  const quoted = EXAMPLE_YAML.replace(
    'stars_checked: "2020-06-01"',
    'stars_checked: "2020-06-01T23:00:00-05:00"'
  );
  const quotedResult = check(quoted, "timestamp-quoted.yaml");
  assert.equal(quotedResult.status, 1);
  assert.match(quotedResult.stderr, /stars_checked/);
});

test("pinned URL requires the SHA as its own path segment", () => {
  const sha = "0123456789abcdef0123456789abcdef01234567";
  const doc = loadExample();
  doc.surface = [
    {
      harness: "hermes",
      name: "terminal",
      type: "builtin-tool",
      default: "on",
      source: `https://github.com/example/hermes/blob/backport-${sha}/README.md`,
    },
  ];
  const branch = checkDoc(doc, "branch-sha.yaml");
  assert.equal(branch.status, 1);
  assert.match(branch.stderr, /surface\[0\]\.source/);

  doc.surface[0].source = `https://github.com/example/hermes/README.md?rev=${sha}`;
  const query = checkDoc(doc, "query-sha.yaml");
  assert.equal(query.status, 1);
  assert.match(query.stderr, /surface\[0\]\.source/);

  doc.surface[0].source = `https://github.com/example/hermes@${sha}`;
  const atSha = checkDoc(doc, "at-sha.yaml");
  assert.equal(atSha.status, 0, atSha.stderr);

  doc.surface[0].source = `https://github.com/example/hermes/commit/${sha}`;
  const commit = checkDoc(doc, "commit-sha.yaml");
  assert.equal(commit.status, 0, commit.stderr);
});

test("not_verified entry for a filled field exits 1", () => {
  const doc = loadExample();
  doc.candidates[0].license = "MIT";
  doc.candidates[0].not_verified = ["license"];
  const result = checkDoc(doc, "stale-license.yaml");
  assert.equal(result.status, 1);
  assert.match(result.stderr, /not_verified lists "license" but that field is not "not verified"/);

  const nested = loadExample();
  nested.candidates[0].agent_drivable.noninteractive = "yes";
  nested.candidates[0].not_verified = ["noninteractive"];
  const nestedResult = checkDoc(nested, "stale-nested.yaml");
  assert.equal(nestedResult.status, 1);
  assert.match(nestedResult.stderr, /not_verified lists "noninteractive" but that field is not "not verified"/);
});

test("https URL port must be digits", () => {
  const bad = loadExample();
  bad.candidates[0].repo = "https://github.com:abc/example/repo";
  const badResult = checkDoc(bad, "bad-port.yaml");
  assert.equal(badResult.status, 1);
  assert.match(badResult.stderr, /candidates\[0\]\.repo/);

  const good = loadExample();
  good.candidates[0].repo = "https://github.com:443/example/repo";
  const goodResult = checkDoc(good, "digit-port.yaml");
  assert.equal(goodResult.status, 0, goodResult.stderr);

  const pinned = loadExample();
  const sha = "0123456789abcdef0123456789abcdef01234567";
  pinned.surface = [
    {
      harness: "hermes",
      name: "terminal",
      type: "builtin-tool",
      default: "on",
      source: `https://github.com:abc/example/hermes/blob/${sha}/README.md`,
    },
  ];
  const pinnedResult = checkDoc(pinned, "pinned-bad-port.yaml");
  assert.equal(pinnedResult.status, 1);
  assert.match(pinnedResult.stderr, /surface\[0\]\.source/);
});
