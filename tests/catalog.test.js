const test = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const {
  ARCHIVED_GITHUB_MCP,
  GITHUB_MCP_IMAGE,
  GITHUB_REMOTE_URL,
  loadCatalogFile,
  findTool,
  installsOn,
  installCommand,
  mcpLaunch,
  mcphubConfig,
  siteCatalog,
  catalogBatchProblems,
} = require("../scripts/catalog-lib");

const root = path.join(__dirname, "..");
const catalogPath = path.join(root, "tekt.catalog.yaml");
const yamlText = fs.readFileSync(catalogPath, "utf8");
const catalog = loadCatalogFile(catalogPath);

function mcpBlock(name) {
  const marker = `\n  ${name}:\n`;
  const start = yamlText.indexOf(marker);
  assert.notEqual(start, -1, `mcp_servers.${name} block`);
  const rest = yamlText.slice(start + 1);
  const next = rest.slice(1).search(/\n  [a-z0-9-]+:\n|\n# /);
  return next === -1 ? rest : rest.slice(0, next + 1);
}

function toolBlock(key) {
  const marker = `\n        key: ${key}\n`;
  const start = yamlText.indexOf(marker);
  assert.notEqual(start, -1, `tool key ${key}`);
  const rest = yamlText.slice(start);
  const next = rest.slice(marker.length).search(/\n      - name:|\n  tekt\./);
  return next === -1 ? rest : rest.slice(0, next + marker.length);
}

test("catalog batch invariants hold", () => {
  assert.deepEqual(catalogBatchProblems(catalog), []);
});

test("github launches the official MCP server and leaves the archived package", () => {
  const github = catalog.mcp_servers.github;
  const block = mcpBlock("github");
  assert.equal(block.includes(ARCHIVED_GITHUB_MCP), false);
  assert.equal(github.status, "available");
  assert.equal(github.repo, "https://github.com/github/github-mcp-server");
  assert.match(github.upstream, /GitHub/);

  // Flat scalars the installer's awk reader actually sees.
  assert.match(block, /^    command: docker$/m);
  assert.match(block, /^    needs: docker$/m);
  assert.match(block, /^    status: available$/m);
  assert.match(block, /^    pass_env: "GITHUB_PERSONAL_ACCESS_TOKEN"$/m);
  assert.match(block, /^    args: "run -i --rm -e GITHUB_PERSONAL_ACCESS_TOKEN ghcr.io\/github\/github-mcp-server:2\.3\.0"$/m);

  const launch = mcpLaunch(github);
  assert.equal(launch.command, "docker");
  assert.equal(launch.needs, "docker");
  assert.equal(launch.status, "available");
  assert.deepEqual(launch.args, ["run", "-i", "--rm", "-e", "GITHUB_PERSONAL_ACCESS_TOKEN", GITHUB_MCP_IMAGE]);
  assert.equal(launch.env.GITHUB_PERSONAL_ACCESS_TOKEN, "set-me");
  assert.match(github.oauth_args, /127\.0\.0\.1:8085:8085/);
  assert.match(github.oauth_args, /GITHUB_OAUTH_CALLBACK_PORT/);
  assert.match(github.oauth_args, new RegExp(GITHUB_MCP_IMAGE.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.equal(github.oauth_env, "GITHUB_OAUTH_CALLBACK_PORT=8085");
});

test("MCPHub github settings use the official remote server", () => {
  const hub = mcphubConfig(catalog.mcp_servers.github);
  assert.deepEqual(hub, {
    type: "streamable-http",
    url: GITHUB_REMOTE_URL,
    headers: { Authorization: "Bearer ${GITHUB_PERSONAL_ACCESS_TOKEN}" },
  });

  const sh = fs.readFileSync(path.join(root, "install.sh"), "utf8");
  assert.equal(sh.includes(ARCHIVED_GITHUB_MCP), false);
  assert.match(sh, /"type": "streamable-http"/);
  assert.match(sh, /"url": "https:\/\/api\.githubcopilot\.com\/mcp\/"/);
  assert.match(sh, /"Authorization": "Bearer \$\{GITHUB_PERSONAL_ACCESS_TOKEN\}"/);

  const shelf = siteCatalog(catalog).byKind.mcp.find((e) => e.key === "github");
  assert.equal(shelf.status, "available");
  assert.match(shelf.note, /official MCP server/i);
  assert.match(shelf.upstream, /GitHub/);
  assert.equal(catalog.mcp_servers.github.pass_env, "GITHUB_PERSONAL_ACCESS_TOKEN");
});

test("codex registration inherits the GitHub token name and stores no value", () => {
  const out = execFileSync("bash", ["-c", `
    set -euo pipefail
    export TEKT_SOURCE_ONLY=1
    source "${root}/install.sh"
    CODEX_HOME=$(mktemp -d)
    export CODEX_HOME
    export GITHUB_PERSONAL_ACCESS_TOKEN=super-secret-token-not-for-files
    row="$(catalog_tools "${root}/tekt.catalog.yaml" | awk -F '${String.fromCharCode(31)}' '$1=="github"')"
    TEKT_MCP_PASS_ENV="$(printf '%s' "$row" | awk -F '${String.fromCharCode(31)}' '{ print $8 }')"
    test "$TEKT_MCP_PASS_ENV" = "GITHUB_PERSONAL_ACCESS_TOKEN"
    export TEKT_MCP_PASS_ENV
    mcp_codex add tekt-github "" docker run -i --rm -e GITHUB_PERSONAL_ACCESS_TOKEN ghcr.io/github/github-mcp-server:2.3.0
    cat "$CODEX_HOME/config.toml"
    rm -rf "$CODEX_HOME"
  `], { encoding: "utf8" });
  assert.match(out, /\[mcp_servers\.tekt-github\]/);
  assert.match(out, /command = "docker"/);
  assert.match(out, /env_vars = \["GITHUB_PERSONAL_ACCESS_TOKEN"\]/);
  assert.equal(out.includes("super-secret-token-not-for-files"), false);
  assert.equal(out.includes("set-me"), false);
});

test("MCPHub compose forwards the token name and leaves an existing file alone", () => {
  const out = execFileSync("bash", ["-c", `
    set -euo pipefail
    export TEKT_SOURCE_ONLY=1
    source "${root}/install.sh"
    command_exists() { return 1; }
    TEKT_MCP_DIR=$(mktemp -d)
    export TEKT_MCP_DIR
    TEKT_WORKSPACE=$TEKT_MCP_DIR/workspace
    TEKT_SPACES=$TEKT_MCP_DIR/spaces
    export GITHUB_PERSONAL_ACCESS_TOKEN=super-secret-token-not-for-files
    setup_mcphub
    echo "---SETTINGS---"
    cat "$TEKT_MCP_DIR/mcp_settings.json"
    echo "---COMPOSE---"
    cat "$TEKT_MCP_DIR/docker-compose.yml"
    printf 'already\\n' > "$TEKT_MCP_DIR/docker-compose.yml"
    setup_mcphub
    echo "---EXISTING---"
    cat "$TEKT_MCP_DIR/docker-compose.yml"
    rm -rf "$TEKT_MCP_DIR"
  `], { encoding: "utf8" });
  assert.match(out, /environment:\n\s+- GITHUB_PERSONAL_ACCESS_TOKEN/);
  assert.match(out, /Do not paste the token into the file/);
  assert.match(out, /---EXISTING---\nalready\n/);
  assert.equal(out.includes("super-secret-token-not-for-files"), false);
});

test("crush is off the shelf and not installed on any platform", () => {
  const found = findTool(catalog, "crush");
  assert.ok(found);
  assert.equal(found.tool.status, "removed");
  assert.equal(found.tool.managed, "catalog");
  assert.equal(found.tool.platforms, "none");
  assert.equal(found.tool.installer, "install_crush");
  assert.equal(found.tool.installer_windows, "Install-Crush");
  for (const os of ["macos", "linux", "windows"]) {
    assert.equal(installsOn(found.tool, os), false);
    assert.equal(installCommand(found.tool, os), "");
  }

  const block = toolBlock("crush");
  assert.match(block, /status: removed/);
  assert.match(block, /platforms: "none"/);
  assert.doesNotMatch(block, /^\s+install(?:_[a-z]+)?:/m);

  const site = siteCatalog(catalog);
  assert.equal(site.entries.some((e) => e.key === "crush" || e.name === "crush"), false);
  assert.equal(site.byKind.agent.some((e) => e.name === "crush"), false);
});

test("devin is a catalog-managed agent with an install on every platform", () => {
  const found = findTool(catalog, "devin");
  assert.ok(found);
  assert.equal(found.layer, "tekt.iris");
  assert.equal(found.tool.cmd, "devin");
  assert.equal(found.tool.managed, "catalog");
  assert.equal(found.tool.installer, undefined);
  assert.equal(found.tool.installer_windows, undefined);
  assert.equal(found.tool.repo, "https://github.com/CognitionAI/devin-cli");
  assert.equal(found.tool.docs, "https://docs.devin.ai/cli");
  assert.match(found.tool.upstream, /Cognition/);
  assert.equal(installCommand(found.tool, "macos"), "brew install --cask devin-cli");
  assert.equal(installCommand(found.tool, "linux"), "curl -fsSL https://cli.devin.ai/install.sh | bash");
  assert.equal(installCommand(found.tool, "windows"), "irm https://static.devin.ai/cli/setup.ps1 | iex");
  assert.equal(found.tool.install_alt, "npm install -g devin");
  assert.equal(found.tool.install_alt_windows, "npm install -g devin");
  for (const os of ["macos", "linux", "windows"]) assert.equal(installsOn(found.tool, os), true);

  const shelf = siteCatalog(catalog).byKind.agent.find((e) => e.key === "devin");
  assert.ok(shelf);
  assert.equal(shelf.name, "Devin CLI");
  assert.equal(shelf.kind, "agent");
  assert.equal(shelf.layer, "tekt.iris");
  assert.match(shelf.upstream, /Cognition/);
  assert.match(shelf.note, /Devin Cloud/);
});
