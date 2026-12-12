// Shared catalog reads for the site, the catalog check, and unit tests.
// tekt.catalog.yaml stays the source of truth; this module only interprets it.
const fs = require("fs");
const yaml = require("js-yaml");

// tekt layer → arkitype layer code (see the label table in the iterations plan)
const LAYER_CODE = {
  "tekt.dev": "01",
  "tekt.edge": "01",
  "tekt.base": "02",
  "tekt.iris": "03",
  "tekt.cloud": "04",
};

const REAL_PLATFORMS = ["macos", "linux", "windows"];
const ARCHIVED_GITHUB_MCP = "@modelcontextprotocol/server-github";
const GITHUB_MCP_IMAGE = "ghcr.io/github/github-mcp-server:2.3.0";
const GITHUB_REMOTE_URL = "https://api.githubcopilot.com/mcp/";

const text = (v) => (v == null ? "" : String(v).replace(/\s+/g, " ").trim());

function loadCatalogFile(file) {
  return yaml.load(fs.readFileSync(file, "utf8"));
}

function tools(catalog) {
  const entries = [];
  for (const [layer, body] of Object.entries(catalog.layers || {})) {
    for (const tool of body.tools || []) entries.push({ layer, tool, defaultKind: body.default_kind });
  }
  return entries;
}

function findTool(catalog, key) {
  return tools(catalog).find(({ tool }) => (tool.key || tool.name) === key) || null;
}

// null means the entry installs everywhere (the installers treat an empty
// platforms field that way). A listed set is the only places it installs.
function listedPlatforms(tool) {
  if (tool.platforms == null || tool.platforms === "") return null;
  const raw = Array.isArray(tool.platforms) ? tool.platforms.join(",") : String(tool.platforms);
  return raw.replace(/[\[\]"\s]/g, "").split(",").filter(Boolean);
}

function installsOn(tool, os) {
  const listed = listedPlatforms(tool);
  if (listed == null) return true;
  return listed.includes(os);
}

// Platform-specific install command, then the shared one. Matches catalog_value
// in install.sh and Get-CatalogField in install.ps1.
function installCommand(tool, os) {
  const specific = tool[`install_${os}`];
  if (specific) return String(specific);
  if (tool.install) return String(tool.install);
  return "";
}

function argv(value) {
  if (Array.isArray(value)) return value.map(String);
  if (value == null || String(value).trim() === "") return [];
  return String(value).trim().split(/\s+/);
}

// What `tekt tool add` launches: a stdio command the host AI app runs.
function mcpLaunch(server) {
  return {
    command: server.command || "",
    args: argv(server.args),
    env: server.env && typeof server.env === "object" ? server.env : {},
    needs: server.needs || "",
    status: server.status || "default",
  };
}

// What `bash install.sh mcp` writes under mcpServers.<name>. MCPHub runs this
// inside its container, so GitHub uses the official remote endpoint instead of
// a nested `docker run`.
function mcphubConfig(server) {
  if (server.mcphub_type === "streamable-http") {
    const headers = {};
    const header = server.mcphub_header == null ? "" : String(server.mcphub_header);
    const colon = header.indexOf(":");
    if (colon !== -1) {
      headers[header.slice(0, colon).trim()] = header.slice(colon + 1).trim();
    }
    return { type: "streamable-http", url: server.mcphub_url || "", headers };
  }
  const config = { command: server.command || "", args: argv(server.args) };
  if (server.env && typeof server.env === "object") config.env = server.env;
  return config;
}

function siteCatalog(cat) {
  const entries = [];

  for (const { layer, tool: t, defaultKind } of tools(cat)) {
    if (t.status === "removed") continue;
    entries.push({
      key: t.key || "",
      name: t.name,
      kind: t.kind || defaultKind || "tool",
      layer,
      code: LAYER_CODE[layer] || "00",
      upstream: text(t.upstream),
      license: text(t.license),
      link: t.repo || t.docs || "",
      note: text(t.note),
      status: t.status || (t.optional ? "optional" : "installed"),
    });
  }

  for (const [name, s] of Object.entries(cat.mcp_servers || {})) {
    entries.push({
      key: name,
      name,
      kind: "mcp",
      layer: "tekt.iris",
      code: "03",
      upstream: text(s.upstream),
      license: text(s.license),
      link: s.repo || "",
      note: text(s.summary),
      status: s.status || "default",
    });
  }

  for (const [name, s] of Object.entries(cat.skills || {})) {
    entries.push({
      key: name,
      name,
      kind: "skill",
      layer: "tekt.iris",
      code: "03",
      upstream: text(s.upstream),
      license: text(s.license),
      link: s.repo || "",
      note: text(s.summary),
      status: s.status || "curating",
    });
  }

  for (const [id, s] of Object.entries(cat.intelligence || {})) {
    const via = [s.connects && s.connects.includes("api") ? "API key" : "", ...(s.clients || [])].filter(Boolean);
    entries.push({
      key: id,
      name: s.name || id,
      kind: "intelligence",
      layer: "tekt.iris",
      code: "03",
      upstream: text(s.upstream),
      license: text(s.license),
      link: s.repo || "",
      note: text(s.summary) + (via.length ? ` Connect via: ${via.join(", ")}.` : ""),
      status: s.status || "bring-your-own",
    });
  }

  const byKind = { tool: [], agent: [], mcp: [], skill: [], intelligence: [] };
  for (const e of entries) (byKind[e.kind] = byKind[e.kind] || []).push(e);

  return { version: cat.catalog_version, positioning: cat.positioning, entries, byKind };
}

// Invariants for the catalog batch: GitHub MCP (#111), crush removed (#91),
// Devin on every platform (#32).
function catalogBatchProblems(catalog) {
  const problems = [];
  const site = siteCatalog(catalog);

  const crush = findTool(catalog, "crush");
  if (!crush) {
    problems.push("crush must stay as a removed entry so the installers skip their leftover crush functions");
  } else {
    const tool = crush.tool;
    if (tool.status !== "removed") problems.push("crush status must be removed (#91)");
    if (tool.managed !== "catalog") problems.push("crush must be managed: catalog so install_crush / Install-Crush are not called");
    for (const os of REAL_PLATFORMS) {
      if (installsOn(tool, os)) problems.push(`crush must not install on ${os}`);
    }
    if (tool.installer !== "install_crush") problems.push("crush must still claim installer: install_crush");
    if (tool.installer_windows !== "Install-Crush") problems.push("crush must still claim installer_windows: Install-Crush");
    if (installCommand(tool, "linux") || installCommand(tool, "macos") || installCommand(tool, "windows")) {
      problems.push("crush must not carry an install command");
    }
  }
  if (site.entries.some((e) => e.key === "crush" || e.name === "crush")) {
    problems.push("crush must not appear on a catalog shelf");
  }

  const devin = findTool(catalog, "devin");
  if (!devin) {
    problems.push("devin is missing from the catalog (#32)");
  } else {
    const tool = devin.tool;
    if (devin.layer !== "tekt.iris") problems.push("devin must live in tekt.iris");
    if (tool.cmd !== "devin") problems.push("devin cmd must be devin");
    if (tool.managed !== "catalog") problems.push("devin must be managed: catalog so both installers pick it up");
    if (tool.installer || tool.installer_windows) problems.push("devin is catalog-managed and must not name an installer function");
    if (!text(tool.upstream).toLowerCase().includes("cognition")) problems.push("devin needs an upstream credit for Cognition");
    if (tool.repo !== "https://github.com/CognitionAI/devin-cli") problems.push("devin repo must credit CognitionAI/devin-cli");
    for (const os of REAL_PLATFORMS) {
      if (!installsOn(tool, os)) problems.push(`devin must install on ${os}`);
      if (!installCommand(tool, os)) problems.push(`devin has no install command for ${os}`);
    }
    const expected = {
      macos: "brew install --cask devin-cli",
      linux: "curl -fsSL https://cli.devin.ai/install.sh | bash",
      windows: "irm https://static.devin.ai/cli/setup.ps1 | iex",
    };
    for (const [os, command] of Object.entries(expected)) {
      if (installCommand(tool, os) !== command) problems.push(`devin ${os} install must be: ${command}`);
    }
    const shelf = site.byKind.agent.find((e) => e.key === "devin");
    if (!shelf) problems.push("devin must sit on the agent shelf");
    else if (!shelf.upstream.toLowerCase().includes("cognition")) problems.push("the agent shelf must show Devin's upstream credit");
  }

  const github = (catalog.mcp_servers || {}).github;
  if (!github) {
    problems.push("mcp_servers.github is missing (#111)");
  } else {
    if (JSON.stringify(github).includes(ARCHIVED_GITHUB_MCP)) {
      problems.push("github still names the archived @modelcontextprotocol/server-github package");
    }
    if (github.status !== "available") problems.push("github status must be available so tekt tool add / tekt tool shelf offer it");
    if (github.repo !== "https://github.com/github/github-mcp-server") problems.push("github repo must be the official github/github-mcp-server");
    if (!text(github.upstream)) problems.push("github needs an upstream credit");
    const launch = mcpLaunch(github);
    if (launch.command !== "docker") problems.push("tekt tool add github must run docker");
    if (launch.needs !== "docker") problems.push("github must declare needs: docker");
    if (!launch.args.includes(GITHUB_MCP_IMAGE)) problems.push(`github args must run ${GITHUB_MCP_IMAGE}`);
    if (!launch.args.includes("GITHUB_PERSONAL_ACCESS_TOKEN")) {
      problems.push("github args must forward GITHUB_PERSONAL_ACCESS_TOKEN into the container");
    }
    if (!launch.env.GITHUB_PERSONAL_ACCESS_TOKEN) problems.push("github env must document GITHUB_PERSONAL_ACCESS_TOKEN");
    if (github.pass_env !== "GITHUB_PERSONAL_ACCESS_TOKEN") {
      problems.push("github pass_env must name GITHUB_PERSONAL_ACCESS_TOKEN and must not carry a token value");
    }
    if (!String(github.oauth_args || "").includes("GITHUB_OAUTH_CALLBACK_PORT") || !String(github.oauth_args).includes(GITHUB_MCP_IMAGE)) {
      problems.push("github must document the official OAuth docker args");
    }
    const hub = mcphubConfig(github);
    if (hub.type !== "streamable-http" || hub.url !== GITHUB_REMOTE_URL) {
      problems.push("MCPHub github settings must use the official remote server");
    }
    if (!hub.headers || !String(hub.headers.Authorization || "").includes("GITHUB_PERSONAL_ACCESS_TOKEN")) {
      problems.push("MCPHub github settings must send the PAT in an Authorization header");
    }
    const shelf = site.byKind.mcp.find((e) => e.key === "github");
    if (!shelf || shelf.status !== "available") problems.push("the MCP shelf must list github as available");
  }

  return problems;
}

module.exports = {
  LAYER_CODE,
  REAL_PLATFORMS,
  ARCHIVED_GITHUB_MCP,
  GITHUB_MCP_IMAGE,
  GITHUB_REMOTE_URL,
  loadCatalogFile,
  tools,
  findTool,
  listedPlatforms,
  installsOn,
  installCommand,
  mcpLaunch,
  mcphubConfig,
  siteCatalog,
  catalogBatchProblems,
};
