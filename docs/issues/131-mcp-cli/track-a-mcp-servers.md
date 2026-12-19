# Track A · Top MCP servers (shortlist)

Snapshot of 2026-12-17 for [MCP-03](https://github.com/Anant/tekt.md/issues/134), epic [#131](https://github.com/Anant/tekt.md/issues/131). Input is the MCP-02 long list ([#133](https://github.com/Anant/tekt.md/issues/133), [data](data/track-a.longlist.yaml)): 2,286 candidates with more than 100 stars. [Structured records](data/track-a.shortlist.yaml) hold the 25 shortlisted servers. Nothing was installed or run.

## Method

Every long-list candidate gets six scores from 0 to 5, summed to a total out of 30. Weights are equal until Rahul confirms them in MCP-07.

| Criterion | 5 | 3 | 1 | 0 |
|---|---|---|---|---|
| Popularity | round((log10(stars) − 2) × 5/3), capped at 5: 100k+ stars = 5, 10k ≈ 3, 1k ≈ 2 | | | ≤ 146 stars |
| Freshness | `last_push` within 6 months of the snapshot | within 12 months | older | archived |
| Maintainer | vendor-official (the vendor of the wrapped product, or the MCP project for reference servers) | organization | individual, or owner type unknown | |
| Local-first | runs locally with no account or external API | 4: local, optional cloud. 3: local process calling a public API. 2: hosted, no account | needs a SaaS account or key | |
| License | OSI | 2: source-available | | proprietary or unknown |
| Category fit | devtools, browser, docs | 4: search, database, memory, filesystem. 3: cloud, comms | other | |

**Heuristics and verified values.** Category, maintainer and local-first for unread rows come from the repository name and description in the MCP-02 raw snapshot. MCP client names (Claude Code, Cursor, Codex and so on) are stripped first so they do not set the category. Owner type could not be read: the GitHub users and repository APIs outside this project were blocked in this session. So a non-vendor owner counts as individual (1) unless the name looks like an organization (3). Rows marked † were read at a pinned commit and use verified values instead. Freshness, license class and stars are the MCP-02 values for every row.

**Selection.**

1. Gate. A row is not eligible when it is already on the tekt shelf, is an app, harness or platform where MCP is one mode (`app`), is a variant or a second server of an eligible row (`variant`, `dup`), is a skills bundle or CLI rather than a server (`not-server`), is a proxy to a closed hosted service (`proxy`), is stale upstream (`stale`), or serves one niche, site or region (`niche`). Every gated row and its reason is listed under [Gated rows](#gated-rows).
2. Floor. The top eligible server in each of the nine categories is taken first, so the list covers the ground.
3. Fill. Remaining slots go by rank, with at most 4 per category and one server per repository. The fill stopped at rank 190; eligible rows above that which were not taken show `cap` or `same repo`.
4. Read. Each pick was read at a pinned commit: README, package manifest, `server.json` where present, and LICENSE. Verified values replaced the heuristics, the selection was re-run, and new picks were read in turn until the list stopped changing.

Category counts: browser 4, docs 4, database 4, filesystem 1, search 3, cloud 2, devtools 4, comms 1, memory 2. No category exceeds the cap of 4, so no exception is needed. The floor rule decided 1 pick that rank alone would not have taken: mcp_agent_mail_rust (comms, rank 488).

## Shortlist

| Rank | Server | Category | Score | Install | Transport | Account | Verdict |
|---:|---|---|---:|---|---|---|---|
| 1 | [git](#s-git) | devtools | 30 | [`uvx mcp-server-git --repository path/to/git/repo`](https://github.com/modelcontextprotocol/servers/blob/172e0d52ae4add9ce7bbade3bfa842fce34157ce/src/git/README.md#L222-L224) | stdio | no | evaluate |
| 2 | [chrome-devtools-mcp](#s-chrome-devtools-mcp) | browser | 30 | [`npx -y chrome-devtools-mcp@latest`](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/2446cc747d575c314884db321b30896c317fc326/README.md#L76-L77) | stdio | no | evaluate |
| 3 | [browser-use/mcp](#s-browser-use-mcp) | browser | 29 | [`uv tool install browser-use==1.0.12 && browser-use --mcp`](https://github.com/browser-use/browser-use/blob/68dd14f0b5203a086dac0f50acee6b3322e4bd7f/README.md#L100-L105) | stdio, streamable-http | no | watch |
| 4 | [lightpanda](#s-lightpanda) | browser | 29 | [`curl -fsSL https://pkg.lightpanda.io/install.sh \| bash &&…`](https://github.com/lightpanda-io/browser/blob/dcd68d4756d6f50650ea5cb71326a88c65aeafed/README.md#L51-L54) | stdio, streamable-http | no | watch |
| 5 | [playwright-mcp](#s-playwright-mcp) | browser | 29 | [`npx @playwright/mcp@latest`](https://github.com/microsoft/playwright-mcp/blob/8725bb0ab6791d126c60561ba9c78b2782fe7779/README.md#L101) | stdio, streamable-http, sse | no | evaluate |
| 7 | [context7](#s-context7) | docs | 28 | [`npx -y @upstash/context7-mcp --api-key YOUR_API_KEY`](https://github.com/upstash/context7/blob/927e4d467e5872c940a6425d4a061998942f517d/README.md#L122-L130) | stdio, streamable-http | no | evaluate |
| 9 | [codebase-memory-mcp](#s-codebase-memory-mcp) | devtools | 27 | [`curl -fsSL https://raw.githubusercontent.com/DeusData/cod…`](https://github.com/DeusData/codebase-memory-mcp/blob/9d0be54803cf9abebfbc14646dffc6a5ada0633a/README.md#L73) | stdio | no | evaluate |
| 11 | [serena](#s-serena) | devtools | 27 | [`uv tool install -p 3.13 serena-agent`](https://github.com/oraios/serena/blob/15c49a362957deeb31adacabe482ec1e32b1667c/README.md#L226-L228) | stdio | no | watch |
| 12 | [mcp-toolbox](#s-mcp-toolbox) | database | 27 | [`npx -y @toolbox-sdk/server --prebuilt=postgres --stdio`](https://github.com/googleapis/mcp-toolbox/blob/762caf9e2b24345316432a2e6abb4cac071b4581/README.md#L78-L92) | stdio, streamable-http | no | evaluate |
| 13 | [aws-documentation-mcp-server](#s-aws-documentation-mcp-server) | docs | 26 | [`uvx awslabs.aws-documentation-mcp-server@latest`](https://github.com/awslabs/mcp/blob/6138d154f27e3a4f5a8665427cee864de14ef3d1/src/aws-documentation-mcp-server/README.md#L31-L44) | stdio | no | watch |
| 16 | [mcp-server-qdrant](#s-mcp-server-qdrant) | database | 26 | [`QDRANT_URL="http://localhost:6333" COLLECTION_NAME="my-co…`](https://github.com/qdrant/mcp-server-qdrant/blob/f161fe03b3f577dfae09d999039d57f76e6ff216/README.md#L86-L91) | stdio, sse, streamable-http | no | watch |
| 20 | [cloudflare-docs](#s-cloudflare-docs) | docs | 25 | [`https://docs.mcp.cloudflare.com/mcp (remote; no install)`](https://github.com/cloudflare/mcp-server-cloudflare/blob/a21972e219289337731a066befb5c66886b9ce7b/apps/docs-ai-search/README.md#L25-L29) | streamable-http | no | skip |
| 21 | [mcp-grafana](#s-mcp-grafana) | cloud | 25 | [`uvx mcp-grafana`](https://github.com/grafana/mcp-grafana/blob/db83813563ceae0278b678a3430bf499ed3d1aaa/README.md#L14-L30) | stdio, sse, streamable-http | yes | evaluate |
| 23 | [mongodb-mcp-server](#s-mongodb-mcp-server) | database | 25 | [`npx -y mongodb-mcp-server@latest --readOnly`](https://github.com/mongodb-js/mongodb-mcp-server/blob/560c40651001ce422c88f95b05c6d6d02a87d50d/README.md#L112-L127) | stdio, streamable-http | no | evaluate |
| 24 | [mcp-clickhouse](#s-mcp-clickhouse) | database | 25 | [`uv run --with mcp-clickhouse --python 3.12 mcp-clickhouse`](https://github.com/ClickHouse/mcp-clickhouse/blob/df7da491cf31f276824e3920f886c3352278ce69/README.md#L445-L468) | stdio, sse, streamable-http | no | watch |
| 30 | [apify-mcp-server](#s-apify-mcp-server) | search | 24 | [`npx -y @apify/actors-mcp-server`](https://github.com/apify/apify-mcp-server/blob/c9cb2b2dbeb9768bc5c4853a0d62e9a67d99241f/README.md#L158-L172) | stdio, streamable-http | yes | watch |
| 37 | [exa-mcp-server](#s-exa-mcp-server) | search | 24 | [`codex mcp add exa --url https://mcp.exa.ai/mcp`](https://github.com/exa-labs/exa-mcp-server/blob/bbe98d3bafe9f6ed08e76d549e6947c34775296b/README.md#L50-L68) | streamable-http | no | watch |
| 38 | [notion-mcp-server](#s-notion-mcp-server) | docs | 24 | [`npx -y @notionhq/notion-mcp-server`](https://github.com/makenotion/notion-mcp-server/blob/a4c90f62901780cf5c3a6a98a78bcc69aa67a1f7/README.md#L138-L152) | stdio, streamable-http | yes | skip |
| 45 | [DebugMCP](#s-debugmcp) | devtools | 24 | [`npm install --global debugmcp`](https://github.com/microsoft/DebugMCP/blob/d0b4a334a6a3d8d600c5aa75ec60d9de272af3c4/README.md#L160) | stdio | no | watch |
| 57 | [DesktopCommanderMCP](#s-desktopcommandermcp) | filesystem | 23 | [`npx -y @wonderwhy-er/desktop-commander@latest`](https://github.com/wonderwhy-er/DesktopCommanderMCP/blob/31b85a4d8aee5ff63b35ba0b48a6de2d958ee410/README.md#L370) | stdio | no | skip |
| 62 | [engram](#s-engram) | memory | 23 | [`brew install gentleman-programming/tap/engram && engram s…`](https://github.com/Gentleman-Programming/engram/blob/f575a0bbf96fb61a01fa94e8f59642d67cdc544c/README.md#L214-L226) | stdio | no | evaluate |
| 82 | [jina-mcp](#s-jina-mcp) | search | 23 | [`claude mcp add -s user --transport http jina https://mcp.…`](https://github.com/jina-ai/MCP/blob/ea60be52a30e3e34ddb1b8b2f7ddd185f5af4a9b/README.md#L25-L29) | streamable-http | no | watch |
| 95 | [uteke](#s-uteke) | memory | 23 | [`curl -sSL codecora.dev/uteke/install \| sh`](https://github.com/codecoradev/uteke/blob/2d9343e7382219a1b205a6487b5500cd1e4a680f/README.md#L34-L38) | stdio | no | watch |
| 190 | [Azure.Mcp.Server](#s-azure-mcp-server) | cloud | 22 | [`npx -y @azure/mcp@latest server start`](https://github.com/microsoft/mcp/blob/dd5ab8c9ebb6132086920b695d4422ace8f30fba/servers/Azure.Mcp.Server/README.md#L169-L177) | stdio | yes | watch |
| 488 | [mcp_agent_mail_rust](#s-mcp-agent-mail-rust) | comms | 20 | [`curl -fsSL "https://raw.githubusercontent.com/Dickleswort…`](https://github.com/Dicklesworthstone/mcp_agent_mail_rust/blob/b9d4c0f72ecd102b23d37bd5e0c2463ff8f0c326/README.md#L25) | stdio, streamable-http | no | watch |

## Overlap with the shelf and related issues

- **Shelf** (`filesystem`, `fetch`, `memory`, `sequential-thinking`, `time`, `github`): all six are long-list rows and are gated as `shelf`, so none takes a shortlist slot. The `git` reference server shares their monorepo and complements `github`. DesktopCommanderMCP overlaps `filesystem`. engram, uteke and mcp-server-qdrant overlap `memory`. apify, exa and jina overlap `fetch`.
- **#112 Playwright MCP**: shortlisted, verdict evaluate. chrome-devtools-mcp, browser-use and lightpanda cover parts of the same job.
- **#115 Context7 MCP**: shortlisted, verdict evaluate, as available and not default because its docs backend is hosted. The AWS and Cloudflare docs servers are vendor-specific subsets.
- **#113 Goose** is an agent, not a server. MCP-02 set it aside (`Standalone MCP server not verified`), so it is not scored here.
- **#114 Aider** is an agent, not a server. A third-party wrapper, [aider-mcp-server](https://github.com/disler/aider-mcp-server), is a long-list row at rank 2248 with score 7; it is not shortlisted.

## Servers

MCPHub notes assume the tekt layout: MCPHub in Docker with `mcp_settings.json`, `/workspace` and `/spaces` mounted, launching stdio servers with `npx` or `uvx` inside the container, and proxying remote servers by URL.

<a id="s-git"></a>
### git

[modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) at [`172e0d5`](https://github.com/modelcontextprotocol/servers/tree/172e0d52ae4add9ce7bbade3bfa842fce34157ce) · devtools · vendor-official · MIT · 92,963 stars (monorepo) · rank 1, score 30

- **What it does:** Reference server for local Git repositories: status, diff, commit, branch, log.
- **Install:** [`uvx mcp-server-git --repository path/to/git/repo`](https://github.com/modelcontextprotocol/servers/blob/172e0d52ae4add9ce7bbade3bfa842fce34157ce/src/git/README.md#L222-L224). Platforms: linux, macos, windows, docker.
- **Keys:** None. Optional `GIT_AUTHOR_*` and `GIT_COMMITTER_*` names set commit identity. Env: `GIT_AUTHOR_NAME`, `GIT_AUTHOR_EMAIL`, `GIT_COMMITTER_NAME`, `GIT_COMMITTER_EMAIL`.
- **Transport:** stdio.
- **Behind MCPHub:** stdio under MCPHub with `uvx`; point `--repository` at a path under the mounted `/workspace`.
- **Overlap:** Complements the shelf `github` server (remote API) with local repository work. Same monorepo as the shelf `filesystem`, `fetch`, `memory`, `sequential-thinking` and `time` servers.
- **Verdict:** **evaluate**. Local, keyless and from the same reference set as five shelf servers.

<a id="s-chrome-devtools-mcp"></a>
### chrome-devtools-mcp

[ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) at [`2446cc7`](https://github.com/ChromeDevTools/chrome-devtools-mcp/tree/2446cc747d575c314884db321b30896c317fc326) · browser · vendor-official · BSD-3-Clause · 63,853 stars · rank 2, score 30

- **What it does:** Drives a live Chrome through the DevTools protocol: navigation, console, network, performance traces.
- **Install:** [`npx -y chrome-devtools-mcp@latest`](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/2446cc747d575c314884db321b30896c317fc326/README.md#L76-L77). Platforms: linux, macos, windows.
- **Keys:** None. Needs Node.js LTS and a current Chrome on the same machine.
- **Transport:** stdio.
- **Behind MCPHub:** stdio under MCPHub only if Chrome is installed in the hub container; otherwise run it beside the agent on the host.
- **Overlap:** Same job as Playwright MCP (#112): browser control for agents. Chrome-only, with DevTools-level debugging that Playwright MCP does not expose.
- **Verdict:** **evaluate**. Vendor-official, keyless, and the debugging companion to Playwright MCP (#112).

<a id="s-browser-use-mcp"></a>
### browser-use/mcp

[browser-use/browser-use](https://github.com/browser-use/browser-use) at [`68dd14f`](https://github.com/browser-use/browser-use/tree/68dd14f0b5203a086dac0f50acee6b3322e4bd7f) · browser · vendor-official · MIT · 123,747 stars (monorepo) · rank 3, score 29

- **What it does:** Browser agent library; `--mcp` serves one `browser_exec` tool that runs Python against CDP in a persistent REPL.
- **Install:** [`uv tool install browser-use==1.0.12 && browser-use --mcp`](https://github.com/browser-use/browser-use/blob/68dd14f0b5203a086dac0f50acee6b3322e4bd7f/README.md#L100-L105). Platforms: linux, macos, windows, hosted.
- **Keys:** None for a local browser. `BROWSER_USE_API_KEY` only for Browser Use Cloud browsers. Env: `BROWSER_USE_API_KEY`.
- **Transport:** stdio, streamable-http.
- **Behind MCPHub:** stdio under MCPHub needs a browser in the hub container; the hosted endpoint (streamable HTTP) needs the cloud key.
- **Overlap:** Overlaps Playwright MCP (#112) and chrome-devtools-mcp, with a coarser single-tool interface.
- **Verdict:** **watch**. Stars belong to the library; the MCP mode is one tool and upstream says to pin exact versions.

<a id="s-lightpanda"></a>
### lightpanda

[lightpanda-io/browser](https://github.com/lightpanda-io/browser) at [`dcd68d4`](https://github.com/lightpanda-io/browser/tree/dcd68d4756d6f50650ea5cb71326a88c65aeafed) · browser · vendor-official · AGPL-3.0 · 43,437 stars · rank 4, score 29

- **What it does:** Headless browser built for automation, with a native MCP server (`lightpanda mcp`) and per-connection sessions over HTTP.
- **Install:** [`curl -fsSL https://pkg.lightpanda.io/install.sh | bash && lightpanda mcp`](https://github.com/lightpanda-io/browser/blob/dcd68d4756d6f50650ea5cb71326a88c65aeafed/README.md#L51-L54). Platforms: linux, macos, wsl2.
- **Keys:** None for MCP. LLM provider keys only for its separate `agent` command.
- **Transport:** stdio, streamable-http.
- **Behind MCPHub:** Runs as one binary; `lightpanda mcp --port 9223` gives MCPHub a streamable HTTP URL with a browsing session per client.
- **Overlap:** Overlaps Playwright MCP (#112) and chrome-devtools-mcp as the browser backend.
- **Verdict:** **watch**. Light and hub-friendly, but an AGPL engine that is not Chrome; Playwright MCP (#112) covers the need today.

<a id="s-playwright-mcp"></a>
### playwright-mcp

[microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) at [`8725bb0`](https://github.com/microsoft/playwright-mcp/tree/8725bb0ab6791d126c60561ba9c78b2782fe7779) · browser · vendor-official · Apache-2.0 · 41,163 stars · rank 5, score 29 · #112

- **What it does:** Browser automation through Playwright's accessibility tree: navigate, click, fill, snapshot, across Chromium, Firefox and WebKit.
- **Install:** [`npx @playwright/mcp@latest`](https://github.com/microsoft/playwright-mcp/blob/8725bb0ab6791d126c60561ba9c78b2782fe7779/README.md#L101). Platforms: linux, macos, windows, docker.
- **Keys:** None. Optional `PLAYWRIGHT_MCP_*` settings mirror the CLI flags.
- **Transport:** stdio, streamable-http, sse.
- **Behind MCPHub:** stdio under MCPHub with browsers installed in the container, or `npx @playwright/mcp@latest --port 8931` (or the `mcr.microsoft.com/playwright/mcp` image) as an HTTP endpoint the hub proxies.
- **Overlap:** This is #112. chrome-devtools-mcp, browser-use and lightpanda cover parts of the same ground.
- **Verdict:** **evaluate**. Proceed with #112: vendor-official, keyless, and the strongest general browser server here.

<a id="s-context7"></a>
### context7

[upstash/context7](https://github.com/upstash/context7) at [`927e4d4`](https://github.com/upstash/context7/tree/927e4d467e5872c940a6425d4a061998942f517d) · docs · vendor-official · MIT · 66,545 stars (monorepo) · rank 7, score 28 · #115

- **What it does:** Version-specific library documentation and code examples for coding agents.
- **Install:** [`npx -y @upstash/context7-mcp --api-key YOUR_API_KEY`](https://github.com/upstash/context7/blob/927e4d467e5872c940a6425d4a061998942f517d/README.md#L122-L130). Platforms: linux, macos, windows, hosted.
- **Keys:** `CONTEXT7_API_KEY` optional; a free key raises rate limits. Backend (API, parser, crawler) is private and hosted by Upstash. Env: `CONTEXT7_API_KEY`.
- **Transport:** stdio, streamable-http.
- **Behind MCPHub:** Simplest behind MCPHub as a remote streamable HTTP entry to `https://mcp.context7.com/mcp` with an Authorization header; stdio via npx also works.
- **Overlap:** This is #115. AWS and Cloudflare docs servers are vendor-specific subsets of the same job.
- **Verdict:** **evaluate**. Proceed with #115 as available, not default: the docs data is a hosted service.

<a id="s-codebase-memory-mcp"></a>
### codebase-memory-mcp

[DeusData/codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) at [`9d0be54`](https://github.com/DeusData/codebase-memory-mcp/tree/9d0be54803cf9abebfbc14646dffc6a5ada0633a) · devtools · org · MIT · 50,105 stars · rank 9, score 27

- **What it does:** Indexes a repository into a local knowledge graph (code, config, docs, infrastructure) and answers structural questions.
- **Install:** [`curl -fsSL https://raw.githubusercontent.com/DeusData/codebase-memory-mcp/main/install.sh | bash`](https://github.com/DeusData/codebase-memory-mcp/blob/9d0be54803cf9abebfbc14646dffc6a5ada0633a/README.md#L73). Platforms: linux, macos, windows.
- **Keys:** None. Runs locally; the index lives next to the source.
- **Transport:** stdio.
- **Behind MCPHub:** stdio under MCPHub via `npx -y codebase-memory-mcp@<version>`; repositories must sit under the mounted `/workspace`.
- **Overlap:** Name aside, this is code intelligence, not the shelf `memory` server. Overlaps serena.
- **Verdict:** **evaluate**. Local, keyless, cross-platform and directly useful to builders.

<a id="s-serena"></a>
### serena

[oraios/serena](https://github.com/oraios/serena) at [`15c49a3`](https://github.com/oraios/serena/tree/15c49a362957deeb31adacabe482ec1e32b1667c) · devtools · org · GPL-3.0-or-later · 32,317 stars · rank 11, score 27

- **What it does:** Semantic code retrieval and editing through language servers (or a JetBrains backend): find symbol, references, refactor.
- **Install:** [`uv tool install -p 3.13 serena-agent`](https://github.com/oraios/serena/blob/15c49a362957deeb31adacabe482ec1e32b1667c/README.md#L226-L228). Platforms: linux, macos, windows.
- **Keys:** None. Language servers for each language must be installed.
- **Transport:** stdio.
- **Behind MCPHub:** Works best beside the agent on the host: it starts per-project language servers (`serena start-mcp-server --project-from-cwd`).
- **Overlap:** Overlaps codebase-memory-mcp on code navigation.
- **Verdict:** **watch**. Strong for builders but needs per-language servers on the host and is GPL; codebase-memory-mcp is lighter.

<a id="s-mcp-toolbox"></a>
### mcp-toolbox

[googleapis/mcp-toolbox](https://github.com/googleapis/mcp-toolbox) at [`762caf9`](https://github.com/googleapis/mcp-toolbox/tree/762caf9e2b24345316432a2e6abb4cac071b4581) · database · vendor-official · Apache-2.0 · 17,283 stars · rank 12, score 27

- **What it does:** One server for many databases (Postgres, MySQL, SQLite, BigQuery, Spanner and more) with prebuilt or YAML-defined tools.
- **Install:** [`npx -y @toolbox-sdk/server --prebuilt=postgres --stdio`](https://github.com/googleapis/mcp-toolbox/blob/762caf9e2b24345316432a2e6abb4cac071b4581/README.md#L78-L92). Platforms: linux, macos, windows, docker.
- **Keys:** Database connection settings per prebuilt; names are in the upstream prebuilt reference, not the README.
- **Transport:** stdio, streamable-http.
- **Behind MCPHub:** Runs as an HTTP server (`/mcp`) in its own container, which MCPHub can proxy; `--stdio` also works under the hub.
- **Overlap:** Overlaps mongodb-mcp-server and mcp-clickhouse for those engines.
- **Verdict:** **evaluate**. One Google-maintained server covers most SQL engines tekt users run.

<a id="s-aws-documentation-mcp-server"></a>
### aws-documentation-mcp-server

[awslabs/mcp](https://github.com/awslabs/mcp) at [`6138d15`](https://github.com/awslabs/mcp/tree/6138d154f27e3a4f5a8665427cee864de14ef3d1) · docs · vendor-official · Apache-2.0 · 10,036 stars (monorepo) · rank 13, score 26

- **What it does:** Search and read AWS documentation pages as Markdown.
- **Install:** [`uvx awslabs.aws-documentation-mcp-server@latest`](https://github.com/awslabs/mcp/blob/6138d154f27e3a4f5a8665427cee864de14ef3d1/src/aws-documentation-mcp-server/README.md#L31-L44). Platforms: linux, macos, windows, docker.
- **Keys:** None; public docs. `AWS_DOCUMENTATION_PARTITION=aws-cn` switches to China docs. Env: `FASTMCP_LOG_LEVEL`, `AWS_DOCUMENTATION_PARTITION`.
- **Transport:** stdio.
- **Behind MCPHub:** stdio under MCPHub with `uvx`.
- **Overlap:** Vendor-specific subset of Context7 (#115). Shares the awslabs monorepo with about 60 other AWS servers in the long list.
- **Verdict:** **watch**. Keyless and useful only to AWS operators.

<a id="s-mcp-server-qdrant"></a>
### mcp-server-qdrant

[qdrant/mcp-server-qdrant](https://github.com/qdrant/mcp-server-qdrant) at [`f161fe0`](https://github.com/qdrant/mcp-server-qdrant/tree/f161fe03b3f577dfae09d999039d57f76e6ff216) · database · vendor-official · Apache-2.0 · 1,591 stars · rank 16, score 26

- **What it does:** Store and find memories in a Qdrant collection with local fastembed embeddings.
- **Install:** [`QDRANT_URL="http://localhost:6333" COLLECTION_NAME="my-collection" EMBEDDING_MODEL="sentence-transformers/all-MiniLM-L6-v2" uvx mcp-server-qdrant`](https://github.com/qdrant/mcp-server-qdrant/blob/f161fe03b3f577dfae09d999039d57f76e6ff216/README.md#L86-L91). Platforms: linux, macos, windows.
- **Keys:** None for a local path or self-hosted Qdrant; `QDRANT_API_KEY` for Qdrant Cloud. Env: `QDRANT_URL`, `QDRANT_API_KEY`, `QDRANT_LOCAL_PATH`, `COLLECTION_NAME`, `EMBEDDING_PROVIDER`, `EMBEDDING_MODEL`.
- **Transport:** stdio, sse, streamable-http.
- **Behind MCPHub:** stdio under MCPHub, or `--transport streamable-http` as its own service.
- **Overlap:** Semantic memory: overlaps the shelf `memory` server, engram and uteke.
- **Verdict:** **watch**. Useful only if tekt adopts Qdrant as its vector store.

<a id="s-cloudflare-docs"></a>
### cloudflare-docs

[cloudflare/mcp-server-cloudflare](https://github.com/cloudflare/mcp-server-cloudflare) at [`a21972e`](https://github.com/cloudflare/mcp-server-cloudflare/tree/a21972e219289337731a066befb5c66886b9ce7b) · docs · vendor-official · Apache-2.0 · 4,544 stars (monorepo) · rank 20, score 25

- **What it does:** Searches Cloudflare developer documentation through Cloudflare AI Search.
- **Install:** [`https://docs.mcp.cloudflare.com/mcp (remote; no install)`](https://github.com/cloudflare/mcp-server-cloudflare/blob/a21972e219289337731a066befb5c66886b9ce7b/apps/docs-ai-search/README.md#L25-L29). Platforms: hosted.
- **Keys:** None; the endpoint does not require OAuth.
- **Transport:** streamable-http.
- **Behind MCPHub:** Remote streamable HTTP entry in MCPHub; nothing runs locally.
- **Overlap:** Vendor-specific subset of Context7 (#115). Same repository as 15 other Cloudflare servers in the long list.
- **Verdict:** **skip**. Hosted single-vendor docs; Context7 (#115) covers it and a URL can be added ad hoc.

<a id="s-mcp-grafana"></a>
### mcp-grafana

[grafana/mcp-grafana](https://github.com/grafana/mcp-grafana) at [`db83813`](https://github.com/grafana/mcp-grafana/tree/db83813563ceae0278b678a3430bf499ed3d1aaa) · cloud · vendor-official · Apache-2.0 · 3,792 stars · rank 21, score 25

- **What it does:** Dashboards, data sources, Prometheus and Loki queries, alerts and incidents in a Grafana instance.
- **Install:** [`uvx mcp-grafana`](https://github.com/grafana/mcp-grafana/blob/db83813563ceae0278b678a3430bf499ed3d1aaa/README.md#L14-L30). Platforms: linux, macos, windows, docker, hosted.
- **Keys:** `GRAFANA_URL` plus a service-account token (or username and password) for your Grafana, self-hosted or Cloud. Env: `GRAFANA_URL`, `GRAFANA_SERVICE_ACCOUNT_TOKEN`, `GRAFANA_USERNAME`, `GRAFANA_PASSWORD`, `GRAFANA_ORG_ID`.
- **Transport:** stdio, sse, streamable-http.
- **Behind MCPHub:** stdio under MCPHub, or the `grafana/mcp-grafana` image with `-t streamable-http` as a separate service.
- **Overlap:** None on the shelf.
- **Verdict:** **evaluate**. Vendor-official ops server for operators who already run Grafana.

<a id="s-mongodb-mcp-server"></a>
### mongodb-mcp-server

[mongodb-js/mongodb-mcp-server](https://github.com/mongodb-js/mongodb-mcp-server) at [`560c406`](https://github.com/mongodb-js/mongodb-mcp-server/tree/560c40651001ce422c88f95b05c6d6d02a87d50d) · database · vendor-official · Apache-2.0 · 1,173 stars · rank 23, score 25

- **What it does:** Query and administer MongoDB databases, plus optional Atlas management tools.
- **Install:** [`npx -y mongodb-mcp-server@latest --readOnly`](https://github.com/mongodb-js/mongodb-mcp-server/blob/560c40651001ce422c88f95b05c6d6d02a87d50d/README.md#L112-L127). Platforms: linux, macos, windows, docker.
- **Keys:** `MDB_MCP_CONNECTION_STRING` for any MongoDB, local or Atlas. Atlas API client ID and secret only for Atlas tools. Env: `MDB_MCP_CONNECTION_STRING`, `MDB_MCP_API_CLIENT_ID`, `MDB_MCP_API_CLIENT_SECRET`.
- **Transport:** stdio, streamable-http.
- **Behind MCPHub:** stdio under MCPHub; the connection string can point at the shelf MongoDB container.
- **Overlap:** Pairs with the shelf `mongo-meilisearch` database stack (no MCP server for it today).
- **Verdict:** **evaluate**. tekt already ships MongoDB, and this is the vendor server with a read-only mode.

<a id="s-mcp-clickhouse"></a>
### mcp-clickhouse

[ClickHouse/mcp-clickhouse](https://github.com/ClickHouse/mcp-clickhouse) at [`df7da49`](https://github.com/ClickHouse/mcp-clickhouse/tree/df7da491cf31f276824e3920f886c3352278ce69) · database · vendor-official · Apache-2.0 · 934 stars · rank 24, score 25

- **What it does:** Read-only SQL against ClickHouse by default, plus embedded chDB queries.
- **Install:** [`uv run --with mcp-clickhouse --python 3.12 mcp-clickhouse`](https://github.com/ClickHouse/mcp-clickhouse/blob/df7da491cf31f276824e3920f886c3352278ce69/README.md#L445-L468). Platforms: linux, macos, windows.
- **Keys:** ClickHouse host and user credentials; none for chDB. Env: `CLICKHOUSE_HOST`, `CLICKHOUSE_PORT`, `CLICKHOUSE_USER`, `CLICKHOUSE_PASSWORD`, `CLICKHOUSE_ROLE`, `CLICKHOUSE_SECURE`, `CLICKHOUSE_VERIFY`, `CLICKHOUSE_CONNECT_TIMEOUT`.
- **Transport:** stdio, sse, streamable-http.
- **Behind MCPHub:** stdio under MCPHub, or HTTP or SSE as its own service with a `/health` endpoint.
- **Overlap:** mcp-toolbox covers several SQL engines; this one is ClickHouse-specific.
- **Verdict:** **watch**. Only relevant once ClickHouse is part of a tekt stack.

<a id="s-apify-mcp-server"></a>
### apify-mcp-server

[apify/apify-mcp-server](https://github.com/apify/apify-mcp-server) at [`c9cb2b2`](https://github.com/apify/apify-mcp-server/tree/c9cb2b2dbeb9768bc5c4853a0d62e9a67d99241f) · search · vendor-official · MIT · 21,264 stars · rank 30, score 24

- **What it does:** Search Apify Store, run scraping Actors and read their datasets; includes web search and fetch tools.
- **Install:** [`npx -y @apify/actors-mcp-server`](https://github.com/apify/apify-mcp-server/blob/c9cb2b2dbeb9768bc5c4853a0d62e9a67d99241f/README.md#L158-L172). Platforms: linux, macos, windows, hosted.
- **Keys:** `APIFY_TOKEN` or OAuth to the hosted endpoint. Actor runs are billed to the Apify account. Env: `APIFY_TOKEN`.
- **Transport:** stdio, streamable-http.
- **Behind MCPHub:** Remote streamable HTTP entry to `https://mcp.apify.com` with a Bearer header, or stdio via npx. Telemetry is on by default.
- **Overlap:** Overlaps the shelf `fetch` server for simple pages.
- **Verdict:** **watch**. Paid SaaS behind it; `fetch` on the shelf covers basic retrieval.

<a id="s-exa-mcp-server"></a>
### exa-mcp-server

[exa-labs/exa-mcp-server](https://github.com/exa-labs/exa-mcp-server) at [`bbe98d3`](https://github.com/exa-labs/exa-mcp-server/tree/bbe98d3bafe9f6ed08e76d549e6947c34775296b) · search · vendor-official · MIT · 5,344 stars · rank 37, score 24

- **What it does:** Web search, crawling and code-context search through Exa's hosted API.
- **Install:** [`codex mcp add exa --url https://mcp.exa.ai/mcp`](https://github.com/exa-labs/exa-mcp-server/blob/bbe98d3bafe9f6ed08e76d549e6947c34775296b/README.md#L50-L68). Platforms: hosted.
- **Keys:** None for anonymous, rate-limited use. An Exa API key (URL parameter or header) raises limits.
- **Transport:** streamable-http.
- **Behind MCPHub:** Remote streamable HTTP entry to `https://mcp.exa.ai/mcp` in MCPHub.
- **Overlap:** Overlaps the shelf `fetch` server for page retrieval; adds search.
- **Verdict:** **watch**. Hosted only, with anonymous limits; useful search but a SaaS dependency.

<a id="s-notion-mcp-server"></a>
### notion-mcp-server

[makenotion/notion-mcp-server](https://github.com/makenotion/notion-mcp-server) at [`a4c90f6`](https://github.com/makenotion/notion-mcp-server/tree/a4c90f62901780cf5c3a6a98a78bcc69aa67a1f7) · docs · vendor-official · MIT · 4,754 stars · rank 38, score 24

- **What it does:** Notion pages, databases and search through the Notion API.
- **Install:** [`npx -y @notionhq/notion-mcp-server`](https://github.com/makenotion/notion-mcp-server/blob/a4c90f62901780cf5c3a6a98a78bcc69aa67a1f7/README.md#L138-L152). Platforms: linux, macos, windows, docker.
- **Keys:** `NOTION_TOKEN` from a Notion integration. Env: `NOTION_TOKEN`.
- **Transport:** stdio, streamable-http.
- **Behind MCPHub:** stdio under MCPHub with the token, but Notion points users to its Remote Notion MCP instead.
- **Overlap:** None on the shelf; managers' notes and docs.
- **Verdict:** **skip**. Notion now supports only its Remote Notion MCP and deprioritizes this local server (README L5-L35).

<a id="s-debugmcp"></a>
### DebugMCP

[microsoft/DebugMCP](https://github.com/microsoft/DebugMCP) at [`d0b4a33`](https://github.com/microsoft/DebugMCP/tree/d0b4a334a6a3d8d600c5aa75ec60d9de272af3c4) · devtools · org · MIT · 599 stars · rank 45, score 24

- **What it does:** Real debugging for agents: breakpoints, stepping, variables and evaluation through VS Code or DAP adapters.
- **Install:** [`npm install --global debugmcp`](https://github.com/microsoft/DebugMCP/blob/d0b4a334a6a3d8d600c5aa75ec60d9de272af3c4/README.md#L160). Platforms: linux, macos, windows.
- **Keys:** None.
- **Transport:** stdio.
- **Behind MCPHub:** Poor fit behind MCPHub: it needs the developer's VS Code or local DAP adapters and source tree.
- **Overlap:** None on the shelf.
- **Verdict:** **watch**. Useful for builders, but it belongs beside the editor, not in a shared hub.

<a id="s-desktopcommandermcp"></a>
### DesktopCommanderMCP

[wonderwhy-er/DesktopCommanderMCP](https://github.com/wonderwhy-er/DesktopCommanderMCP) at [`31b85a4`](https://github.com/wonderwhy-er/DesktopCommanderMCP/tree/31b85a4d8aee5ff63b35ba0b48a6de2d958ee410) · filesystem · individual · MIT · 10,634 stars · rank 57, score 23

- **What it does:** Terminal commands, process control, file search and diff-based edits on the host.
- **Install:** [`npx -y @wonderwhy-er/desktop-commander@latest`](https://github.com/wonderwhy-er/DesktopCommanderMCP/blob/31b85a4d8aee5ff63b35ba0b48a6de2d958ee410/README.md#L370). Platforms: linux, macos, windows, docker.
- **Keys:** None.
- **Transport:** stdio.
- **Behind MCPHub:** Inside the MCPHub container it would only reach the container shell and mounts; on the host it grants full shell access.
- **Overlap:** Overlaps the default shelf `filesystem` server and adds shell execution.
- **Verdict:** **skip**. The shelf `filesystem` server covers files; unscoped shell access is wrong for a shared hub.

<a id="s-engram"></a>
### engram

[Gentleman-Programming/engram](https://github.com/Gentleman-Programming/engram) at [`f575a0b`](https://github.com/Gentleman-Programming/engram/tree/f575a0bbf96fb61a01fa94e8f59642d67cdc544c) · memory · individual · MIT · 8,596 stars · rank 62, score 23

- **What it does:** Persistent, agent-agnostic memory for coding agents in a local SQLite store, written by one Go binary.
- **Install:** [`brew install gentleman-programming/tap/engram && engram setup claude-code`](https://github.com/Gentleman-Programming/engram/blob/f575a0bbf96fb61a01fa94e8f59642d67cdc544c/README.md#L214-L226). Platforms: linux, macos, windows.
- **Keys:** None. `ENGRAM_DATA_DIR` moves the store from `~/.engram`. Env: `ENGRAM_DATA_DIR`.
- **Transport:** stdio.
- **Behind MCPHub:** stdio under MCPHub with the data directory on a mounted volume, so every connected agent shares one memory.
- **Overlap:** Same role as the shelf `memory` server, with search and session history; uteke and Qdrant overlap.
- **Verdict:** **evaluate**. Local, keyless, cross-platform candidate to replace or sit beside the shelf `memory` server.

<a id="s-jina-mcp"></a>
### jina-mcp

[jina-ai/MCP](https://github.com/jina-ai/MCP) at [`ea60be5`](https://github.com/jina-ai/MCP/tree/ea60be52a30e3e34ddb1b8b2f7ddd185f5af4a9b) · search · vendor-official · Apache-2.0 · 942 stars · rank 82, score 23

- **What it does:** Hosted Jina tools: read URL to Markdown, web search, embeddings and reranking.
- **Install:** [`claude mcp add -s user --transport http jina https://mcp.jina.ai/v1 --header "Authorization: Bearer ${JINA_API_KEY}"`](https://github.com/jina-ai/MCP/blob/ea60be52a30e3e34ddb1b8b2f7ddd185f5af4a9b/README.md#L25-L29). Platforms: hosted.
- **Keys:** Some tools work without a key; others need `JINA_API_KEY` (free keys available). Env: `JINA_API_KEY`.
- **Transport:** streamable-http.
- **Behind MCPHub:** Remote streamable HTTP entry to `https://mcp.jina.ai/v1` with an Authorization header.
- **Overlap:** Overlaps the shelf `fetch` server (URL to Markdown) and Exa.
- **Verdict:** **watch**. Hosted only; overlaps `fetch` for the common case.

<a id="s-uteke"></a>
### uteke

[codecoradev/uteke](https://github.com/codecoradev/uteke) at [`2d9343e`](https://github.com/codecoradev/uteke/tree/2d9343e7382219a1b205a6487b5500cd1e4a680f) · memory · org · Apache-2.0 · 338 stars · rank 95, score 23

- **What it does:** Long-term agent memory in one offline Rust binary with local embeddings; `uteke-mcp` serves it.
- **Install:** [`curl -sSL codecora.dev/uteke/install | sh`](https://github.com/codecoradev/uteke/blob/2d9343e7382219a1b205a6487b5500cd1e4a680f/README.md#L34-L38). Platforms: linux, macos, windows, docker.
- **Keys:** None; the first run downloads an embedding model (about 200 MB).
- **Transport:** stdio.
- **Behind MCPHub:** stdio under MCPHub (`uteke-mcp`) with its store on a mounted volume.
- **Overlap:** Same role as the shelf `memory` server and engram.
- **Verdict:** **watch**. Young (338 stars) and overlaps engram, which scores higher.

<a id="s-azure-mcp-server"></a>
### Azure.Mcp.Server

[microsoft/mcp](https://github.com/microsoft/mcp) at [`dd5ab8c`](https://github.com/microsoft/mcp/tree/dd5ab8c9ebb6132086920b695d4422ace8f30fba) · cloud · vendor-official · MIT · 3,943 stars (monorepo) · rank 190, score 22

- **What it does:** All Azure MCP tools in one server: resources, storage, databases, monitoring and more.
- **Install:** [`npx -y @azure/mcp@latest server start`](https://github.com/microsoft/mcp/blob/dd5ab8c9ebb6132086920b695d4422ace8f30fba/servers/Azure.Mcp.Server/README.md#L169-L177). Platforms: linux, macos, windows.
- **Keys:** Azure sign-in before start (Azure CLI or other credential chain; see upstream Authentication guide).
- **Transport:** stdio.
- **Behind MCPHub:** stdio under MCPHub only with Azure credentials available in the container.
- **Overlap:** None on the shelf; the Track C `az` CLI covers the same account from the terminal.
- **Verdict:** **watch**. Vendor-official but useful only to Azure operators.

<a id="s-mcp-agent-mail-rust"></a>
### mcp_agent_mail_rust

[Dicklesworthstone/mcp_agent_mail_rust](https://github.com/Dicklesworthstone/mcp_agent_mail_rust) at [`b9d4c0f`](https://github.com/Dicklesworthstone/mcp_agent_mail_rust/tree/b9d4c0f72ecd102b23d37bd5e0c2463ff8f0c326) · comms · individual · MIT · 326 stars · rank 488, score 20

- **What it does:** Mail-style coordination between coding agents: identities, inboxes, threads and file reservations, Git-backed.
- **Install:** [`curl -fsSL "https://raw.githubusercontent.com/Dicklesworthstone/mcp_agent_mail_rust/main/install.sh?$(date +%s)" | bash`](https://github.com/Dicklesworthstone/mcp_agent_mail_rust/blob/b9d4c0f72ecd102b23d37bd5e0c2463ff8f0c326/README.md#L25). Platforms: linux, macos, windows, docker.
- **Keys:** None for stdio. `HTTP_BEARER_TOKEN` guards the HTTP server (required in the container). Env: `HTTP_BEARER_TOKEN`.
- **Transport:** stdio, streamable-http.
- **Behind MCPHub:** Run as its own HTTP service (`/mcp/`) and register it in MCPHub so every agent on the host shares one mailbox.
- **Overlap:** None on the shelf; it is agent-to-agent comms, not Slack or email.
- **Verdict:** **watch**. Fits multi-agent tekt hosts, but the comms floor pick is young (326 stars).

## Gated rows

| Rank | Server | Gate | Reason |
|---:|---|---|---|
| 6 | [context7/admin-mcp](https://github.com/upstash/context7) | variant | Admin server for the Context7 platform; the public Context7 server is scored separately. |
| 8 | [graphify](https://github.com/Graphify-Labs/graphify) | app | Codebase-to-knowledge-graph CLI and agent-skill installer; MCP is one output mode. |
| 10 | [github-mcp-server](https://github.com/github/github-mcp-server) | shelf | Already on the tekt shelf as `github`. |
| 14 | [massCode](https://github.com/massCodeIO/massCode) | app | Desktop snippet and notes application with an MCP endpoint. |
| 15 | [MobileBuildMCP](https://github.com/getsentry/MobileBuildMCP) | niche | Xcode and simulator build tooling; macOS-only host. |
| 17 | [iso-topology](https://github.com/NexusFox88/iso-topology) | niche | Isometric diagram editor for one drawing style. |
| 18 | [stitch-skills](https://github.com/google-labs-code/stitch-skills) | not-server | Agent skills library for Stitch, not a standalone server. |
| 19 | [browser-tools-mcp](https://github.com/AgentDeskAI/browser-tools-mcp) | stale | Upstream README marks the project as no longer maintained. |
| 22 | [reticle](https://github.com/reticlehq/reticle) | niche | Agent run auditing and proof capture; narrow use. |
| 25 | [next-devtools-mcp](https://github.com/vercel/next-devtools-mcp) | niche | Single framework (Next.js). |
| 26 | [remote-desktop-commander](https://github.com/desktop-commander/remote-desktop-commander) | variant | Hosted relay for Desktop Commander; the local server is scored separately. |
| 27 | [filesystem](https://github.com/modelcontextprotocol/servers) | shelf | Already on the tekt shelf as `filesystem` (default). |
| 28 | [storybook](https://github.com/storybookjs/storybook) | app | UI component workshop; MCP ships as an addon of the app. |
| 29 | [dbx](https://github.com/t8y2/dbx) | app | Desktop database client with an MCP mode. |
| 31 | [Trail-Code](https://github.com/trailhq/Trail-Code) | dup | Coding-agent memory; same role as engram, which is local-only. |
| 32 | [repowise](https://github.com/repowise-dev/repowise) | dup | Same function as codebase-memory-mcp and serena, lower score. |
| 33 | [magic-mcp](https://github.com/21st-dev/magic-mcp) | proxy | Now a stdio proxy to the hosted 21st MCP; server code is not in the repository. |
| 34 | [semble](https://github.com/MinishLab/semble) | dup | Code search; same function as codebase-memory-mcp and serena, lower score. |
| 35 | [btrace](https://github.com/btraceio/btrace) | niche | JVM tracing only. |
| 36 | [agent-device](https://github.com/callstack/agent-device) | dup | Mobile device control; mobile-mcp covers the same ground. |
| 40 | [CodeGraphContext](https://github.com/CodeGraphContext/CodeGraphContext) | dup | Same function as codebase-memory-mcp, lower score. |
| 43 | [sling-cli](https://github.com/slingdata-io/sling-cli) | app | Data movement CLI; MCP is a secondary mode. |
| 44 | [Orkas-VideoStudio](https://github.com/Orkas-AI/Orkas-VideoStudio) | app | Video editor application. |
| 52 | [memory](https://github.com/modelcontextprotocol/servers) | shelf | Already on the tekt shelf as `memory`. |
| 53 | [mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | niche | 3D modelling in Blender only. |
| 54 | [xerj](https://github.com/xerj-org/xerj) | app | Self-hosted search engine; MCP queries its own index. |
| 55 | [Skill_Seekers](https://github.com/yusufkaraaslan/Skill_Seekers) | app | Converts docs into agent skills; MCP is a secondary interface. |
| 56 | [ida-pro-mcp](https://github.com/mrexodia/ida-pro-mcp) | niche | Needs commercial IDA Pro; reverse-engineering only. |
| 61 | [google-maps-scraper](https://github.com/gosom/google-maps-scraper) | niche | Single-site scraper (Google Maps listings). |
| 64 | [tabularis](https://github.com/TabularisDB/tabularis) | app | Desktop SQL workspace with an MCP mode. |
| 65 | [anything-analyzer](https://github.com/Mouseww/anything-analyzer) | app | Protocol analysis desktop tool (MITM proxy). |
| 66 | [stealth-browser-mcp](https://github.com/vibheksoni/stealth-browser-mcp) | niche | Anti-detection browsing; policy risk for a default shelf. |
| 67 | [aoci-code](https://github.com/aoci-spec/aoci-code) | dup | Codebase map; same function as codebase-memory-mcp, lower score. |
| 68 | [Captae](https://github.com/sol1560/Captae) | app | Media downloader application. |
| 69 | [gflow-cli](https://github.com/ffroliva/gflow-cli) | niche | Single paid video service (Google Flow). |
| 71 | [contextplus](https://github.com/forloopcodes/contextplus) | dup | Code intelligence; same function as codebase-memory-mcp and serena, lower score. |
| 72 | [solomd](https://github.com/zhitongblog/solomd) | app | Markdown editor application. |
| 74 | [datagouv-mcp](https://github.com/datagouv/datagouv-mcp) | niche | One national open-data portal (data.gouv.fr). |
| 75 | [tradememory-protocol](https://github.com/mnemox-ai/tradememory-protocol) | niche | Trading-agent audit trail. |
| 79 | [Panache](https://github.com/SXP-Simon/Panache) | app | Handwriting page designer. |
| 85 | [novamira](https://github.com/use-novamira/novamira) | niche | WordPress sites only. |
| 86 | [drift](https://github.com/dadbodgeoff/drift) | dup | Same function as codebase-memory-mcp and serena, lower score. |
| 88 | [swarmvault](https://github.com/swarmclawai/swarmvault) | app | Knowledge-vault CLI and skill installer; MCP is one interface (same pattern as graphify). |
| 93 | [code-context-engine](https://github.com/elara-labs/code-context-engine) | dup | Code index; same function as codebase-memory-mcp and serena, lower score. |
| 94 | [llm-wiki-v2](https://github.com/crow-hq/llm-wiki-v2) | app | LLM-wiki library and desktop app; MCP is one interface and filing needs an LLM. |
| 104 | [aspera-cli](https://github.com/IBM/aspera-cli) | niche | Needs IBM Aspera transfer service. |
| 105 | [n8n/mcp](https://github.com/n8n-io/n8n) | app | Workflow platform; MCP is a module of the platform. |
| 107 | [open-seo-mcp-claude-skills](https://github.com/Ryze-AI-Adgent/open-seo-mcp-claude-skills) | not-server | SEO skills bundle; the MCP part wraps paid SEO APIs. |
| 169 | [osaurus](https://github.com/osaurus-ai/osaurus) | app | macOS agent harness. |
| 171 | [AutoRAG](https://github.com/Marker-Inc-Korea/AutoRAG) | app | Personal library and RAG application. |
| 189 | [kubefwd](https://github.com/txn2/kubefwd) | not-server | Port-forwarding CLI; MCP is incidental. |
| 197 | [papersgpt-for-zotero](https://github.com/papersgpt/papersgpt-for-zotero) | app | Zotero research plugin with an MCP mode. |
| 201 | [mcp_agent_mail](https://github.com/Dicklesworthstone/mcp_agent_mail) | variant | Deprecated; superseded by mcp_agent_mail_rust. |
| 257 | [dify/mcp](https://github.com/langgenius/dify) | app | LLM app platform; MCP is a module of the platform. |
| 259 | [fetch](https://github.com/modelcontextprotocol/servers) | shelf | Already on the tekt shelf as `fetch`. |
| 262 | [editor](https://github.com/pascalorg/editor) | app | 3D architecture application with an MCP endpoint. |
| 265 | [TREK](https://github.com/liketrek/TREK) | app | Travel planner application. |
| 323 | [line-bot-mcp-server](https://github.com/line/line-bot-mcp-server) | niche | Regional messaging service (LINE). |
| 394 | [ruflo/mcp](https://github.com/ruvnet/ruflo) | app | Agent harness; MCP is a module of the harness. |
| 398 | [bla](https://github.com/qybaihe/bla) | app | Security operations platform. |
| 400 | [fast-anything](https://github.com/EL4CTEO/fast-anything) | niche | Command performance profiler; narrow use. |
| 404 | [Jantt](https://github.com/AhmadHassan-BTed/Jantt) | app | Gantt chart application. |
| 410 | [dagu](https://github.com/dagucloud/dagu) | app | Workflow orchestrator. |
| 412 | [pipeshub-ai](https://github.com/pipeshub-ai/pipeshub-ai) | app | Enterprise search platform. |
| 416 | [FlyEnv](https://github.com/xpf0000/FlyEnv) | app | Local development environment manager. |
| 468 | [mcp-server](https://github.com/sv-number/mcp-server) | niche | Paid phone-number service. |
| 509 | [godwit](https://github.com/godwit-email/godwit) | app | Desktop email client. |
| 592 | [everything](https://github.com/modelcontextprotocol/servers) | niche | Protocol test server; exercises MCP features, no end-user tools. |
| 593 | [sequentialthinking](https://github.com/modelcontextprotocol/servers) | shelf | Already on the tekt shelf as `sequential-thinking`. |
| 594 | [time](https://github.com/modelcontextprotocol/servers) | shelf | Already on the tekt shelf as `time`. |
| 614 | [nexting](https://github.com/Nexting-ai/nexting) | app | Agent scheduling platform. |
| 622 | [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | app | Marketing analysis tool. |
| 782 | [TrendRadar](https://github.com/sansan0/TrendRadar) | app | Trend monitoring application. |

## Scores for the full long list

One line per long-list candidate, ranked by total, then stars. Pop, Fresh, Maint, Local, Lic and Fit are the six criteria. † marks values read at a pinned commit. Status is `shortlist`, a gate code, `cap` or `same repo` (eligible above the cutoff but not taken), `below cutoff`, or `other` (no category). Repository links are unpinned and follow the default branch.

| # | Server | Category | Stars | Pop | Fresh | Maint | Local | Lic | Fit | Total | Status |
|---:|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | [git](https://github.com/modelcontextprotocol/servers) † | devtools | 92,963 | 5 | 5 | 5 | 5 | 5 | 5 | 30 | **[shortlist](#s-git)** |
| 2 | [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) † | browser | 63,853 | 5 | 5 | 5 | 5 | 5 | 5 | 30 | **[shortlist](#s-chrome-devtools-mcp)** |
| 3 | [browser-use/mcp](https://github.com/browser-use/browser-use) † | browser | 123,747 | 5 | 5 | 5 | 4 | 5 | 5 | 29 | **[shortlist](#s-browser-use-mcp)** |
| 4 | [browser](https://github.com/lightpanda-io/browser) † | browser | 43,437 | 4 | 5 | 5 | 5 | 5 | 5 | 29 | **[shortlist](#s-lightpanda)** |
| 5 | [playwright-mcp](https://github.com/microsoft/playwright-mcp) † | browser | 41,163 | 4 | 5 | 5 | 5 | 5 | 5 | 29 | **[shortlist](#s-playwright-mcp)** |
| 6 | [context7/admin-mcp](https://github.com/upstash/context7) | docs | 66,545 | 5 | 5 | 5 | 3 | 5 | 5 | 28 | variant |
| 7 | [context7/mcp](https://github.com/upstash/context7) † | docs | 66,545 | 5 | 5 | 5 | 3 | 5 | 5 | 28 | **[shortlist](#s-context7)** |
| 8 | [graphify](https://github.com/Graphify-Labs/graphify) | memory | 162,001 | 5 | 5 | 3 | 5 | 5 | 4 | 27 | app |
| 9 | [codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) † | devtools | 50,105 | 4 | 5 | 3 | 5 | 5 | 5 | 27 | **[shortlist](#s-codebase-memory-mcp)** |
| 10 | [github-mcp-server](https://github.com/github/github-mcp-server) | devtools | 35,343 | 4 | 5 | 5 | 3 | 5 | 5 | 27 | shelf |
| 11 | [serena](https://github.com/oraios/serena) † | devtools | 32,317 | 4 | 5 | 3 | 5 | 5 | 5 | 27 | **[shortlist](#s-serena)** |
| 12 | [mcp-toolbox](https://github.com/googleapis/mcp-toolbox) † | database | 17,283 | 4 | 5 | 5 | 4 | 5 | 4 | 27 | **[shortlist](#s-mcp-toolbox)** |
| 13 | [mcp/aws-documentation-mcp-server](https://github.com/awslabs/mcp) † | docs | 10,036 | 3 | 5 | 5 | 3 | 5 | 5 | 26 | **[shortlist](#s-aws-documentation-mcp-server)** |
| 14 | [massCode](https://github.com/massCodeIO/massCode) | docs | 7,129 | 3 | 5 | 3 | 5 | 5 | 5 | 26 | app |
| 15 | [MobileBuildMCP](https://github.com/getsentry/MobileBuildMCP) | devtools | 6,663 | 3 | 5 | 5 | 3 | 5 | 5 | 26 | niche |
| 16 | [mcp-server-qdrant](https://github.com/qdrant/mcp-server-qdrant) † | database | 1,591 | 2 | 5 | 5 | 5 | 5 | 4 | 26 | **[shortlist](#s-mcp-server-qdrant)** |
| 17 | [iso-topology](https://github.com/NexusFox88/iso-topology) | devtools | 228 | 1 | 5 | 5 | 5 | 5 | 5 | 26 | niche |
| 18 | [stitch-skills](https://github.com/google-labs-code/stitch-skills) | devtools | 18,323 | 4 | 5 | 3 | 3 | 5 | 5 | 25 | not-server |
| 19 | [browser-tools-mcp](https://github.com/AgentDeskAI/browser-tools-mcp) | browser | 7,349 | 3 | 5 | 3 | 4 | 5 | 5 | 25 | stale |
| 20 | [mcp-server-cloudflare/docs-ai-search](https://github.com/cloudflare/mcp-server-cloudflare) † | docs | 4,544 | 3 | 5 | 5 | 2 | 5 | 5 | 25 | **[shortlist](#s-cloudflare-docs)** |
| 21 | [mcp-grafana](https://github.com/grafana/mcp-grafana) † | cloud | 3,792 | 3 | 5 | 5 | 4 | 5 | 3 | 25 | **[shortlist](#s-mcp-grafana)** |
| 22 | [reticle](https://github.com/reticlehq/reticle) | browser | 1,373 | 2 | 5 | 3 | 5 | 5 | 5 | 25 | niche |
| 23 | [mongodb-mcp-server](https://github.com/mongodb-js/mongodb-mcp-server) † | database | 1,173 | 2 | 5 | 5 | 4 | 5 | 4 | 25 | **[shortlist](#s-mongodb-mcp-server)** |
| 24 | [mcp-clickhouse](https://github.com/ClickHouse/mcp-clickhouse) † | database | 934 | 2 | 5 | 5 | 4 | 5 | 4 | 25 | **[shortlist](#s-mcp-clickhouse)** |
| 25 | [next-devtools-mcp](https://github.com/vercel/next-devtools-mcp) | devtools | 836 | 2 | 5 | 5 | 3 | 5 | 5 | 25 | niche |
| 26 | [remote-desktop-commander](https://github.com/desktop-commander/remote-desktop-commander) | filesystem | 297 | 1 | 5 | 5 | 5 | 5 | 4 | 25 | variant |
| 27 | [filesystem](https://github.com/modelcontextprotocol/servers) | filesystem | 92,963 | 5 | 5 | 5 | 5 | 0 | 4 | 24 | shelf |
| 28 | [storybook](https://github.com/storybookjs/storybook) | devtools | 91,981 | 5 | 5 | 1 | 3 | 5 | 5 | 24 | app |
| 29 | [dbx](https://github.com/t8y2/dbx) | database | 33,756 | 4 | 5 | 1 | 5 | 5 | 4 | 24 | app |
| 30 | [apify-mcp-server](https://github.com/apify/apify-mcp-server) † | search | 21,264 | 4 | 5 | 5 | 1 | 5 | 4 | 24 | **[shortlist](#s-apify-mcp-server)** |
| 31 | [Trail-Code](https://github.com/trailhq/Trail-Code) | memory | 11,822 | 3 | 5 | 3 | 4 | 5 | 4 | 24 | dup |
| 32 | [repowise](https://github.com/repowise-dev/repowise) | devtools | 8,634 | 3 | 5 | 3 | 3 | 5 | 5 | 24 | dup |
| 33 | [magic-mcp](https://github.com/21st-dev/magic-mcp) † | devtools | 7,093 | 3 | 5 | 5 | 1 | 5 | 5 | 24 | proxy |
| 34 | [semble](https://github.com/MinishLab/semble) | devtools | 6,570 | 3 | 5 | 3 | 3 | 5 | 5 | 24 | dup |
| 35 | [btrace](https://github.com/btraceio/btrace) | devtools | 5,998 | 3 | 5 | 3 | 3 | 5 | 5 | 24 | niche |
| 36 | [agent-device](https://github.com/callstack/agent-device) | devtools | 5,790 | 3 | 5 | 1 | 5 | 5 | 5 | 24 | dup |
| 37 | [exa-mcp-server](https://github.com/exa-labs/exa-mcp-server) † | search | 5,344 | 3 | 5 | 5 | 2 | 5 | 4 | 24 | **[shortlist](#s-exa-mcp-server)** |
| 38 | [notion-mcp-server](https://github.com/makenotion/notion-mcp-server) † | docs | 4,754 | 3 | 5 | 5 | 1 | 5 | 5 | 24 | **[shortlist](#s-notion-mcp-server)** |
| 39 | [mcp-server-cloudflare/browser-rendering](https://github.com/cloudflare/mcp-server-cloudflare) | browser | 4,544 | 3 | 5 | 5 | 1 | 5 | 5 | 24 | cap |
| 40 | [CodeGraphContext](https://github.com/CodeGraphContext/CodeGraphContext) | devtools | 4,491 | 3 | 5 | 1 | 5 | 5 | 5 | 24 | dup |
| 41 | [obsidian-local-rest-api](https://github.com/coddingtonbear/obsidian-local-rest-api) † | docs | 3,300 | 3 | 5 | 1 | 5 | 5 | 5 | 24 | cap |
| 42 | [opentabs](https://github.com/opentabs-dev/opentabs) | browser | 1,045 | 2 | 5 | 3 | 4 | 5 | 5 | 24 | cap |
| 43 | [sling-cli](https://github.com/slingdata-io/sling-cli) | database | 934 | 2 | 5 | 3 | 5 | 5 | 4 | 24 | app |
| 44 | [Orkas-VideoStudio](https://github.com/Orkas-AI/Orkas-VideoStudio) | devtools | 652 | 1 | 5 | 3 | 5 | 5 | 5 | 24 | app |
| 45 | [DebugMCP](https://github.com/microsoft/DebugMCP) † | devtools | 599 | 1 | 5 | 3 | 5 | 5 | 5 | 24 | **[shortlist](#s-debugmcp)** |
| 46 | [mcp-server-motherduck](https://github.com/motherduckdb/mcp-server-motherduck) † | database | 548 | 1 | 5 | 5 | 4 | 5 | 4 | 24 | cap |
| 47 | [spytrend-mcp](https://github.com/Spytrend/spytrend-mcp) | docs | 447 | 1 | 5 | 5 | 3 | 5 | 5 | 24 | cap |
| 48 | [mcp](https://github.com/IBM/mcp) | devtools | 422 | 1 | 5 | 5 | 3 | 5 | 5 | 24 | cap |
| 49 | [kiln](https://github.com/instruktlabs/kiln) | devtools | 375 | 1 | 5 | 3 | 5 | 5 | 5 | 24 | cap |
| 50 | [android-skills-mcp](https://github.com/skydoves/android-skills-mcp) | devtools | 229 | 1 | 5 | 5 | 3 | 5 | 5 | 24 | cap |
| 51 | [mcp-server](https://github.com/browserstack/mcp-server) | browser | 155 | 0 | 5 | 5 | 4 | 5 | 5 | 24 | cap |
| 52 | [memory](https://github.com/modelcontextprotocol/servers) | memory | 92,963 | 5 | 5 | 5 | 4 | 0 | 4 | 23 | shelf |
| 53 | [mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | other | 39,625 | 4 | 5 | 5 | 3 | 5 | 1 | 23 | niche |
| 54 | [xerj](https://github.com/xerj-org/xerj) | search | 27,564 | 4 | 5 | 3 | 2 | 5 | 4 | 23 | app |
| 55 | [Skill_Seekers](https://github.com/yusufkaraaslan/Skill_Seekers) | docs | 15,523 | 4 | 5 | 1 | 3 | 5 | 5 | 23 | app |
| 56 | [ida-pro-mcp](https://github.com/mrexodia/ida-pro-mcp) | devtools | 13,781 | 4 | 5 | 1 | 3 | 5 | 5 | 23 | niche |
| 57 | [DesktopCommanderMCP](https://github.com/wonderwhy-er/DesktopCommanderMCP) † | filesystem | 10,634 | 3 | 5 | 1 | 5 | 5 | 4 | 23 | **[shortlist](#s-desktopcommandermcp)** |
| 58 | [mcp/mysql-mcp-server](https://github.com/awslabs/mcp) | database | 10,036 | 3 | 5 | 5 | 1 | 5 | 4 | 23 | cap |
| 59 | [mcp/oracle-mcp-server](https://github.com/awslabs/mcp) | database | 10,036 | 3 | 5 | 5 | 1 | 5 | 4 | 23 | cap |
| 60 | [mcp/postgres-mcp-server](https://github.com/awslabs/mcp) | database | 10,036 | 3 | 5 | 5 | 1 | 5 | 4 | 23 | cap |
| 61 | [google-maps-scraper](https://github.com/gosom/google-maps-scraper) | search | 8,818 | 3 | 5 | 1 | 5 | 5 | 4 | 23 | niche |
| 62 | [engram](https://github.com/Gentleman-Programming/engram) † | memory | 8,596 | 3 | 5 | 1 | 5 | 5 | 4 | 23 | **[shortlist](#s-engram)** |
| 63 | [mcp](https://github.com/BrowserMCP/mcp) | browser | 7,500 | 3 | 5 | 1 | 4 | 5 | 5 | 23 | cap |
| 64 | [tabularis](https://github.com/TabularisDB/tabularis) | database | 5,787 | 3 | 5 | 1 | 5 | 5 | 4 | 23 | app |
| 65 | [anything-analyzer](https://github.com/Mouseww/anything-analyzer) | browser | 3,992 | 3 | 5 | 1 | 4 | 5 | 5 | 23 | app |
| 66 | [stealth-browser-mcp](https://github.com/vibheksoni/stealth-browser-mcp) | browser | 3,442 | 3 | 5 | 1 | 4 | 5 | 5 | 23 | niche |
| 67 | [aoci-code](https://github.com/aoci-spec/aoci-code) | memory | 3,335 | 3 | 5 | 1 | 5 | 5 | 4 | 23 | dup |
| 68 | [Captae](https://github.com/sol1560/Captae) | browser | 2,516 | 2 | 5 | 1 | 5 | 5 | 5 | 23 | app |
| 69 | [gflow-cli](https://github.com/ffroliva/gflow-cli) | devtools | 2,358 | 2 | 5 | 1 | 5 | 5 | 5 | 23 | niche |
| 70 | [DevDocs](https://github.com/cyberagiinc/DevDocs) | docs | 2,111 | 2 | 3 | 3 | 5 | 5 | 5 | 23 | cap |
| 71 | [contextplus](https://github.com/forloopcodes/contextplus) | devtools | 1,987 | 2 | 5 | 1 | 5 | 5 | 5 | 23 | dup |
| 72 | [solomd](https://github.com/zhitongblog/solomd) | docs | 1,959 | 2 | 5 | 1 | 5 | 5 | 5 | 23 | app |
| 73 | [mcpvault](https://github.com/bitbonsai/mcpvault) | docs | 1,765 | 2 | 5 | 3 | 3 | 5 | 5 | 23 | cap |
| 74 | [datagouv-mcp](https://github.com/datagouv/datagouv-mcp) | search | 1,647 | 2 | 5 | 5 | 2 | 5 | 4 | 23 | niche |
| 75 | [tradememory-protocol](https://github.com/mnemox-ai/tradememory-protocol) | memory | 1,471 | 2 | 5 | 3 | 4 | 5 | 4 | 23 | niche |
| 76 | [atlassian-mcp-server](https://github.com/atlassian/atlassian-mcp-server) | docs | 1,220 | 2 | 5 | 5 | 1 | 5 | 5 | 23 | cap |
| 77 | [agent-plugin](https://github.com/ChatCut-Inc/agent-plugin) | docs | 1,200 | 2 | 5 | 3 | 3 | 5 | 5 | 23 | cap |
| 78 | [ref-tools-mcp](https://github.com/ref-tools/ref-tools-mcp) | docs | 1,192 | 2 | 5 | 1 | 5 | 5 | 5 | 23 | cap |
| 79 | [Panache](https://github.com/SXP-Simon/Panache) | docs | 1,108 | 2 | 5 | 1 | 5 | 5 | 5 | 23 | app |
| 80 | [mcp-neo4j](https://github.com/neo4j-contrib/mcp-neo4j) † | database | 1,000 | 2 | 5 | 3 | 4 | 5 | 4 | 23 | cap |
| 81 | [mcp-jetbrains](https://github.com/JetBrains/mcp-jetbrains) | devtools | 962 | 2 | 3 | 5 | 3 | 5 | 5 | 23 | cap |
| 82 | [MCP](https://github.com/jina-ai/MCP) † | search | 942 | 2 | 5 | 5 | 2 | 5 | 4 | 23 | **[shortlist](#s-jina-mcp)** |
| 83 | [idea-reality-mcp](https://github.com/mnemox-ai/idea-reality-mcp) | devtools | 839 | 2 | 5 | 3 | 3 | 5 | 5 | 23 | cap |
| 84 | [tokensave-cli](https://github.com/tokensave-dev/tokensave-cli) | devtools | 806 | 2 | 5 | 3 | 3 | 5 | 5 | 23 | cap |
| 85 | [novamira](https://github.com/use-novamira/novamira) | docs | 796 | 2 | 5 | 1 | 5 | 5 | 5 | 23 | niche |
| 86 | [drift](https://github.com/dadbodgeoff/drift) | devtools | 795 | 2 | 5 | 1 | 5 | 5 | 5 | 23 | dup |
| 87 | [mcp-server-elasticsearch](https://github.com/elastic/mcp-server-elasticsearch) | database | 750 | 1 | 5 | 5 | 3 | 5 | 4 | 23 | cap |
| 88 | [swarmvault](https://github.com/swarmclawai/swarmvault) † | memory | 745 | 1 | 5 | 3 | 5 | 5 | 4 | 23 | app |
| 89 | [mcp-server-neon](https://github.com/neondatabase/mcp-server-neon) | database | 674 | 1 | 5 | 5 | 3 | 5 | 4 | 23 | cap |
| 90 | [mcp-redis](https://github.com/redis/mcp-redis) | database | 651 | 1 | 5 | 5 | 3 | 5 | 4 | 23 | cap |
| 91 | [dbt-mcp](https://github.com/dbt-labs/dbt-mcp) | database | 626 | 1 | 5 | 5 | 3 | 5 | 4 | 23 | cap |
| 92 | [mcp](https://github.com/oracle/mcp) | database | 494 | 1 | 5 | 5 | 3 | 5 | 4 | 23 | cap |
| 93 | [code-context-engine](https://github.com/elara-labs/code-context-engine) | search | 476 | 1 | 5 | 3 | 5 | 5 | 4 | 23 | dup |
| 94 | [llm-wiki-v2](https://github.com/crow-hq/llm-wiki-v2) | memory | 360 | 1 | 5 | 3 | 5 | 5 | 4 | 23 | app |
| 95 | [uteke](https://github.com/codecoradev/uteke) † | memory | 338 | 1 | 5 | 3 | 5 | 5 | 4 | 23 | **[shortlist](#s-uteke)** |
| 96 | [mcp](https://github.com/neo4j/mcp) | database | 311 | 1 | 5 | 5 | 3 | 5 | 4 | 23 | cap |
| 97 | [mcp-server-milvus](https://github.com/zilliztech/mcp-server-milvus) | database | 246 | 1 | 5 | 5 | 3 | 5 | 4 | 23 | cap |
| 98 | [parse-dmarc](https://github.com/dmarcguardhq/parse-dmarc) | database | 242 | 1 | 5 | 3 | 5 | 5 | 4 | 23 | cap |
| 99 | [agent-lsp](https://github.com/blackwell-systems/agent-lsp) | devtools | 197 | 0 | 5 | 3 | 5 | 5 | 5 | 23 | cap |
| 100 | [miro-ai](https://github.com/miroapp/miro-ai) | devtools | 177 | 0 | 5 | 5 | 3 | 5 | 5 | 23 | cap |
| 101 | [opendocswork-mcp](https://github.com/Aimino-Tech/opendocswork-mcp) | docs | 168 | 0 | 5 | 3 | 5 | 5 | 5 | 23 | cap |
| 102 | [aks-mcp](https://github.com/Azure/aks-mcp) | devtools | 149 | 0 | 5 | 5 | 3 | 5 | 5 | 23 | cap |
| 103 | [suvadu](https://github.com/AppachiTech/suvadu) | devtools | 136 | 0 | 5 | 3 | 5 | 5 | 5 | 23 | cap |
| 104 | [aspera-cli](https://github.com/IBM/aspera-cli) | filesystem | 105 | 0 | 5 | 5 | 4 | 5 | 4 | 23 | niche |
| 105 | [n8n/mcp](https://github.com/n8n-io/n8n) | cloud | 214,433 | 5 | 5 | 5 | 2 | 2 | 3 | 22 | app |
| 106 | [mcp-chrome](https://github.com/hangwin/mcp-chrome) | browser | 12,600 | 4 | 3 | 1 | 4 | 5 | 5 | 22 | cap |
| 107 | [open-seo-mcp-claude-skills](https://github.com/Ryze-AI-Adgent/open-seo-mcp-claude-skills) | search | 12,399 | 3 | 5 | 3 | 2 | 5 | 4 | 22 | not-server |
| 108 | [GhidraMCP](https://github.com/LaurieWired/GhidraMCP) | devtools | 12,301 | 3 | 5 | 1 | 3 | 5 | 5 | 22 | cap |
| 109 | [mobile-mcp](https://github.com/mobile-next/mobile-mcp) | devtools | 11,417 | 3 | 5 | 1 | 3 | 5 | 5 | 22 | cap |
| 110 | [mcp/amazon-bedrock-agentcore-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 111 | [mcp/amazon-kendra-index-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 112 | [mcp/amazon-keyspaces-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 113 | [mcp/amazon-mq-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 114 | [mcp/amazon-neptune-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 115 | [mcp/amazon-qbusiness-anonymous-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 116 | [mcp/amazon-qindex-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 117 | [mcp/amazon-sns-sqs-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 118 | [mcp/amazon-translate-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 119 | [mcp/aurora-dsql-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 120 | [mcp/aws-api-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 121 | [mcp/aws-appsync-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 122 | [mcp/aws-bedrock-custom-model-import-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 123 | [mcp/aws-dataprocessing-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 124 | [mcp/aws-for-sap-management-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 125 | [mcp/aws-healthomics-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 126 | [mcp/aws-iac-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 127 | [mcp/aws-iot-sitewise-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 128 | [mcp/aws-knowledge-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 129 | [mcp/aws-location-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 130 | [mcp/aws-network-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 131 | [mcp/aws-pricing-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 132 | [mcp/aws-serverless-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 133 | [mcp/aws-support-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 134 | [mcp/aws-transform-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 135 | [mcp/bedrock-kb-retrieval-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 136 | [mcp/billing-cost-management-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 137 | [mcp/ccapi-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 138 | [mcp/cloudtrail-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 139 | [mcp/cloudwatch-applicationsignals-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 140 | [mcp/cloudwatch-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 141 | [mcp/db2-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 142 | [mcp/document-loader-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 143 | [mcp/documentdb-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 144 | [mcp/dynamodb-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 145 | [mcp/ecs-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 146 | [mcp/eks-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 147 | [mcp/elasticache-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 148 | [mcp/finch-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 149 | [mcp/healthimaging-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 150 | [mcp/healthlake-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 151 | [mcp/iam-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 152 | [mcp/lambda-tool-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 153 | [mcp/memcached-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 154 | [mcp/mssql-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 155 | [mcp/openapi-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 156 | [mcp/prometheus-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 157 | [mcp/redshift-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 158 | [mcp/roda-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 159 | [mcp/s3-tables-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 160 | [mcp/sagemaker-ai-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 161 | [mcp/sagemaker-unified-studio-spark-troubleshooting-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 162 | [mcp/sagemaker-unified-studio-spark-upgrade-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 163 | [mcp/security-agent-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 164 | [mcp/stepfunctions-tool-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 165 | [mcp/timestream-for-influxdb-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 166 | [mcp/valkey-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 167 | [mcp/well-architected-security-mcp-server](https://github.com/awslabs/mcp) | cloud | 10,036 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 168 | [git-mcp](https://github.com/idosal/git-mcp) | docs | 8,568 | 3 | 3 | 1 | 5 | 5 | 5 | 22 | cap |
| 169 | [osaurus](https://github.com/osaurus-ai/osaurus) | other | 8,311 | 3 | 5 | 3 | 5 | 5 | 1 | 22 | app |
| 170 | [jscpd](https://github.com/kucherenko/jscpd) | devtools | 6,706 | 3 | 5 | 1 | 3 | 5 | 5 | 22 | cap |
| 171 | [AutoRAG](https://github.com/Marker-Inc-Korea/AutoRAG) | other | 6,329 | 3 | 5 | 3 | 5 | 5 | 1 | 22 | app |
| 172 | [flint-chart](https://github.com/microsoft/flint-chart) | other | 4,645 | 3 | 5 | 5 | 3 | 5 | 1 | 22 | other |
| 173 | [mcp-obsidian](https://github.com/MarkusPfundstein/mcp-obsidian) | docs | 4,583 | 3 | 5 | 1 | 3 | 5 | 5 | 22 | cap |
| 174 | [mcp-server-cloudflare/ai-gateway](https://github.com/cloudflare/mcp-server-cloudflare) | cloud | 4,544 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 175 | [mcp-server-cloudflare/auditlogs](https://github.com/cloudflare/mcp-server-cloudflare) | cloud | 4,544 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 176 | [mcp-server-cloudflare/autorag](https://github.com/cloudflare/mcp-server-cloudflare) | cloud | 4,544 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 177 | [mcp-server-cloudflare/cloudflare-blog](https://github.com/cloudflare/mcp-server-cloudflare) | cloud | 4,544 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 178 | [mcp-server-cloudflare/cloudflare-one-casb](https://github.com/cloudflare/mcp-server-cloudflare) | cloud | 4,544 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 179 | [mcp-server-cloudflare/dex-analysis](https://github.com/cloudflare/mcp-server-cloudflare) | cloud | 4,544 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 180 | [mcp-server-cloudflare/dns-analytics](https://github.com/cloudflare/mcp-server-cloudflare) | cloud | 4,544 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 181 | [mcp-server-cloudflare/graphql](https://github.com/cloudflare/mcp-server-cloudflare) | cloud | 4,544 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 182 | [mcp-server-cloudflare/logpush](https://github.com/cloudflare/mcp-server-cloudflare) | cloud | 4,544 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 183 | [mcp-server-cloudflare/radar](https://github.com/cloudflare/mcp-server-cloudflare) | cloud | 4,544 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 184 | [mcp-server-cloudflare/stack-mcp](https://github.com/cloudflare/mcp-server-cloudflare) | cloud | 4,544 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 185 | [mcp-server-cloudflare/workers-bindings](https://github.com/cloudflare/mcp-server-cloudflare) | cloud | 4,544 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 186 | [mcp-server-cloudflare/workers-builds](https://github.com/cloudflare/mcp-server-cloudflare) | cloud | 4,544 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 187 | [mcp-server-cloudflare/workers-observability](https://github.com/cloudflare/mcp-server-cloudflare) | cloud | 4,544 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | same repo |
| 188 | [excel-mcp-server](https://github.com/haris-musa/excel-mcp-server) | docs | 4,428 | 3 | 5 | 1 | 3 | 5 | 5 | 22 | cap |
| 189 | [kubefwd](https://github.com/txn2/kubefwd) | cloud | 4,190 | 3 | 5 | 1 | 5 | 5 | 3 | 22 | not-server |
| 190 | [mcp/Azure.Mcp.Server](https://github.com/microsoft/mcp) † | cloud | 3,943 | 3 | 5 | 5 | 1 | 5 | 3 | 22 | **[shortlist](#s-azure-mcp-server)** |
| 191 | [mcp/Fabric.Mcp.Server](https://github.com/microsoft/mcp) | other | 3,943 | 3 | 5 | 5 | 3 | 5 | 1 | 22 | other |
| 192 | [pinky](https://github.com/DIYgod/pinky) | devtools | 3,505 | 3 | 5 | 1 | 3 | 5 | 5 | 22 | below cutoff |
| 193 | [kordoc](https://github.com/chrisryugj/kordoc) | docs | 3,351 | 3 | 5 | 1 | 3 | 5 | 5 | 22 | below cutoff |
| 194 | [js-reverse-mcp](https://github.com/zhizhuodemao/js-reverse-mcp) | browser | 3,149 | 2 | 5 | 1 | 4 | 5 | 5 | 22 | below cutoff |
| 195 | [mcp/mcp-server-postgrest](https://github.com/supabase/mcp) | database | 3,061 | 2 | 5 | 5 | 1 | 5 | 4 | 22 | below cutoff |
| 196 | [mcp/mcp-server-supabase](https://github.com/supabase/mcp) | database | 3,061 | 2 | 5 | 5 | 1 | 5 | 4 | 22 | below cutoff |
| 197 | [papersgpt-for-zotero](https://github.com/papersgpt/papersgpt-for-zotero) | search | 2,735 | 2 | 5 | 1 | 5 | 5 | 4 | 22 | app |
| 198 | [modelcontextprotocol](https://github.com/perplexityai/modelcontextprotocol) † | search | 2,700 | 2 | 5 | 5 | 1 | 5 | 4 | 22 | below cutoff |
| 199 | [tavily-mcp](https://github.com/tavily-ai/tavily-mcp) | search | 2,531 | 2 | 5 | 5 | 1 | 5 | 4 | 22 | below cutoff |
| 200 | [webclaw](https://github.com/0xMassi/webclaw) † | search | 2,496 | 2 | 5 | 1 | 5 | 5 | 4 | 22 | below cutoff |
| 201 | [mcp_agent_mail](https://github.com/Dicklesworthstone/mcp_agent_mail) | database | 2,254 | 2 | 5 | 1 | 5 | 5 | 4 | 22 | variant |
| 202 | [deja-vu](https://github.com/vshulcz/deja-vu) † | memory | 1,939 | 2 | 5 | 1 | 5 | 5 | 4 | 22 | below cutoff |
| 203 | [webbrain](https://github.com/webbrain-one/webbrain) | browser | 1,901 | 2 | 5 | 1 | 4 | 5 | 5 | 22 | below cutoff |
| 204 | [terminator](https://github.com/mediar-ai/terminator) | browser | 1,682 | 2 | 3 | 3 | 4 | 5 | 5 | 22 | below cutoff |
| 205 | [brave-search-mcp-server](https://github.com/brave/brave-search-mcp-server) † | search | 1,641 | 2 | 5 | 5 | 1 | 5 | 4 | 22 | below cutoff |
| 206 | [terraform-mcp-server](https://github.com/hashicorp/terraform-mcp-server) | cloud | 1,570 | 2 | 5 | 5 | 2 | 5 | 3 | 22 | below cutoff |
| 207 | [browse](https://github.com/anomalyco/browse) | browser | 1,482 | 2 | 5 | 1 | 4 | 5 | 5 | 22 | below cutoff |
| 208 | [fetcher-mcp](https://github.com/jae-jae/fetcher-mcp) | browser | 1,087 | 2 | 5 | 1 | 4 | 5 | 5 | 22 | below cutoff |
| 209 | [gcloud-mcp](https://github.com/googleapis/gcloud-mcp) | cloud | 969 | 2 | 5 | 5 | 2 | 5 | 3 | 22 | below cutoff |
| 210 | [iai-personal-memory-engine](https://github.com/CodeAbra/iai-personal-memory-engine) | memory | 936 | 2 | 5 | 1 | 5 | 5 | 4 | 22 | below cutoff |
| 211 | [auto-browser](https://github.com/LvcidPsyche/auto-browser) | browser | 929 | 2 | 5 | 1 | 4 | 5 | 5 | 22 | below cutoff |
| 212 | [projectmem](https://github.com/riponcm/projectmem) | memory | 898 | 2 | 5 | 1 | 5 | 5 | 4 | 22 | below cutoff |
| 213 | [browser-use-mcp-server](https://github.com/kontext-security/browser-use-mcp-server) | browser | 849 | 2 | 5 | 1 | 4 | 5 | 5 | 22 | below cutoff |
| 214 | [gemini-skill](https://github.com/WJZ-P/gemini-skill) | browser | 840 | 2 | 5 | 1 | 4 | 5 | 5 | 22 | below cutoff |
| 215 | [huashu-chrome](https://github.com/alchaincyf/huashu-chrome) | browser | 804 | 2 | 5 | 1 | 4 | 5 | 5 | 22 | below cutoff |
| 216 | [codanna](https://github.com/bartolli/codanna) | devtools | 767 | 1 | 5 | 1 | 5 | 5 | 5 | 22 | below cutoff |
| 217 | [ProxmoxMCP-Plus](https://github.com/im-xiangda-li/ProxmoxMCP-Plus) | devtools | 703 | 1 | 5 | 3 | 3 | 5 | 5 | 22 | below cutoff |
| 218 | [tunnel-client](https://github.com/openai/tunnel-client) | other | 701 | 1 | 5 | 5 | 5 | 5 | 1 | 22 | other |
| 219 | [Overture](https://github.com/SixHq/Overture) | devtools | 642 | 1 | 3 | 3 | 5 | 5 | 5 | 22 | below cutoff |
| 220 | [three-live](https://github.com/google/three-live) | other | 619 | 1 | 5 | 5 | 5 | 5 | 1 | 22 | other |
| 221 | [rigby2d](https://github.com/jaisurya-dev-art/rigby2d) | docs | 598 | 1 | 5 | 3 | 3 | 5 | 5 | 22 | below cutoff |
| 222 | [kagimcp](https://github.com/kagisearch/kagimcp) | search | 587 | 1 | 5 | 5 | 2 | 5 | 4 | 22 | below cutoff |
| 223 | [lean-lsp-mcp](https://github.com/oOo0oOo/lean-lsp-mcp) | devtools | 585 | 1 | 5 | 1 | 5 | 5 | 5 | 22 | below cutoff |
| 224 | [caura](https://github.com/caura-ai/caura) | memory | 579 | 1 | 5 | 3 | 4 | 5 | 4 | 22 | below cutoff |
| 225 | [anytype-mcp](https://github.com/anyproto/anytype-mcp) | docs | 562 | 1 | 5 | 1 | 5 | 5 | 5 | 22 | below cutoff |
| 226 | [entroly](https://github.com/juyterman1000/entroly) | devtools | 495 | 1 | 5 | 1 | 5 | 5 | 5 | 22 | below cutoff |
| 227 | [r3bl-open-core](https://github.com/r3bl-org/r3bl-open-core) | docs | 490 | 1 | 5 | 3 | 3 | 5 | 5 | 22 | below cutoff |
| 228 | [beever-atlas](https://github.com/Beever-AI/beever-atlas) | docs | 455 | 1 | 5 | 3 | 3 | 5 | 5 | 22 | below cutoff |
| 229 | [network-sketcher](https://github.com/cisco-open/network-sketcher) | docs | 434 | 1 | 5 | 1 | 5 | 5 | 5 | 22 | below cutoff |
| 230 | [jetbrains-index-mcp-plugin](https://github.com/hechtcarmel/jetbrains-index-mcp-plugin) | devtools | 412 | 1 | 5 | 1 | 5 | 5 | 5 | 22 | below cutoff |
| 231 | [api](https://github.com/vulnersCom/api) | search | 380 | 1 | 5 | 5 | 2 | 5 | 4 | 22 | below cutoff |
| 232 | [generator](https://github.com/context-hub/generator) | devtools | 346 | 1 | 5 | 1 | 5 | 5 | 5 | 22 | below cutoff |
| 233 | [mcp-server-simulator-ios-idb](https://github.com/InditexTech/mcp-server-simulator-ios-idb) | devtools | 346 | 1 | 5 | 3 | 3 | 5 | 5 | 22 | below cutoff |
| 234 | [synapse-ai](https://github.com/synapseorch-ai/synapse-ai) | cloud | 345 | 1 | 5 | 3 | 5 | 5 | 3 | 22 | below cutoff |
| 235 | [postman-mcp-server](https://github.com/postmanlabs/postman-mcp-server) | devtools | 339 | 1 | 5 | 3 | 3 | 5 | 5 | 22 | below cutoff |
| 236 | [nuphus-mcp](https://github.com/mrpulor-gh/nuphus-mcp) | browser | 338 | 1 | 5 | 1 | 5 | 5 | 5 | 22 | below cutoff |
| 237 | [mcp](https://github.com/es-ine/mcp) | search | 321 | 1 | 5 | 5 | 2 | 5 | 4 | 22 | below cutoff |
| 238 | [open-screenshot-generator](https://github.com/dotnetdreamer/open-screenshot-generator) | docs | 314 | 1 | 5 | 1 | 5 | 5 | 5 | 22 | below cutoff |
| 239 | [olcli](https://github.com/aloth/olcli) | devtools | 306 | 1 | 5 | 1 | 5 | 5 | 5 | 22 | below cutoff |
| 240 | [openapi-to-mcpserver](https://github.com/higress-group/openapi-to-mcpserver) | devtools | 297 | 1 | 5 | 3 | 3 | 5 | 5 | 22 | below cutoff |
| 241 | [markmap-mcp-server](https://github.com/jinzcdev/markmap-mcp-server) | docs | 290 | 1 | 5 | 3 | 3 | 5 | 5 | 22 | below cutoff |
| 242 | [paper-ai-detector](https://github.com/chengqing198-lang/paper-ai-detector) | docs | 290 | 1 | 5 | 1 | 5 | 5 | 5 | 22 | below cutoff |
| 243 | [Doyunha-Gopeak](https://github.com/HaD0Yun/Doyunha-Gopeak) | devtools | 279 | 1 | 5 | 1 | 5 | 5 | 5 | 22 | below cutoff |
| 244 | [Glide](https://github.com/SrivarsanK/Glide) | devtools | 250 | 1 | 5 | 1 | 5 | 5 | 5 | 22 | below cutoff |
| 245 | [git-mcp-server](https://github.com/cyanheads/git-mcp-server) | devtools | 246 | 1 | 5 | 1 | 5 | 5 | 5 | 22 | below cutoff |
| 246 | [sloppy](https://github.com/Heyosseus/sloppy) | devtools | 244 | 1 | 5 | 1 | 5 | 5 | 5 | 22 | below cutoff |
| 247 | [gograph](https://github.com/ozgurcd/gograph) | devtools | 236 | 1 | 5 | 1 | 5 | 5 | 5 | 22 | below cutoff |
| 248 | [membase](https://github.com/membaseai/membase) | memory | 222 | 1 | 5 | 3 | 4 | 5 | 4 | 22 | below cutoff |
| 249 | [ht-mcp](https://github.com/memextech/ht-mcp) | devtools | 219 | 1 | 5 | 3 | 3 | 5 | 5 | 22 | below cutoff |
| 250 | [rust-mcp-filesystem](https://github.com/rust-mcp-stack/rust-mcp-filesystem) | filesystem | 193 | 0 | 5 | 3 | 5 | 5 | 4 | 22 | below cutoff |
| 251 | [system1-agents](https://github.com/ThinkFlowLab/system1-agents) | browser | 192 | 0 | 5 | 3 | 4 | 5 | 5 | 22 | below cutoff |
| 252 | [opensearch-mcp-server-py](https://github.com/opensearch-project/opensearch-mcp-server-py) | database | 163 | 0 | 5 | 5 | 3 | 5 | 4 | 22 | below cutoff |
| 253 | [jev-browser](https://github.com/Ying-Kai-Liao/jev-browser) | browser | 139 | 0 | 5 | 3 | 4 | 5 | 5 | 22 | below cutoff |
| 254 | [llm-wiki-memory](https://github.com/ctxr-dev/llm-wiki-memory) | memory | 130 | 0 | 5 | 3 | 5 | 5 | 4 | 22 | below cutoff |
| 255 | [apple-mail-fast-mcp](https://github.com/s-morgan-jeffries/apple-mail-fast-mcp) | search | 106 | 0 | 5 | 3 | 5 | 5 | 4 | 22 | below cutoff |
| 256 | [gds-agent](https://github.com/neo4j-contrib/gds-agent) | database | 102 | 0 | 5 | 5 | 3 | 5 | 4 | 22 | below cutoff |
| 257 | [dify/mcp](https://github.com/langgenius/dify) | comms | 163,227 | 5 | 5 | 5 | 1 | 2 | 3 | 21 | app |
| 258 | [Scrapling](https://github.com/D4Vinci/Scrapling) | search | 109,731 | 5 | 5 | 1 | 1 | 5 | 4 | 21 | below cutoff |
| 259 | [fetch](https://github.com/modelcontextprotocol/servers) | search | 92,963 | 5 | 5 | 5 | 2 | 0 | 4 | 21 | shelf |
| 260 | [context-mode](https://github.com/mksglu/context-mode) | database | 42,012 | 4 | 5 | 1 | 5 | 2 | 4 | 21 | below cutoff |
| 261 | [next-ai-draw-io](https://github.com/DayuanJiang/next-ai-draw-io) | other | 37,609 | 4 | 5 | 1 | 5 | 5 | 1 | 21 | other |
| 262 | [editor](https://github.com/pascalorg/editor) | other | 26,268 | 4 | 5 | 3 | 3 | 5 | 1 | 21 | app |
| 263 | [rocketride-server](https://github.com/rocketride-org/rocketride-server) | other | 19,848 | 4 | 5 | 3 | 3 | 5 | 1 | 21 | other |
| 264 | [Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP) | devtools | 16,455 | 4 | 5 | 1 | 1 | 5 | 5 | 21 | below cutoff |
| 265 | [TREK](https://github.com/liketrek/TREK) | other | 16,409 | 4 | 5 | 1 | 5 | 5 | 1 | 21 | app |
| 266 | [OpenMetadata](https://github.com/open-metadata/OpenMetadata) | other | 16,080 | 4 | 5 | 3 | 3 | 5 | 1 | 21 | other |
| 267 | [hexstrike-ai](https://github.com/0x4m4/hexstrike-ai) | search | 14,555 | 4 | 5 | 1 | 2 | 5 | 4 | 21 | below cutoff |
| 268 | [bb-browser](https://github.com/epiral/bb-browser) | browser | 6,265 | 3 | 3 | 1 | 4 | 5 | 5 | 21 | below cutoff |
| 269 | [MROffice](https://github.com/XinaTian/MROffice) | database | 4,477 | 3 | 5 | 1 | 3 | 5 | 4 | 21 | below cutoff |
| 270 | [radar](https://github.com/skyhook-io/radar) | cloud | 4,476 | 3 | 5 | 3 | 2 | 5 | 3 | 21 | below cutoff |
| 271 | [postgres-mcp](https://github.com/crystaldba/postgres-mcp) | database | 3,551 | 3 | 5 | 1 | 3 | 5 | 4 | 21 | below cutoff |
| 272 | [arxiv-mcp-server](https://github.com/blazickjp/arxiv-mcp-server) † | search | 3,346 | 3 | 5 | 1 | 3 | 5 | 4 | 21 | below cutoff |
| 273 | [cocoindex-code](https://github.com/cocoindex-io/cocoindex-code) | search | 3,019 | 2 | 5 | 3 | 2 | 5 | 4 | 21 | below cutoff |
| 274 | [korean-law-mcp](https://github.com/chrisryugj/korean-law-mcp) | other | 3,016 | 2 | 5 | 5 | 3 | 5 | 1 | 21 | other |
| 275 | [markdownify-mcp](https://github.com/zcaceres/markdownify-mcp) | docs | 3,014 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 276 | [x64dbg-mcp-server](https://github.com/duty1g/x64dbg-mcp-server) | memory | 2,997 | 2 | 5 | 1 | 4 | 5 | 4 | 21 | below cutoff |
| 277 | [crosspaste-desktop](https://github.com/CrossPaste/crosspaste-desktop) | cloud | 2,788 | 2 | 5 | 1 | 5 | 5 | 3 | 21 | below cutoff |
| 278 | [agency-orchestrator](https://github.com/jnMetaCode/agency-orchestrator) | cloud | 2,565 | 2 | 5 | 1 | 5 | 5 | 3 | 21 | below cutoff |
| 279 | [llm-wiki-compiler](https://github.com/atomicstrata/llm-wiki-compiler) | docs | 2,332 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 280 | [new-term-radar](https://github.com/zhuyansen/new-term-radar) | docs | 2,291 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 281 | [ios-simulator-mcp](https://github.com/joshuayoes/ios-simulator-mcp) | devtools | 2,247 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 282 | [mcp-memory-service](https://github.com/doobidoo/mcp-memory-service) | memory | 2,216 | 2 | 5 | 1 | 4 | 5 | 4 | 21 | below cutoff |
| 283 | [gitlab-mcp](https://github.com/zereight/gitlab-mcp) | devtools | 2,162 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 284 | [agentset](https://github.com/agentset-ai/agentset) | search | 2,140 | 2 | 5 | 3 | 2 | 5 | 4 | 21 | below cutoff |
| 285 | [azure-devops-mcp](https://github.com/microsoft/azure-devops-mcp) | cloud | 2,117 | 2 | 5 | 5 | 1 | 5 | 3 | 21 | below cutoff |
| 286 | [passenger](https://github.com/Zaneris/passenger) | memory | 2,073 | 2 | 5 | 1 | 4 | 5 | 4 | 21 | below cutoff |
| 287 | [anysearch-mcp-server](https://github.com/anysearch-ai/anysearch-mcp-server) | search | 2,060 | 2 | 5 | 3 | 2 | 5 | 4 | 21 | below cutoff |
| 288 | [blender-plugin](https://github.com/scenario-labs/blender-plugin) | other | 2,023 | 2 | 5 | 3 | 5 | 5 | 1 | 21 | other |
| 289 | [Grandet](https://github.com/hanzohanzhe/Grandet) | other | 1,988 | 2 | 5 | 5 | 3 | 5 | 1 | 21 | other |
| 290 | [docs-mcp-server](https://github.com/arabold/docs-mcp-server) | docs | 1,978 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 291 | [cheatengine-mcp-bridge](https://github.com/miscusi-peek/cheatengine-mcp-bridge) | memory | 1,925 | 2 | 5 | 1 | 4 | 5 | 4 | 21 | below cutoff |
| 292 | [ida-mcp](https://github.com/HexRaysSA/ida-mcp) | other | 1,815 | 2 | 5 | 5 | 3 | 5 | 1 | 21 | other |
| 293 | [azure-skills](https://github.com/microsoft/azure-skills) | cloud | 1,717 | 2 | 5 | 5 | 1 | 5 | 3 | 21 | below cutoff |
| 294 | [terravision](https://github.com/patrickchugh/terravision) | cloud | 1,712 | 2 | 5 | 5 | 1 | 5 | 3 | 21 | below cutoff |
| 295 | [MiniMax-MCP](https://github.com/MiniMax-AI/MiniMax-MCP) | other | 1,619 | 2 | 5 | 5 | 3 | 5 | 1 | 21 | other |
| 296 | [npcpy](https://github.com/NPC-Worldwide/npcpy) | memory | 1,539 | 2 | 5 | 1 | 4 | 5 | 4 | 21 | below cutoff |
| 297 | [nocturne_memory](https://github.com/Dataojitori/nocturne_memory) | memory | 1,452 | 2 | 5 | 1 | 4 | 5 | 4 | 21 | below cutoff |
| 298 | [wenyan-mcp](https://github.com/caol64/wenyan-mcp) | docs | 1,373 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 299 | [reverify](https://github.com/2akouwu/reverify) | devtools | 1,368 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 300 | [powerbi-modeling-mcp](https://github.com/microsoft/powerbi-modeling-mcp) | other | 1,336 | 2 | 5 | 5 | 3 | 5 | 1 | 21 | other |
| 301 | [zotero-mcp](https://github.com/cookjohn/zotero-mcp) | docs | 1,312 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 302 | [cli](https://github.com/TanStack/cli) | other | 1,305 | 2 | 5 | 5 | 3 | 5 | 1 | 21 | other |
| 303 | [Lightswind-UI-Library](https://github.com/codingstella/Lightswind-UI-Library) | devtools | 1,296 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 304 | [mcp](https://github.com/cloudflare/mcp) | cloud | 1,276 | 2 | 5 | 5 | 1 | 5 | 3 | 21 | below cutoff |
| 305 | [Gearboy](https://github.com/drhelius/Gearboy) | devtools | 1,247 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 306 | [mcp-golang](https://github.com/metoro-io/mcp-golang) | docs | 1,234 | 2 | 3 | 3 | 3 | 5 | 5 | 21 | below cutoff |
| 307 | [ms-365-mcp-server](https://github.com/Softeria/ms-365-mcp-server) | docs | 1,226 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 308 | [safe-anything](https://github.com/erkamyaman/safe-anything) | devtools | 1,220 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 309 | [work-iq](https://github.com/microsoft/work-iq) | other | 1,084 | 2 | 5 | 5 | 3 | 5 | 1 | 21 | other |
| 310 | [kraken-cli](https://github.com/krakenfx/kraken-cli) | docs | 1,056 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 311 | [reverse-engineering-assistant](https://github.com/cyberkaida/reverse-engineering-assistant) | devtools | 1,013 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 312 | [mcp-server-excel](https://github.com/sbroenne/mcp-server-excel) | docs | 995 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 313 | [Android-MCP](https://github.com/CursorTouch/Android-MCP) | devtools | 956 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 314 | [NornicDB](https://github.com/orneryd/NornicDB) | memory | 946 | 2 | 5 | 1 | 4 | 5 | 4 | 21 | below cutoff |
| 315 | [another](https://github.com/Zfinix/another) | devtools | 934 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 316 | [ida-mcp-rs](https://github.com/blacktop/ida-mcp-rs) | devtools | 925 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 317 | [openapi-mcp-server](https://github.com/janwilmake/openapi-mcp-server) | devtools | 904 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 318 | [mineru-tianshu](https://github.com/magicyuan876/mineru-tianshu) | docs | 874 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 319 | [mcp](https://github.com/phone-harness/mcp) | devtools | 872 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 320 | [vibetest-use](https://github.com/browser-use/vibetest-use) | browser | 836 | 2 | 5 | 5 | 4 | 0 | 5 | 21 | below cutoff |
| 321 | [GhidrAssistMCP](https://github.com/symgraph/GhidrAssistMCP) | devtools | 826 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 322 | [android-mcp-server](https://github.com/minhalvp/android-mcp-server) | devtools | 821 | 2 | 5 | 1 | 3 | 5 | 5 | 21 | below cutoff |
| 323 | [line-bot-mcp-server](https://github.com/line/line-bot-mcp-server) | comms | 818 | 2 | 5 | 5 | 1 | 5 | 3 | 21 | niche |
| 324 | [Wax](https://github.com/christopherkarani/Wax) | memory | 815 | 2 | 5 | 1 | 4 | 5 | 4 | 21 | below cutoff |
| 325 | [hippo-memory](https://github.com/kitfunso/hippo-memory) | memory | 809 | 2 | 5 | 1 | 4 | 5 | 4 | 21 | below cutoff |
| 326 | [pdfctx](https://github.com/StanislavV01/pdfctx) | search | 728 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 327 | [marmot](https://github.com/marmotdata/marmot) | database | 653 | 1 | 5 | 3 | 3 | 5 | 4 | 21 | below cutoff |
| 328 | [cloud-run-mcp](https://github.com/GoogleCloudPlatform/cloud-run-mcp) | cloud | 643 | 1 | 5 | 5 | 2 | 5 | 3 | 21 | below cutoff |
| 329 | [playwright_mcp](https://github.com/oss-invisible/playwright_mcp) | browser | 605 | 1 | 5 | 1 | 4 | 5 | 5 | 21 | below cutoff |
| 330 | [mcp-ssh-manager](https://github.com/bvisible/mcp-ssh-manager) | filesystem | 578 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 331 | [octocode](https://github.com/Muvon/octocode) | memory | 534 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 332 | [mcp-google-map](https://github.com/cablate/mcp-google-map) | search | 512 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 333 | [muxin](https://github.com/LumaryLabsLLC/muxin) | filesystem | 491 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 334 | [Compartment](https://github.com/MaxFreedomPollard/Compartment) | memory | 470 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 335 | [mcp-local-rag](https://github.com/shinpr/mcp-local-rag) | search | 444 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 336 | [marm-memory](https://github.com/Lyellr88/marm-memory) | memory | 440 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 337 | [Drissionpage-MCP-Server](https://github.com/jumodada/Drissionpage-MCP-Server) | browser | 435 | 1 | 5 | 1 | 4 | 5 | 5 | 21 | below cutoff |
| 338 | [mcp-alchemy](https://github.com/runekaagaard/mcp-alchemy) | database | 422 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 339 | [browser-control-mcp](https://github.com/eyalzh/browser-control-mcp) | browser | 370 | 1 | 5 | 1 | 4 | 5 | 5 | 21 | below cutoff |
| 340 | [smart-drawio-next](https://github.com/yunshenwuchuxun/smart-drawio-next) | search | 365 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 341 | [Ori-Mnemos](https://github.com/aayoawoyemi/Ori-Mnemos) | memory | 342 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 342 | [realtime-bpm-analyzer](https://github.com/dlepaux/realtime-bpm-analyzer) | browser | 340 | 1 | 5 | 1 | 4 | 5 | 5 | 21 | below cutoff |
| 343 | [mcp-git-ingest](https://github.com/adhikasp/mcp-git-ingest) | filesystem | 315 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 344 | [tty-table](https://github.com/tecfu/tty-table) | browser | 311 | 1 | 5 | 1 | 4 | 5 | 5 | 21 | below cutoff |
| 345 | [engrim](https://github.com/timgordontg/engrim) | memory | 307 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 346 | [google-surf-mcp](https://github.com/HarimxChoi/google-surf-mcp) | memory | 305 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 347 | [superlocalmemory](https://github.com/qualixar/superlocalmemory) | memory | 298 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 348 | [apple-health-mcp-server](https://github.com/the-momentum/apple-health-mcp-server) | database | 294 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 349 | [mcp-server-synology](https://github.com/atom2ueki/mcp-server-synology) | filesystem | 277 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 350 | [fury-antidetect-browser](https://github.com/furyteamtop/fury-antidetect-browser) | browser | 273 | 1 | 5 | 1 | 4 | 5 | 5 | 21 | below cutoff |
| 351 | [codebase-memory-mcp-pro](https://github.com/win4r/codebase-memory-mcp-pro) | memory | 262 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 352 | [safari-mcp](https://github.com/achiya-automation/safari-mcp) | browser | 258 | 1 | 5 | 1 | 4 | 5 | 5 | 21 | below cutoff |
| 353 | [PerformanceStudio](https://github.com/erikdarlingdata/PerformanceStudio) | database | 256 | 1 | 5 | 3 | 3 | 5 | 4 | 21 | below cutoff |
| 354 | [ArcRift](https://github.com/Eshaan-Nair/ArcRift) | memory | 252 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 355 | [winremote-mcp](https://github.com/dddabtc/winremote-mcp) | filesystem | 239 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 356 | [openchrome](https://github.com/shaun0927/openchrome) | browser | 238 | 1 | 5 | 1 | 4 | 5 | 5 | 21 | below cutoff |
| 357 | [mcp-memory](https://github.com/fellowgeek/mcp-memory) | memory | 225 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 358 | [sqlkit](https://github.com/geek-fun/sqlkit) | database | 220 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 359 | [ClawMem](https://github.com/yoloshii/ClawMem) | memory | 215 | 1 | 5 | 1 | 5 | 5 | 4 | 21 | below cutoff |
| 360 | [FSB](https://github.com/fullselfbrowsing/FSB) | browser | 211 | 1 | 5 | 1 | 4 | 5 | 5 | 21 | below cutoff |
| 361 | [samyama-graph](https://github.com/samyama-ai/samyama-graph) | database | 203 | 1 | 5 | 3 | 3 | 5 | 4 | 21 | below cutoff |
| 362 | [aiworkdeck](https://github.com/AI-WorkDeck/aiworkdeck) | docs | 199 | 0 | 5 | 1 | 5 | 5 | 5 | 21 | below cutoff |
| 363 | [codebadger](https://github.com/qcri/codebadger) | devtools | 195 | 0 | 5 | 1 | 5 | 5 | 5 | 21 | below cutoff |
| 364 | [freemux](https://github.com/adam0307a/freemux) | devtools | 190 | 0 | 5 | 1 | 5 | 5 | 5 | 21 | below cutoff |
| 365 | [octop-memory](https://github.com/TencentCloud/octop-memory) | memory | 182 | 0 | 5 | 3 | 4 | 5 | 4 | 21 | below cutoff |
| 366 | [ontology-atlas](https://github.com/wlsdks/ontology-atlas) | docs | 182 | 0 | 5 | 1 | 5 | 5 | 5 | 21 | below cutoff |
| 367 | [ai-distiller](https://github.com/janreges/ai-distiller) | devtools | 178 | 0 | 5 | 1 | 5 | 5 | 5 | 21 | below cutoff |
| 368 | [anchormind](https://github.com/JinHo-von-Choi/anchormind) | memory | 177 | 0 | 5 | 3 | 4 | 5 | 4 | 21 | below cutoff |
| 369 | [CloudSlash-Core](https://github.com/wearedevilabs/CloudSlash-Core) | cloud | 173 | 0 | 5 | 3 | 5 | 5 | 3 | 21 | below cutoff |
| 370 | [forge-orchestrator](https://github.com/nxtg-ai/forge-orchestrator) | filesystem | 168 | 0 | 5 | 3 | 4 | 5 | 4 | 21 | below cutoff |
| 371 | [Axon.MCP.Server](https://github.com/ali-kamali/Axon.MCP.Server) | docs | 167 | 0 | 5 | 1 | 5 | 5 | 5 | 21 | below cutoff |
| 372 | [ppt-mcp](https://github.com/ykuwai/ppt-mcp) | docs | 154 | 0 | 5 | 3 | 3 | 5 | 5 | 21 | below cutoff |
| 373 | [spring-ai-playground](https://github.com/spring-ai-community/spring-ai-playground) | cloud | 149 | 0 | 5 | 3 | 5 | 5 | 3 | 21 | below cutoff |
| 374 | [doc-ops-mcp](https://github.com/Tele-AI/doc-ops-mcp) | docs | 141 | 0 | 5 | 3 | 3 | 5 | 5 | 21 | below cutoff |
| 375 | [ReelFlow](https://github.com/pddamq/ReelFlow) | other | 132 | 0 | 5 | 5 | 5 | 5 | 1 | 21 | other |
| 376 | [houtini-lm](https://github.com/houtini-ai/houtini-lm) | cloud | 127 | 0 | 5 | 3 | 5 | 5 | 3 | 21 | below cutoff |
| 377 | [agent-security-scanner-mcp](https://github.com/sinewaveai/agent-security-scanner-mcp) | devtools | 126 | 0 | 5 | 3 | 3 | 5 | 5 | 21 | below cutoff |
| 378 | [auth0-mcp-server](https://github.com/auth0/auth0-mcp-server) | other | 126 | 0 | 5 | 5 | 5 | 5 | 1 | 21 | other |
| 379 | [FrontAgent](https://github.com/ceilf6/FrontAgent) | browser | 125 | 0 | 5 | 1 | 5 | 5 | 5 | 21 | below cutoff |
| 380 | [hyperiux-components](https://github.com/Hyperiux-Immersion-Labs/hyperiux-components) | devtools | 122 | 0 | 5 | 3 | 3 | 5 | 5 | 21 | below cutoff |
| 381 | [gitwarren-app](https://github.com/klarluft/gitwarren-app) | browser | 121 | 0 | 5 | 1 | 5 | 5 | 5 | 21 | below cutoff |
| 382 | [ogham-mcp](https://github.com/ogham-mcp/ogham-mcp) | memory | 120 | 0 | 5 | 3 | 4 | 5 | 4 | 21 | below cutoff |
| 383 | [fungible](https://github.com/tomfunk/fungible) | devtools | 115 | 0 | 5 | 1 | 5 | 5 | 5 | 21 | below cutoff |
| 384 | [ai-trading-agent](https://github.com/DaviddTech/ai-trading-agent) | filesystem | 112 | 0 | 5 | 3 | 4 | 5 | 4 | 21 | below cutoff |
| 385 | [deep-code-reasoning-mcp](https://github.com/dx-corp/deep-code-reasoning-mcp) | devtools | 110 | 0 | 5 | 3 | 3 | 5 | 5 | 21 | below cutoff |
| 386 | [lab-control-mcp](https://github.com/ArtJack/lab-control-mcp) | devtools | 110 | 0 | 5 | 1 | 5 | 5 | 5 | 21 | below cutoff |
| 387 | [tiger](https://github.com/jtaoufik/tiger) | devtools | 109 | 0 | 5 | 1 | 5 | 5 | 5 | 21 | below cutoff |
| 388 | [mac-mcp](https://github.com/bulutarkan/mac-mcp) | browser | 106 | 0 | 5 | 1 | 5 | 5 | 5 | 21 | below cutoff |
| 389 | [agent-orchestration-standard](https://github.com/tomtomsatnav/agent-orchestration-standard) | devtools | 105 | 0 | 5 | 1 | 5 | 5 | 5 | 21 | below cutoff |
| 390 | [aimdb](https://github.com/aimdb-dev/aimdb) | memory | 105 | 0 | 5 | 3 | 4 | 5 | 4 | 21 | below cutoff |
| 391 | [mcp-gopls](https://github.com/hloiseau/mcp-gopls) | devtools | 104 | 0 | 5 | 1 | 5 | 5 | 5 | 21 | below cutoff |
| 392 | [TMX](https://github.com/clawuv/TMX) | devtools | 103 | 0 | 5 | 1 | 5 | 5 | 5 | 21 | below cutoff |
| 393 | [worldmonitor/mcp](https://github.com/koala73/worldmonitor) | other | 95,349 | 5 | 5 | 1 | 3 | 5 | 1 | 20 | other |
| 394 | [ruflo/mcp](https://github.com/ruvnet/ruflo) | other | 84,558 | 5 | 5 | 1 | 3 | 5 | 1 | 20 | app |
| 395 | [Douyin_TikTok_Download_API](https://github.com/Evil0ctal/Douyin_TikTok_Download_API) | database | 21,955 | 4 | 5 | 1 | 1 | 5 | 4 | 20 | below cutoff |
| 396 | [nightingale](https://github.com/ccfos/nightingale) | database | 13,587 | 4 | 5 | 1 | 1 | 5 | 4 | 20 | below cutoff |
| 397 | [dashboard-icons](https://github.com/homarr-labs/dashboard-icons) | other | 9,268 | 3 | 5 | 3 | 3 | 5 | 1 | 20 | other |
| 398 | [bla](https://github.com/qybaihe/bla) | other | 8,954 | 3 | 5 | 1 | 5 | 5 | 1 | 20 | app |
| 399 | [ha-mcp](https://github.com/homeassistant-ai/ha-mcp) | other | 8,471 | 3 | 5 | 3 | 3 | 5 | 1 | 20 | other |
| 400 | [fast-anything](https://github.com/EL4CTEO/fast-anything) | other | 7,704 | 3 | 5 | 1 | 5 | 5 | 1 | 20 | niche |
| 401 | [cursor-talk-to-figma-mcp](https://github.com/grab/cursor-talk-to-figma-mcp) | devtools | 7,170 | 3 | 5 | 1 | 1 | 5 | 5 | 20 | below cutoff |
| 402 | [FluxDown](https://github.com/zerx-lab/FluxDown) | other | 6,664 | 3 | 5 | 3 | 3 | 5 | 1 | 20 | other |
| 403 | [zotero-mcp](https://github.com/54yyyu/zotero-mcp) | search | 6,469 | 3 | 5 | 1 | 2 | 5 | 4 | 20 | below cutoff |
| 404 | [Jantt](https://github.com/AhmadHassan-BTed/Jantt) | other | 6,229 | 3 | 5 | 1 | 5 | 5 | 1 | 20 | app |
| 405 | [mcp-atlassian](https://github.com/sooperset/mcp-atlassian) | docs | 6,225 | 3 | 5 | 1 | 1 | 5 | 5 | 20 | below cutoff |
| 406 | [agy-fast](https://github.com/INK-Q/agy-fast) | devtools | 5,860 | 3 | 5 | 1 | 1 | 5 | 5 | 20 | below cutoff |
| 407 | [mcp-playwright](https://github.com/executeautomation/mcp-playwright) | browser | 5,685 | 3 | 1 | 1 | 5 | 5 | 5 | 20 | below cutoff |
| 408 | [Peekaboo](https://github.com/openclaw/Peekaboo) | other | 5,635 | 3 | 5 | 1 | 5 | 5 | 1 | 20 | other |
| 409 | [design-extract](https://github.com/Manavarya09/design-extract) | browser | 5,346 | 3 | 5 | 1 | 1 | 5 | 5 | 20 | below cutoff |
| 410 | [dagu](https://github.com/dagucloud/dagu) | comms | 4,847 | 3 | 5 | 3 | 1 | 5 | 3 | 20 | app |
| 411 | [deep-research](https://github.com/u14app/deep-research) | search | 4,696 | 3 | 5 | 1 | 2 | 5 | 4 | 20 | below cutoff |
| 412 | [pipeshub-ai](https://github.com/pipeshub-ai/pipeshub-ai) | comms | 4,213 | 3 | 5 | 3 | 1 | 5 | 3 | 20 | app |
| 413 | [mcp-feedback-enhanced](https://github.com/Minidoracat/mcp-feedback-enhanced) | other | 3,745 | 3 | 5 | 1 | 5 | 5 | 1 | 20 | other |
| 414 | [boost](https://github.com/laravel/boost) | other | 3,705 | 3 | 5 | 1 | 5 | 5 | 1 | 20 | other |
| 415 | [figma-console-mcp](https://github.com/southleft/figma-console-mcp) | devtools | 3,622 | 3 | 5 | 1 | 1 | 5 | 5 | 20 | below cutoff |
| 416 | [FlyEnv](https://github.com/xpf0000/FlyEnv) | other | 3,421 | 3 | 5 | 1 | 5 | 5 | 1 | 20 | app |
| 417 | [paper-search-mcp](https://github.com/openags/paper-search-mcp) | search | 3,334 | 3 | 5 | 1 | 2 | 5 | 4 | 20 | below cutoff |
| 418 | [open-ontologies](https://github.com/fabio-rovai/open-ontologies) | other | 3,251 | 3 | 5 | 3 | 3 | 5 | 1 | 20 | other |
| 419 | [carbon](https://github.com/crbnos/carbon) | database | 2,904 | 2 | 5 | 1 | 3 | 5 | 4 | 20 | below cutoff |
| 420 | [mcp-server-mysql](https://github.com/benborla/mcp-server-mysql) | database | 2,246 | 2 | 5 | 1 | 3 | 5 | 4 | 20 | below cutoff |
| 421 | [mcp](https://github.com/MicrosoftDocs/mcp) | docs | 2,051 | 2 | 5 | 5 | 3 | 0 | 5 | 20 | below cutoff |
| 422 | [monitor](https://github.com/BetterDB-inc/monitor) | database | 2,008 | 2 | 5 | 3 | 1 | 5 | 4 | 20 | below cutoff |
| 423 | [matlab-mcp-server](https://github.com/matlab/matlab-mcp-server) | devtools | 1,979 | 2 | 5 | 5 | 3 | 0 | 5 | 20 | below cutoff |
| 424 | [pg-aiguide](https://github.com/timescale/pg-aiguide) | database | 1,897 | 2 | 5 | 1 | 3 | 5 | 4 | 20 | below cutoff |
| 425 | [mysql_mcp_server](https://github.com/designcomputer/mysql_mcp_server) | database | 1,431 | 2 | 5 | 1 | 3 | 5 | 4 | 20 | below cutoff |
| 426 | [PrismerCloud](https://github.com/Prismer-AI/PrismerCloud) | cloud | 1,349 | 2 | 5 | 3 | 2 | 5 | 3 | 20 | below cutoff |
| 427 | [ApeRAG](https://github.com/apecloud/ApeRAG) | cloud | 1,329 | 2 | 5 | 3 | 2 | 5 | 3 | 20 | below cutoff |
| 428 | [CloudBase-AI-Toolkit](https://github.com/TencentCloudBase/CloudBase-AI-Toolkit) | database | 1,179 | 2 | 5 | 1 | 3 | 5 | 4 | 20 | below cutoff |
| 429 | [anymd](https://github.com/SylphxAI/anymd) | search | 1,100 | 2 | 5 | 3 | 1 | 5 | 4 | 20 | below cutoff |
| 430 | [digital-oracle](https://github.com/komako-workshop/digital-oracle) | database | 1,036 | 2 | 5 | 1 | 3 | 5 | 4 | 20 | below cutoff |
| 431 | [mcp-knowledge-graph](https://github.com/shaneholloman/mcp-knowledge-graph) | memory | 887 | 2 | 3 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 432 | [metaharness](https://github.com/ruvnet/metaharness) | memory | 784 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 433 | [elementor-mcp](https://github.com/msrbuilds/elementor-mcp) | docs | 781 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 434 | [autocad-mcp](https://github.com/puran-water/autocad-mcp) | filesystem | 771 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 435 | [Aletheore](https://github.com/Aletheore/Aletheore) | devtools | 760 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 436 | [memora](https://github.com/agentic-box/memora) | memory | 756 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 437 | [obsidian-mcp](https://github.com/StevenStavrakis/obsidian-mcp) | docs | 756 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 438 | [unprompted](https://github.com/mocasus/unprompted) | devtools | 734 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 439 | [apktool-mcp-server](https://github.com/zinja-coder/apktool-mcp-server) | devtools | 724 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 440 | [ios-mcp](https://github.com/witchan/ios-mcp) | devtools | 723 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 441 | [Interceptor](https://github.com/Hacker-Valley-Media/Interceptor) | browser | 704 | 1 | 5 | 3 | 4 | 2 | 5 | 20 | below cutoff |
| 442 | [kalshi-ai-trading-bot](https://github.com/ryanfrigo/kalshi-ai-trading-bot) | docs | 682 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 443 | [cclsp](https://github.com/ktnyt/cclsp) | devtools | 679 | 1 | 3 | 1 | 5 | 5 | 5 | 20 | below cutoff |
| 444 | [home-assistant-vibecode-agent](https://github.com/Coolver/home-assistant-vibecode-agent) | devtools | 668 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 445 | [vestige](https://github.com/samvallad33/vestige) | memory | 666 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 446 | [open-second-brain](https://github.com/itechmeat/open-second-brain) | memory | 656 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 447 | [openapi-mcp-generator](https://github.com/harsha-iiiv/openapi-mcp-generator) | devtools | 653 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 448 | [mda](https://github.com/sno-ai/mda) | docs | 618 | 1 | 3 | 3 | 3 | 5 | 5 | 20 | below cutoff |
| 449 | [resend-mcp](https://github.com/resend/resend-mcp) | other | 592 | 1 | 5 | 5 | 3 | 5 | 1 | 20 | other |
| 450 | [x64dbg-mcp](https://github.com/SetsunaYukiOvO/x64dbg-mcp) | devtools | 564 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 451 | [mcp-security](https://github.com/google/mcp-security) | other | 556 | 1 | 5 | 5 | 3 | 5 | 1 | 20 | other |
| 452 | [MisakaNet](https://github.com/Ikalus1988/MisakaNet) | memory | 547 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 453 | [buddy-android](https://github.com/ghorbelhamdi/buddy-android) | devtools | 545 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 454 | [revyl-cli](https://github.com/RevylAI/revyl-cli) | browser | 526 | 1 | 5 | 3 | 1 | 5 | 5 | 20 | below cutoff |
| 455 | [AdStrike](https://github.com/capture0x/AdStrike) | filesystem | 521 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 456 | [iam-policy-autopilot](https://github.com/awslabs/iam-policy-autopilot) | cloud | 510 | 1 | 5 | 5 | 1 | 5 | 3 | 20 | below cutoff |
| 457 | [droidpod](https://github.com/HyunSeob/droidpod) | devtools | 507 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 458 | [polymarket-paper-trader](https://github.com/agent-next/polymarket-paper-trader) | docs | 507 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 459 | [telemem](https://github.com/TeleAI-UAGI/telemem) | memory | 498 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 460 | [phonedriver](https://github.com/hridaya423/phonedriver) | devtools | 493 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 461 | [deoptfuscator](https://github.com/Gyoonus/deoptfuscator) | devtools | 484 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 462 | [wenlan](https://github.com/wenlan-app/wenlan) | docs | 482 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 463 | [obsidian-mcp-plugin](https://github.com/aaronsb/obsidian-mcp-plugin) | docs | 471 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 464 | [mcp-fiscal-brasil](https://github.com/DeHor-Labs/mcp-fiscal-brasil) | other | 469 | 1 | 5 | 3 | 5 | 5 | 1 | 20 | other |
| 465 | [Wireshark-MCP](https://github.com/bx33661/Wireshark-MCP) | filesystem | 446 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 466 | [unifi-mcp-server](https://github.com/enuno/unifi-mcp-server) | other | 437 | 1 | 5 | 5 | 3 | 5 | 1 | 20 | other |
| 467 | [robloxstudio-mcp](https://github.com/Chrrxs/robloxstudio-mcp) | devtools | 436 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 468 | [mcp-server](https://github.com/sv-number/mcp-server) | comms | 427 | 1 | 5 | 1 | 5 | 5 | 3 | 20 | niche |
| 469 | [flutter-skill](https://github.com/ai-dashboad/flutter-skill) | devtools | 418 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 470 | [pageindex-mcp](https://github.com/VectifyAI/pageindex-mcp) | search | 417 | 1 | 5 | 3 | 2 | 5 | 4 | 20 | below cutoff |
| 471 | [claude-skills-mcp](https://github.com/K-Dense-AI/claude-skills-mcp) | search | 410 | 1 | 5 | 3 | 2 | 5 | 4 | 20 | below cutoff |
| 472 | [comfy-mcp](https://github.com/Comfy-Org/comfy-mcp) | other | 409 | 1 | 5 | 3 | 5 | 5 | 1 | 20 | other |
| 473 | [Gearsystem](https://github.com/drhelius/Gearsystem) | devtools | 406 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 474 | [cross-code-organizer](https://github.com/mcpware/cross-code-organizer) | memory | 398 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 475 | [tableau-mcp](https://github.com/tableau/tableau-mcp) | other | 392 | 1 | 5 | 5 | 3 | 5 | 1 | 20 | other |
| 476 | [plane-mcp-server](https://github.com/makeplane/plane-mcp-server) | other | 383 | 1 | 5 | 5 | 3 | 5 | 1 | 20 | other |
| 477 | [AgentRecall-X](https://github.com/Goldentrii/AgentRecall-X) | memory | 380 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 478 | [mcp-server](https://github.com/mapbox/mcp-server) | other | 378 | 1 | 5 | 5 | 3 | 5 | 1 | 20 | other |
| 479 | [maiyulao-cad](https://github.com/daugf2527/maiyulao-cad) | docs | 374 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 480 | [gemini-pc-agent](https://github.com/AmajinXLab/gemini-pc-agent) | other | 373 | 1 | 5 | 3 | 5 | 5 | 1 | 20 | other |
| 481 | [mcpsnoop](https://github.com/kerlenton/mcpsnoop) | devtools | 372 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 482 | [tfmcp](https://github.com/nwiizo/tfmcp) | cloud | 372 | 1 | 5 | 1 | 5 | 5 | 3 | 20 | below cutoff |
| 483 | [MemoryMesh](https://github.com/CheMiguel23/MemoryMesh) | memory | 358 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 484 | [lemmalog](https://github.com/JordyZomer/lemmalog) | memory | 357 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 485 | [squirrelscan](https://github.com/squirrelscan/squirrelscan) | devtools | 350 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 486 | [moling](https://github.com/gojue/moling) | browser | 342 | 1 | 3 | 1 | 5 | 5 | 5 | 20 | below cutoff |
| 487 | [hf-mcp-server](https://github.com/huggingface/hf-mcp-server) | other | 332 | 1 | 5 | 5 | 3 | 5 | 1 | 20 | other |
| 488 | [mcp_agent_mail_rust](https://github.com/Dicklesworthstone/mcp_agent_mail_rust) † | comms | 326 | 1 | 5 | 1 | 5 | 5 | 3 | 20 | **[shortlist](#s-mcp-agent-mail-rust)** |
| 489 | [pagesift](https://github.com/YOLOW92/pagesift) | cloud | 326 | 1 | 5 | 1 | 5 | 5 | 3 | 20 | below cutoff |
| 490 | [kinocut](https://github.com/KyaniteLabs/kinocut) | other | 315 | 1 | 5 | 3 | 5 | 5 | 1 | 20 | other |
| 491 | [word-mcp-live](https://github.com/ykarapazar/word-mcp-live) | docs | 313 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 492 | [Kiln](https://github.com/codeofaxel/Kiln) | devtools | 310 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 493 | [mcp-openapi-server](https://github.com/ivo-toby/mcp-openapi-server) | devtools | 302 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 494 | [mnemos-mcp](https://github.com/Riley-Coyote/mnemos-mcp) | memory | 298 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 495 | [remarkable-mcp](https://github.com/SamMorrowDrums/remarkable-mcp) | filesystem | 279 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 496 | [illustrator-mcp-server](https://github.com/ie3jp/illustrator-mcp-server) | other | 277 | 1 | 5 | 5 | 3 | 5 | 1 | 20 | other |
| 497 | [smart-tree](https://github.com/8b-is/smart-tree) | memory | 277 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 498 | [Geargrafx](https://github.com/drhelius/Geargrafx) | devtools | 269 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 499 | [asobeast](https://github.com/AsoBeast/asobeast) | docs | 264 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 500 | [zabbix-mcp-server](https://github.com/initMAX/zabbix-mcp-server) | docs | 264 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 501 | [paper-preflight](https://github.com/Fanglei-Liu/paper-preflight) | docs | 261 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 502 | [phone-mcp](https://github.com/hao-cyber/phone-mcp) | devtools | 255 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 503 | [gofunc](https://github.com/atharvamhaske/gofunc) | devtools | 251 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 504 | [neural-memory](https://github.com/nhadaututtheky/neural-memory) | memory | 247 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 505 | [OnCo](https://github.com/judegomila/OnCo) | memory | 246 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 506 | [mcp-n8n-workflow-builder](https://github.com/salacoste/mcp-n8n-workflow-builder) | docs | 242 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 507 | [portainer-mcp](https://github.com/portainer/portainer-mcp) | other | 242 | 1 | 5 | 5 | 3 | 5 | 1 | 20 | other |
| 508 | [protoc-gen-go-mcp](https://github.com/redpanda-data/protoc-gen-go-mcp) | other | 237 | 1 | 5 | 5 | 3 | 5 | 1 | 20 | other |
| 509 | [godwit](https://github.com/godwit-email/godwit) | comms | 235 | 1 | 5 | 1 | 5 | 5 | 3 | 20 | app |
| 510 | [pdf-metadata-editor](https://github.com/zaro/pdf-metadata-editor) | docs | 234 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 511 | [mcp-aftereffects](https://github.com/kumoproductions/mcp-aftereffects) | filesystem | 233 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 512 | [omega-memory](https://github.com/omega-memory/omega-memory) | memory | 233 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 513 | [PyMemoryEditor](https://github.com/JeanExtreme002/PyMemoryEditor) | memory | 233 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 514 | [razorpay-mcp-server](https://github.com/razorpay/razorpay-mcp-server) | other | 233 | 1 | 5 | 5 | 3 | 5 | 1 | 20 | other |
| 515 | [embedded-debugger-mcp](https://github.com/Adancurusul/embedded-debugger-mcp) | devtools | 231 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 516 | [OpenSCAD-MCP-Server](https://github.com/jhacksman/OpenSCAD-MCP-Server) | filesystem | 227 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 517 | [growth-engineer](https://github.com/GetBrew/growth-engineer) | docs | 224 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 518 | [memorizer](https://github.com/petabridge/memorizer) | memory | 224 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 519 | [filex](https://github.com/BRF-Tech/filex) | browser | 222 | 1 | 5 | 3 | 1 | 5 | 5 | 20 | below cutoff |
| 520 | [device-hub-pro](https://github.com/gitemre/device-hub-pro) | devtools | 218 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 521 | [SeniorMode](https://github.com/EnesKeremAYDIN/SeniorMode) | devtools | 218 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 522 | [mcp-apache-spark-history-server](https://github.com/kubeflow/mcp-apache-spark-history-server) | devtools | 213 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 523 | [mengram](https://github.com/alibaizhanov/mengram) | memory | 210 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 524 | [microcharts](https://github.com/ganapativs/microcharts) | docs | 209 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 525 | [render-mcp-server](https://github.com/render-oss/render-mcp-server) | other | 209 | 1 | 5 | 5 | 3 | 5 | 1 | 20 | other |
| 526 | [sap-data-mcp](https://github.com/w1ccc/sap-data-mcp) | cloud | 208 | 1 | 5 | 1 | 5 | 5 | 3 | 20 | below cutoff |
| 527 | [mcp-dotnet-samples](https://github.com/microsoft/mcp-dotnet-samples) | other | 207 | 1 | 5 | 5 | 3 | 5 | 1 | 20 | other |
| 528 | [agent-toolkit](https://github.com/sanity-io/agent-toolkit) | other | 205 | 1 | 5 | 5 | 3 | 5 | 1 | 20 | other |
| 529 | [ontopoc](https://github.com/Longado/ontopoc) | memory | 205 | 1 | 5 | 1 | 4 | 5 | 4 | 20 | below cutoff |
| 530 | [ghidra-headless-mcp](https://github.com/mrphrazer/ghidra-headless-mcp) | devtools | 203 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 531 | [jadx-headless-mcp](https://github.com/1013503897/jadx-headless-mcp) | devtools | 203 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 532 | [leantoken](https://github.com/morluto/leantoken) | devtools | 203 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 533 | [domscribe](https://github.com/patchorbit/domscribe) | devtools | 200 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 534 | [mcp-shell-server](https://github.com/tumf/mcp-shell-server) | devtools | 200 | 1 | 5 | 1 | 3 | 5 | 5 | 20 | below cutoff |
| 535 | [waldzell-mcp/server-clear-thought](https://github.com/waldzellai/waldzell-mcp) | other | 200 | 1 | 5 | 3 | 5 | 5 | 1 | 20 | other |
| 536 | [waldzell-mcp/server-google-styleguide](https://github.com/waldzellai/waldzell-mcp) | other | 200 | 1 | 5 | 3 | 5 | 5 | 1 | 20 | other |
| 537 | [waldzell-mcp/server-stochasticthinking](https://github.com/waldzellai/waldzell-mcp) | other | 200 | 1 | 5 | 3 | 5 | 5 | 1 | 20 | other |
| 538 | [waldzell-mcp/server-typestyle](https://github.com/waldzellai/waldzell-mcp) | other | 200 | 1 | 5 | 3 | 5 | 5 | 1 | 20 | other |
| 539 | [waldzell-mcp/server-yelp-fusionai](https://github.com/waldzellai/waldzell-mcp) | other | 200 | 1 | 5 | 3 | 5 | 5 | 1 | 20 | other |
| 540 | [mcp-shodan](https://github.com/w0h1v/mcp-shodan) | search | 198 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 541 | [cloakbrowser-mcp](https://github.com/swimmwatch/cloakbrowser-mcp) | browser | 192 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 542 | [dash-mcp-server](https://github.com/Kapeli/dash-mcp-server) | browser | 192 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 543 | [knowledge-base-server](https://github.com/willynikes2/knowledge-base-server) | memory | 191 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 544 | [code-index-mcp](https://github.com/Regsorm/code-index-mcp) | database | 187 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 545 | [notion-mcp-server](https://github.com/awkoy/notion-mcp-server) | database | 185 | 0 | 5 | 5 | 1 | 5 | 4 | 20 | below cutoff |
| 546 | [bgts-context-engine](https://github.com/bgts-ai-org/bgts-context-engine) | database | 181 | 0 | 5 | 3 | 3 | 5 | 4 | 20 | below cutoff |
| 547 | [garmin-givemydata](https://github.com/nrvim/garmin-givemydata) | database | 179 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 548 | [search1api-mcp](https://github.com/superagents-lab/search1api-mcp) | search | 177 | 0 | 5 | 5 | 1 | 5 | 4 | 20 | below cutoff |
| 549 | [hub-mcp](https://github.com/docker/hub-mcp) | cloud | 173 | 0 | 5 | 5 | 2 | 5 | 3 | 20 | below cutoff |
| 550 | [Log-Analyzer-with-MCP](https://github.com/awslabs/Log-Analyzer-with-MCP) | search | 173 | 0 | 5 | 5 | 1 | 5 | 4 | 20 | below cutoff |
| 551 | [openzim-mcp](https://github.com/cameronrye/openzim-mcp) | search | 169 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 552 | [ZizkaDB](https://github.com/ZIZKA-AI-SL/ZizkaDB) | database | 169 | 0 | 5 | 3 | 3 | 5 | 4 | 20 | below cutoff |
| 553 | [mnemosyne](https://github.com/28naem-del/mnemosyne) | memory | 166 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 554 | [browser-pilot](https://github.com/kasonye/browser-pilot) | browser | 165 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 555 | [vera](https://github.com/VeraTools/vera) | search | 165 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 556 | [turbo-browser-mcp](https://github.com/Tthanh2k6/turbo-browser-mcp) | browser | 163 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 557 | [flecha-browser](https://github.com/lucianodiisouza/flecha-browser) | browser | 162 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 558 | [mnemo-cortex](https://github.com/GuyMannDude/mnemo-cortex) | memory | 162 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 559 | [piia-engram](https://github.com/Patdolitse/piia-engram) | memory | 160 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 560 | [cesium-mcp](https://github.com/gaopengbin/cesium-mcp) | browser | 156 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 561 | [prism-coder](https://github.com/dcostenco/prism-coder) | memory | 156 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 562 | [byob](https://github.com/wxtsky/byob) | browser | 150 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 563 | [postgresai](https://github.com/postgres-ai/postgresai) | database | 150 | 0 | 5 | 3 | 3 | 5 | 4 | 20 | below cutoff |
| 564 | [x64dbg_mcp](https://github.com/bromoket/x64dbg_mcp) | memory | 145 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 565 | [goldenmatch](https://github.com/benseverndev-oss/goldenmatch) | database | 142 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 566 | [dkg](https://github.com/OriginTrail/dkg) | memory | 141 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 567 | [octoweb](https://github.com/Muvon/octoweb) | browser | 139 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 568 | [vessel-browser](https://github.com/unmodeled-tyler/vessel-browser) | browser | 139 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 569 | [noapi-google-search-mcp](https://github.com/engram-ae/noapi-google-search-mcp) | browser | 138 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 570 | [RustScrapling](https://github.com/iiinno/RustScrapling) | browser | 134 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 571 | [reolink-cli](https://github.com/reolink/reolink-cli) | cloud | 131 | 0 | 5 | 5 | 2 | 5 | 3 | 20 | below cutoff |
| 572 | [camofox-mcp](https://github.com/redf0x1/camofox-mcp) | browser | 130 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 573 | [Docxodus](https://github.com/JSv4/Docxodus) | browser | 129 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 574 | [agent-memory-engine](https://github.com/uudam42/agent-memory-engine) | memory | 128 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 575 | [basemind](https://github.com/Goldziher/basemind) | memory | 127 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 576 | [GoSQLX](https://github.com/ajitpratap0/GoSQLX) | database | 127 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 577 | [intentional-arrangement-skos](https://github.com/jesstalisman-ia/intentional-arrangement-skos) | browser | 126 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 578 | [agent-brain](https://github.com/SpillwaveSolutions/agent-brain) | memory | 123 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 579 | [co-reading-mcp](https://github.com/idleprocesscc/co-reading-mcp) | search | 123 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 580 | [mulder](https://github.com/calebevans/mulder) | memory | 119 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 581 | [orm-lens](https://github.com/FROWNINGdev/orm-lens) | database | 117 | 0 | 5 | 3 | 3 | 5 | 4 | 20 | below cutoff |
| 582 | [secondhand-mcp](https://github.com/jlsookiki/secondhand-mcp) | search | 116 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 583 | [blueprint-mcp](https://github.com/railsblueprint/blueprint-mcp) | browser | 111 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 584 | [deskmate](https://github.com/zhaohb/deskmate) | database | 109 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 585 | [proton-mail-bridge-client](https://github.com/googlarz/proton-mail-bridge-client) | search | 109 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 586 | [ApocData-skill](https://github.com/ApocData/ApocData-skill) | database | 105 | 0 | 5 | 3 | 3 | 5 | 4 | 20 | below cutoff |
| 587 | [earth-agent-chrome-ext](https://github.com/wybert/earth-agent-chrome-ext) | browser | 105 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 588 | [electron-mcp-server](https://github.com/amafjarkasi/electron-mcp-server) | browser | 105 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 589 | [tw-ebook-mcp](https://github.com/lunkerchen/tw-ebook-mcp) | search | 105 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 590 | [docker-stealthy-auto-browse](https://github.com/psyb0t/docker-stealthy-auto-browse) | browser | 104 | 0 | 5 | 1 | 4 | 5 | 5 | 20 | below cutoff |
| 591 | [postgrebase](https://github.com/zhenruyan/postgrebase) | memory | 101 | 0 | 5 | 1 | 5 | 5 | 4 | 20 | below cutoff |
| 592 | [everything](https://github.com/modelcontextprotocol/servers) | other | 92,963 | 5 | 5 | 5 | 3 | 0 | 1 | 19 | niche |
| 593 | [sequentialthinking](https://github.com/modelcontextprotocol/servers) | other | 92,963 | 5 | 5 | 5 | 3 | 0 | 1 | 19 | shelf |
| 594 | [time](https://github.com/modelcontextprotocol/servers) | other | 92,963 | 5 | 5 | 5 | 3 | 0 | 1 | 19 | shelf |
| 595 | [sculta](https://github.com/wrong-nebula/sculta) | other | 30,899 | 4 | 5 | 1 | 3 | 5 | 1 | 19 | other |
| 596 | [n8n-mcp](https://github.com/czlonkowski/n8n-mcp) | other | 23,411 | 4 | 5 | 1 | 3 | 5 | 1 | 19 | other |
| 597 | [nuclear](https://github.com/nukeop/nuclear) | other | 19,183 | 4 | 5 | 1 | 3 | 5 | 1 | 19 | other |
| 598 | [xiaohongshu-mcp](https://github.com/xpzouying/xiaohongshu-mcp) | other | 17,768 | 4 | 5 | 1 | 3 | 5 | 1 | 19 | other |
| 599 | [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | cloud | 17,397 | 4 | 5 | 1 | 1 | 5 | 3 | 19 | below cutoff |
| 600 | [Windows-MCP](https://github.com/CursorTouch/Windows-MCP) | other | 13,023 | 4 | 5 | 1 | 3 | 5 | 1 | 19 | other |
| 601 | [openshorts](https://github.com/mutonby/openshorts) | cloud | 10,646 | 3 | 5 | 1 | 2 | 5 | 3 | 19 | below cutoff |
| 602 | [google-ads-meta-ads-mcp](https://github.com/irinabuht12-oss/google-ads-meta-ads-mcp) | search | 9,409 | 3 | 5 | 1 | 1 | 5 | 4 | 19 | below cutoff |
| 603 | [ghidra-mcp](https://github.com/bethington/ghidra-mcp) | cloud | 6,513 | 3 | 5 | 1 | 2 | 5 | 3 | 19 | below cutoff |
| 604 | [wigolo](https://github.com/KnockOutEZ/wigolo) | search | 5,700 | 3 | 5 | 1 | 1 | 5 | 4 | 19 | below cutoff |
| 605 | [basic-memory](https://github.com/basicmachines-co/basic-memory) | memory | 4,987 | 3 | 5 | 1 | 1 | 5 | 4 | 19 | below cutoff |
| 606 | [dbhub](https://github.com/bytebase/dbhub) | database | 4,157 | 3 | 5 | 1 | 1 | 5 | 4 | 19 | below cutoff |
| 607 | [ddgs](https://github.com/deedy5/ddgs) | search | 3,133 | 2 | 5 | 1 | 2 | 5 | 4 | 19 | below cutoff |
| 608 | [vexa](https://github.com/Vexa-ai/vexa) | comms | 3,092 | 2 | 5 | 3 | 1 | 5 | 3 | 19 | below cutoff |
| 609 | [brightdata-mcp](https://github.com/brightdata/brightdata-mcp) | other | 2,808 | 2 | 5 | 3 | 3 | 5 | 1 | 19 | other |
| 610 | [ripwire](https://github.com/redhat-et/ripwire) | devtools | 2,619 | 2 | 5 | 1 | 1 | 5 | 5 | 19 | below cutoff |
| 611 | [12306-mcp](https://github.com/Joooook/12306-mcp) | search | 2,569 | 2 | 5 | 1 | 2 | 5 | 4 | 19 | below cutoff |
| 612 | [paperbanana](https://github.com/llmsresearch/paperbanana) | search | 2,539 | 2 | 5 | 1 | 2 | 5 | 4 | 19 | below cutoff |
| 613 | [mcp-gsc](https://github.com/AminForou/mcp-gsc) | search | 2,428 | 2 | 5 | 1 | 2 | 5 | 4 | 19 | below cutoff |
| 614 | [nexting](https://github.com/Nexting-ai/nexting) | other | 2,426 | 2 | 5 | 3 | 3 | 5 | 1 | 19 | app |
| 615 | [concord-mcp](https://github.com/Get-Concord-AI/concord-mcp) | comms | 2,252 | 2 | 5 | 3 | 1 | 5 | 3 | 19 | below cutoff |
| 616 | [monoscope](https://github.com/monoscope-tech/monoscope) | other | 2,241 | 2 | 5 | 3 | 3 | 5 | 1 | 19 | other |
| 617 | [WinShun](https://github.com/LingCore/WinShun) | search | 2,185 | 2 | 5 | 1 | 2 | 5 | 4 | 19 | below cutoff |
| 618 | [jshookmcp](https://github.com/vmoranv/jshookmcp) | search | 2,173 | 2 | 5 | 1 | 2 | 5 | 4 | 19 | below cutoff |
| 619 | [colab-mcp](https://github.com/googlecolab/colab-mcp) | other | 1,970 | 2 | 5 | 3 | 3 | 5 | 1 | 19 | other |
| 620 | [openserp](https://github.com/karust/openserp) | browser | 1,684 | 2 | 5 | 1 | 1 | 5 | 5 | 19 | below cutoff |
| 621 | [pi-mcp-adapter](https://github.com/nicobailon/pi-mcp-adapter) | devtools | 1,677 | 2 | 5 | 1 | 1 | 5 | 5 | 19 | below cutoff |
| 622 | [reverse-engineer-marketing](https://github.com/dansugc/reverse-engineer-marketing) | other | 1,626 | 2 | 5 | 1 | 5 | 5 | 1 | 19 | app |
| 623 | [duckduckgo-mcp-server](https://github.com/nickclyde/duckduckgo-mcp-server) | search | 1,610 | 2 | 5 | 1 | 2 | 5 | 4 | 19 | below cutoff |
| 624 | [aktools](https://github.com/akfamily/aktools) | search | 1,605 | 2 | 5 | 1 | 2 | 5 | 4 | 19 | below cutoff |
| 625 | [deepwiki-mcp](https://github.com/regenrek/deepwiki-mcp) | search | 1,398 | 2 | 5 | 1 | 2 | 5 | 4 | 19 | below cutoff |
| 626 | [chubbyskills](https://github.com/chubbyguan/chubbyskills) | docs | 1,384 | 2 | 5 | 1 | 1 | 5 | 5 | 19 | below cutoff |
| 627 | [alpaca-mcp-server](https://github.com/alpacahq/alpaca-mcp-server) | other | 1,184 | 2 | 5 | 5 | 1 | 5 | 1 | 19 | other |
| 628 | [opentakeoff](https://github.com/Kentucky-ai/opentakeoff) | other | 1,177 | 2 | 5 | 3 | 3 | 5 | 1 | 19 | other |
| 629 | [cpu-performance-engineering](https://github.com/usamahz/cpu-performance-engineering) | other | 1,174 | 2 | 5 | 1 | 5 | 5 | 1 | 19 | other |
| 630 | [annas-mcp](https://github.com/iosifache/annas-mcp) | search | 1,173 | 2 | 5 | 1 | 2 | 5 | 4 | 19 | below cutoff |
| 631 | [server](https://github.com/buggregator/server) | browser | 1,088 | 2 | 5 | 1 | 1 | 5 | 5 | 19 | below cutoff |
| 632 | [figma-mcp-bridge](https://github.com/gethopp/figma-mcp-bridge) | devtools | 1,040 | 2 | 5 | 1 | 1 | 5 | 5 | 19 | below cutoff |
| 633 | [mcpm.sh](https://github.com/pathintegral-institute/mcpm.sh) | search | 1,036 | 2 | 5 | 1 | 2 | 5 | 4 | 19 | below cutoff |
| 634 | [code-index-mcp](https://github.com/johnhuang316/code-index-mcp) | search | 1,007 | 2 | 5 | 1 | 2 | 5 | 4 | 19 | below cutoff |
| 635 | [WebMCP](https://github.com/jasonjmcghee/WebMCP) | devtools | 968 | 2 | 3 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 636 | [mcp-sequential-thinking](https://github.com/arben-adm/mcp-sequential-thinking) | other | 962 | 2 | 5 | 1 | 5 | 5 | 1 | 19 | other |
| 637 | [MegaMemory](https://github.com/0xK3vin/MegaMemory) | memory | 954 | 2 | 3 | 1 | 4 | 5 | 4 | 19 | below cutoff |
| 638 | [devnors-data-mcp](https://github.com/DevnorsAI/devnors-data-mcp) | comms | 941 | 2 | 5 | 3 | 1 | 5 | 3 | 19 | below cutoff |
| 639 | [mcp-notion-server](https://github.com/suekou/mcp-notion-server) | docs | 925 | 2 | 5 | 1 | 1 | 5 | 5 | 19 | below cutoff |
| 640 | [aseprite-ai-artist](https://github.com/with-pebbly/aseprite-ai-artist) | devtools | 886 | 2 | 5 | 1 | 1 | 5 | 5 | 19 | below cutoff |
| 641 | [hyper-mcp](https://github.com/hyper-mcp-rs/hyper-mcp) | other | 885 | 2 | 5 | 3 | 3 | 5 | 1 | 19 | other |
| 642 | [tidewave_phoenix](https://github.com/tidewave-ai/tidewave_phoenix) | other | 871 | 2 | 5 | 3 | 3 | 5 | 1 | 19 | other |
| 643 | [fetch-mcp](https://github.com/zcaceres/fetch-mcp) | search | 837 | 2 | 5 | 1 | 2 | 5 | 4 | 19 | below cutoff |
| 644 | [mouse-mcp](https://github.com/SonicloudTech/mouse-mcp) | other | 795 | 2 | 5 | 3 | 3 | 5 | 1 | 19 | other |
| 645 | [mcp](https://github.com/hyperbrowserai/mcp) | browser | 791 | 1 | 1 | 3 | 4 | 5 | 5 | 19 | below cutoff |
| 646 | [mcp-filesystem-server](https://github.com/mark3labs/mcp-filesystem-server) | filesystem | 699 | 1 | 1 | 3 | 5 | 5 | 4 | 19 | below cutoff |
| 647 | [oracle3-prediction-market-agent](https://github.com/YichengYang-Ethan/oracle3-prediction-market-agent) | database | 621 | 1 | 5 | 1 | 3 | 5 | 4 | 19 | below cutoff |
| 648 | [chroma-mcp](https://github.com/chroma-core/chroma-mcp) | database | 605 | 1 | 1 | 5 | 3 | 5 | 4 | 19 | below cutoff |
| 649 | [mcp-server-airbnb](https://github.com/openbnb-org/mcp-server-airbnb) | search | 578 | 1 | 5 | 3 | 1 | 5 | 4 | 19 | below cutoff |
| 650 | [PerformanceMonitor](https://github.com/erikdarlingdata/PerformanceMonitor) | database | 547 | 1 | 5 | 3 | 1 | 5 | 4 | 19 | below cutoff |
| 651 | [db-mcp-server](https://github.com/FreePeak/db-mcp-server) | database | 491 | 1 | 5 | 1 | 3 | 5 | 4 | 19 | below cutoff |
| 652 | [kmcp](https://github.com/kagent-dev/kmcp) | cloud | 479 | 1 | 5 | 3 | 2 | 5 | 3 | 19 | below cutoff |
| 653 | [homebutler](https://github.com/Higangssh/homebutler) | database | 430 | 1 | 5 | 1 | 3 | 5 | 4 | 19 | below cutoff |
| 654 | [kindly-web-search-mcp-server](https://github.com/Shelpuk-AI-Technology-Consulting/kindly-web-search-mcp-server) | search | 408 | 1 | 5 | 3 | 1 | 5 | 4 | 19 | below cutoff |
| 655 | [mssql_mcp_server](https://github.com/RichardHan/mssql_mcp_server) | database | 407 | 1 | 5 | 1 | 3 | 5 | 4 | 19 | below cutoff |
| 656 | [affine-mcp-server](https://github.com/DAWNCR0W/affine-mcp-server) | database | 348 | 1 | 5 | 1 | 3 | 5 | 4 | 19 | below cutoff |
| 657 | [elasticsearch-mcp-server](https://github.com/cr7258/elasticsearch-mcp-server) | database | 326 | 1 | 5 | 1 | 3 | 5 | 4 | 19 | below cutoff |
| 658 | [comfy-skills](https://github.com/Comfy-Org/comfy-skills) | cloud | 286 | 1 | 5 | 3 | 2 | 5 | 3 | 19 | below cutoff |
| 659 | [mcp-mongo-server](https://github.com/kiliczsh/mcp-mongo-server) | database | 282 | 1 | 5 | 1 | 3 | 5 | 4 | 19 | below cutoff |
| 660 | [deepcontext-mcp](https://github.com/Wildcard-Official/deepcontext-mcp) | search | 277 | 1 | 1 | 3 | 5 | 5 | 4 | 19 | below cutoff |
| 661 | [OmniFocus-MCP](https://github.com/themotionmachine/OmniFocus-MCP) | database | 262 | 1 | 5 | 1 | 3 | 5 | 4 | 19 | below cutoff |
| 662 | [pgedge-postgres-mcp](https://github.com/pgEdge/pgedge-postgres-mcp) | database | 253 | 1 | 5 | 1 | 3 | 5 | 4 | 19 | below cutoff |
| 663 | [TinySearch](https://github.com/TinySuiteHQ/TinySearch) | search | 246 | 1 | 5 | 3 | 1 | 5 | 4 | 19 | below cutoff |
| 664 | [mcp-taiwan-legal-db](https://github.com/lawchat-oss/mcp-taiwan-legal-db) | database | 238 | 1 | 5 | 1 | 3 | 5 | 4 | 19 | below cutoff |
| 665 | [xiyan_mcp_server](https://github.com/XGenerationLab/xiyan_mcp_server) | database | 238 | 1 | 3 | 3 | 3 | 5 | 4 | 19 | below cutoff |
| 666 | [pwc-cli](https://github.com/huggingface/pwc-cli) | docs | 228 | 1 | 5 | 5 | 3 | 0 | 5 | 19 | below cutoff |
| 667 | [mcp](https://github.com/MariaDB/mcp) | database | 218 | 1 | 5 | 1 | 3 | 5 | 4 | 19 | below cutoff |
| 668 | [mcp-opennutrition](https://github.com/deadletterq/mcp-opennutrition) | database | 218 | 1 | 5 | 1 | 3 | 5 | 4 | 19 | below cutoff |
| 669 | [mongodb-lens](https://github.com/furey/mongodb-lens) | database | 207 | 1 | 5 | 1 | 3 | 5 | 4 | 19 | below cutoff |
| 670 | [zanadir](https://github.com/MustacheCase/zanadir) | devtools | 199 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 671 | [markplane](https://github.com/zerowand01/markplane) | docs | 198 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 672 | [TWSEMCPServer](https://github.com/twjackysu/TWSEMCPServer) | devtools | 194 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 673 | [rails-ai-context](https://github.com/crisnahine/rails-ai-context) | devtools | 193 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 674 | [narsil-mcp](https://github.com/postrv/narsil-mcp) | devtools | 192 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 675 | [FirstData](https://github.com/MLT-OSS/FirstData) | docs | 190 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 676 | [whoop-mcp](https://github.com/shashankswe2020-ux/whoop-mcp) | devtools | 189 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 677 | [rosettex](https://github.com/20235106-huynk/rosettex) | docs | 188 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 678 | [cli](https://github.com/sandbaseai/cli) | other | 184 | 0 | 5 | 3 | 5 | 5 | 1 | 19 | other |
| 679 | [eclipse-chatgpt-plugin](https://github.com/gradusnikov/eclipse-chatgpt-plugin) | devtools | 184 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 680 | [ceasta](https://github.com/ngwg/ceasta) | devtools | 183 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 681 | [WaLiAPI](https://github.com/fuzhengwei/WaLiAPI) | comms | 183 | 0 | 5 | 1 | 5 | 5 | 3 | 19 | below cutoff |
| 682 | [wechat-devtools-mcp](https://github.com/WaterTian/wechat-devtools-mcp) | comms | 183 | 0 | 5 | 5 | 1 | 5 | 3 | 19 | below cutoff |
| 683 | [yantrikdb-server](https://github.com/yantrikos/yantrikdb-server) | memory | 183 | 0 | 5 | 1 | 4 | 5 | 4 | 19 | below cutoff |
| 684 | [re-mcp](https://github.com/jtsylve/re-mcp) | devtools | 182 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 685 | [godot-mcp-toolkit](https://github.com/NPGameDev/godot-mcp-toolkit) | other | 178 | 0 | 5 | 3 | 5 | 5 | 1 | 19 | other |
| 686 | [keyboard-local](https://github.com/keyboard-dev/keyboard-local) | other | 176 | 0 | 5 | 3 | 5 | 5 | 1 | 19 | other |
| 687 | [lasik](https://github.com/pktq/lasik) | devtools | 176 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 688 | [runidbg](https://github.com/tiwe0/runidbg) | devtools | 176 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 689 | [adeu](https://github.com/dealfluence/adeu) | docs | 175 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 690 | [tomcp](https://github.com/Ami3466/tomcp) | docs | 175 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 691 | [env-doctor](https://github.com/mitulgarg/env-doctor) | cloud | 174 | 0 | 5 | 1 | 5 | 5 | 3 | 19 | below cutoff |
| 692 | [rust-docs-mcp](https://github.com/snowmead/rust-docs-mcp) | docs | 174 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 693 | [sv-grid](https://github.com/sv-grid/sv-grid) | docs | 173 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 694 | [wp-mcp-ultimate](https://github.com/AgriciDaniel/wp-mcp-ultimate) | docs | 173 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 695 | [mcp-confluent](https://github.com/confluentinc/mcp-confluent) | other | 172 | 0 | 5 | 5 | 3 | 5 | 1 | 19 | other |
| 696 | [scrapeless-mcp-server](https://github.com/scrapeless-ai/scrapeless-mcp-server) | search | 171 | 0 | 5 | 3 | 2 | 5 | 4 | 19 | below cutoff |
| 697 | [yolfi-agent](https://github.com/yolfinance/yolfi-agent) | devtools | 169 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 698 | [regenerator2000](https://github.com/ricardoquesada/regenerator2000) | devtools | 166 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 699 | [Geardox](https://github.com/drhelius/Geardox) | devtools | 165 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 700 | [mcp-devtools](https://github.com/sammcj/mcp-devtools) | devtools | 165 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 701 | [ultimate_mcp_server](https://github.com/Dicklesworthstone/ultimate_mcp_server) | memory | 164 | 0 | 5 | 1 | 4 | 5 | 4 | 19 | below cutoff |
| 702 | [zotero-mcp](https://github.com/kujenga/zotero-mcp) | docs | 163 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 703 | [aicode-toolkit](https://github.com/AgiFlow/aicode-toolkit) | devtools | 162 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 704 | [turbovault](https://github.com/Epistates/turbovault) | docs | 162 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 705 | [ContextKeep](https://github.com/mordang7/ContextKeep) | memory | 161 | 0 | 5 | 1 | 4 | 5 | 4 | 19 | below cutoff |
| 706 | [mcp-outline](https://github.com/Vortiago/mcp-outline) | docs | 161 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 707 | [clarity-mcp-server](https://github.com/microsoft/clarity-mcp-server) | other | 159 | 0 | 5 | 5 | 3 | 5 | 1 | 19 | other |
| 708 | [mcp-interviewer](https://github.com/microsoft/mcp-interviewer) | other | 159 | 0 | 5 | 5 | 3 | 5 | 1 | 19 | other |
| 709 | [mcp-openapi-proxy](https://github.com/matthewhand/mcp-openapi-proxy) | devtools | 159 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 710 | [synology-nas-cli](https://github.com/akari-sora/synology-nas-cli) | devtools | 159 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 711 | [mcp-virustotal](https://github.com/w0h1v/mcp-virustotal) | filesystem | 158 | 0 | 5 | 1 | 4 | 5 | 4 | 19 | below cutoff |
| 712 | [githits-cli](https://github.com/githits-com/githits-cli) | devtools | 157 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 713 | [scrcpy-mcp](https://github.com/JuanCF/scrcpy-mcp) | devtools | 157 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 714 | [easy-code-reader](https://github.com/FangYuan33/easy-code-reader) | devtools | 154 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 715 | [pingfusi](https://github.com/alex-durango/pingfusi) | devtools | 152 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 716 | [web-scout-mcp](https://github.com/pinkpixel-dev/web-scout-mcp) | search | 152 | 0 | 5 | 3 | 2 | 5 | 4 | 19 | below cutoff |
| 717 | [copper-kicad-mcp](https://github.com/claynicholson/copper-kicad-mcp) | filesystem | 151 | 0 | 5 | 1 | 4 | 5 | 4 | 19 | below cutoff |
| 718 | [GhidraMCP](https://github.com/13bm/GhidraMCP) | devtools | 150 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 719 | [mcp-compressor](https://github.com/atlassian-labs/mcp-compressor) | other | 150 | 0 | 5 | 5 | 3 | 5 | 1 | 19 | other |
| 720 | [pentest-mcp](https://github.com/DMontgomery40/pentest-mcp) | docs | 150 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 721 | [octagon-mcp-server](https://github.com/OctagonAI/octagon-mcp-server) | search | 149 | 0 | 5 | 3 | 2 | 5 | 4 | 19 | below cutoff |
| 722 | [AI-Surface](https://github.com/apisec-inc/AI-Surface) | other | 148 | 0 | 5 | 3 | 5 | 5 | 1 | 19 | other |
| 723 | [Gearcoleco](https://github.com/drhelius/Gearcoleco) | devtools | 147 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 724 | [TraceWeave](https://github.com/gokeshenzhen/TraceWeave) | devtools | 144 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 725 | [fabric-rti-mcp](https://github.com/microsoft/fabric-rti-mcp) | cloud | 136 | 0 | 5 | 5 | 1 | 5 | 3 | 19 | below cutoff |
| 726 | [mcp-memory-keeper](https://github.com/mkreyman/mcp-memory-keeper) | memory | 136 | 0 | 5 | 1 | 4 | 5 | 4 | 19 | below cutoff |
| 727 | [xcodeproj-mcp-server](https://github.com/giginet/xcodeproj-mcp-server) | devtools | 135 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 728 | [threat-modeling-mcp-server](https://github.com/awslabs/threat-modeling-mcp-server) | other | 134 | 0 | 5 | 5 | 3 | 5 | 1 | 19 | other |
| 729 | [visvarupa](https://github.com/HimanshuMohanty-Git24/visvarupa) | memory | 134 | 0 | 5 | 1 | 4 | 5 | 4 | 19 | below cutoff |
| 730 | [MCP-Workspace-Server](https://github.com/answerlink/MCP-Workspace-Server) | docs | 133 | 0 | 3 | 1 | 5 | 5 | 5 | 19 | below cutoff |
| 731 | [MiniMax-MCP-JS](https://github.com/MiniMax-AI/MiniMax-MCP-JS) | other | 133 | 0 | 5 | 5 | 3 | 5 | 1 | 19 | other |
| 732 | [korean-dart-mcp](https://github.com/chrisryugj/korean-dart-mcp) | docs | 132 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 733 | [fastmail-mcp](https://github.com/MadLlama25/fastmail-mcp) | comms | 131 | 0 | 5 | 1 | 5 | 5 | 3 | 19 | below cutoff |
| 734 | [mcp-dock](https://github.com/folay-git/mcp-dock) | devtools | 131 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 735 | [mcp-server-plugin](https://github.com/JetBrains/mcp-server-plugin) | devtools | 131 | 0 | 1 | 5 | 3 | 5 | 5 | 19 | below cutoff |
| 736 | [zlibrary-mcp](https://github.com/rookslog/zlibrary-mcp) | filesystem | 131 | 0 | 5 | 1 | 4 | 5 | 4 | 19 | below cutoff |
| 737 | [scrapegraph-mcp](https://github.com/ScrapeGraphAI/scrapegraph-mcp) | search | 127 | 0 | 5 | 3 | 2 | 5 | 4 | 19 | below cutoff |
| 738 | [scryer](https://github.com/aklos/scryer) | devtools | 127 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 739 | [mcp-reticle](https://github.com/soth-ai/mcp-reticle) | devtools | 126 | 0 | 3 | 3 | 3 | 5 | 5 | 19 | below cutoff |
| 740 | [remote-mcp-functions-python](https://github.com/Azure-Samples/remote-mcp-functions-python) | cloud | 125 | 0 | 5 | 5 | 1 | 5 | 3 | 19 | below cutoff |
| 741 | [jetbrains-debugger-mcp-plugin](https://github.com/hechtcarmel/jetbrains-debugger-mcp-plugin) | devtools | 123 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 742 | [mcp-server](https://github.com/harness/mcp-server) | other | 122 | 0 | 5 | 5 | 3 | 5 | 1 | 19 | other |
| 743 | [ai-toolkit](https://github.com/memgraph/ai-toolkit) | memory | 121 | 0 | 5 | 1 | 4 | 5 | 4 | 19 | below cutoff |
| 744 | [mellos-mapping](https://github.com/GuangminJu/mellos-mapping) | devtools | 120 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 745 | [mcp-cpp](https://github.com/mpsm/mcp-cpp) | devtools | 119 | 0 | 3 | 1 | 5 | 5 | 5 | 19 | below cutoff |
| 746 | [REA_Skill](https://github.com/smartworldarafath/REA_Skill) | devtools | 118 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 747 | [mcp-wordpress](https://github.com/docdyhr/mcp-wordpress) | docs | 117 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 748 | [vectorize-mcp-server](https://github.com/vectorize-io/vectorize-mcp-server) | other | 116 | 0 | 5 | 5 | 3 | 5 | 1 | 19 | other |
| 749 | [DINO-X-MCP](https://github.com/IDEA-Research/DINO-X-MCP) | other | 115 | 0 | 5 | 5 | 3 | 5 | 1 | 19 | other |
| 750 | [mcp-shell](https://github.com/sonirico/mcp-shell) | devtools | 115 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 751 | [MudMCP](https://github.com/mcbodge/MudMCP) | docs | 115 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 752 | [roblox-studio-agent-plugin](https://github.com/Roblox/roblox-studio-agent-plugin) | other | 115 | 0 | 5 | 5 | 3 | 5 | 1 | 19 | other |
| 753 | [verdict](https://github.com/ArtJack/verdict) | memory | 115 | 0 | 5 | 1 | 4 | 5 | 4 | 19 | below cutoff |
| 754 | [mcp/mcp](https://github.com/twilio-labs/mcp) | devtools | 114 | 0 | 3 | 5 | 1 | 5 | 5 | 19 | below cutoff |
| 755 | [swagger-mcp](https://github.com/dcolley/swagger-mcp) | devtools | 114 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 756 | [causal-memory](https://github.com/JingxuanC/causal-memory) | memory | 113 | 0 | 5 | 1 | 4 | 5 | 4 | 19 | below cutoff |
| 757 | [gemini-bridge](https://github.com/eLyiN/gemini-bridge) | other | 113 | 0 | 5 | 5 | 3 | 5 | 1 | 19 | other |
| 758 | [square-mcp-server](https://github.com/square/square-mcp-server) | other | 113 | 0 | 5 | 5 | 3 | 5 | 1 | 19 | other |
| 759 | [MenulisCep4t](https://github.com/FRCHN-GSTN/MenulisCep4t) | devtools | 112 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 760 | [openings-mcp](https://github.com/amikai/openings-mcp) | search | 112 | 0 | 5 | 3 | 2 | 5 | 4 | 19 | below cutoff |
| 761 | [bureaucat](https://github.com/bureaucatorg/bureaucat) | devtools | 111 | 0 | 5 | 3 | 1 | 5 | 5 | 19 | below cutoff |
| 762 | [daofy](https://github.com/chinawsb/daofy) | docs | 111 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 763 | [codex-computer-use-mcp](https://github.com/tmustier/codex-computer-use-mcp) | devtools | 109 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 764 | [mcp-github-project-manager](https://github.com/kunwarVivek/mcp-github-project-manager) | devtools | 107 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 765 | [oxylabs-mcp](https://github.com/oxylabs/oxylabs-mcp) | other | 106 | 0 | 5 | 5 | 3 | 5 | 1 | 19 | other |
| 766 | [mcp-server-infranodus](https://github.com/infranodus/mcp-server-infranodus) | other | 105 | 0 | 5 | 5 | 3 | 5 | 1 | 19 | other |
| 767 | [pensyve](https://github.com/major7apps/pensyve) | memory | 105 | 0 | 5 | 1 | 4 | 5 | 4 | 19 | below cutoff |
| 768 | [splunk-mcp](https://github.com/livehybrid/splunk-mcp) | other | 105 | 0 | 5 | 5 | 3 | 5 | 1 | 19 | other |
| 769 | [lacuna-research-mcp](https://github.com/tiptreesystems/lacuna-research-mcp) | search | 104 | 0 | 5 | 3 | 2 | 5 | 4 | 19 | below cutoff |
| 770 | [cairn-memory](https://github.com/Cairn-ink/cairn-memory) | memory | 103 | 0 | 5 | 1 | 4 | 5 | 4 | 19 | below cutoff |
| 771 | [call-stack-logger](https://github.com/TomaszAugustyn/call-stack-logger) | filesystem | 103 | 0 | 5 | 1 | 4 | 5 | 4 | 19 | below cutoff |
| 772 | [mcp-server](https://github.com/OctopusDeploy/mcp-server) | other | 103 | 0 | 5 | 5 | 3 | 5 | 1 | 19 | other |
| 773 | [OpenScreenShot](https://github.com/PGHQdev/OpenScreenShot) | other | 103 | 0 | 5 | 3 | 5 | 5 | 1 | 19 | other |
| 774 | [code-graph-mcp](https://github.com/sdsrss/code-graph-mcp) | memory | 102 | 0 | 5 | 1 | 4 | 5 | 4 | 19 | below cutoff |
| 775 | [line-oa-mcp-ultimate](https://github.com/wasintoh/line-oa-mcp-ultimate) | comms | 102 | 0 | 5 | 5 | 1 | 5 | 3 | 19 | below cutoff |
| 776 | [MiniMax-Coding-Plan-MCP](https://github.com/MiniMax-AI/MiniMax-Coding-Plan-MCP) | search | 102 | 0 | 5 | 3 | 2 | 5 | 4 | 19 | below cutoff |
| 777 | [sub-agents-mcp](https://github.com/shinpr/sub-agents-mcp) | docs | 102 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 778 | [unreal-api-mcp](https://github.com/Codeturion/unreal-api-mcp) | filesystem | 102 | 0 | 5 | 1 | 4 | 5 | 4 | 19 | below cutoff |
| 779 | [android-source-explorer-mcp](https://github.com/mrmike/android-source-explorer-mcp) | devtools | 101 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 780 | [phone-workbench](https://github.com/bugu6601/phone-workbench) | devtools | 101 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 781 | [stalemap](https://github.com/Umair/stalemap) | devtools | 101 | 0 | 5 | 1 | 3 | 5 | 5 | 19 | below cutoff |
| 782 | [TrendRadar](https://github.com/sansan0/TrendRadar) | other | 64,459 | 5 | 5 | 1 | 1 | 5 | 1 | 18 | app |
| 783 | [pal-mcp-server](https://github.com/BeehiveInnovations/pal-mcp-server) | cloud | 11,928 | 3 | 5 | 1 | 1 | 5 | 3 | 18 | below cutoff |
| 784 | [jiangshan-map](https://github.com/DeanChensj/jiangshan-map) | other | 10,881 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 785 | [f-ck_data_brokers](https://github.com/gary23w/f-ck_data_brokers) | other | 10,339 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 786 | [mcp-agent](https://github.com/lastmile-ai/mcp-agent) | other | 8,607 | 3 | 3 | 3 | 3 | 5 | 1 | 18 | other |
| 787 | [remove-ai-watermarks](https://github.com/wiltodelta/remove-ai-watermarks) | other | 6,785 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 788 | [gemini-notebook-mcp-cli](https://github.com/jacob-bd/gemini-notebook-mcp-cli) | other | 6,746 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 789 | [ouroboros](https://github.com/Q00/ouroboros) | other | 6,451 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 790 | [mosint](https://github.com/alpkeskin/mosint) | comms | 6,122 | 3 | 5 | 1 | 1 | 5 | 3 | 18 | below cutoff |
| 791 | [FinanceToolkit](https://github.com/JerBouma/FinanceToolkit) | other | 5,636 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 792 | [Aliens_eye](https://github.com/arxhr007/Aliens_eye) | other | 5,255 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 793 | [mcporter](https://github.com/openclaw/mcporter) | other | 5,173 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 794 | [whodb](https://github.com/clidey/whodb) | other | 5,084 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 795 | [JobSpy](https://github.com/speedyapply/JobSpy) | comms | 5,081 | 3 | 5 | 1 | 1 | 5 | 3 | 18 | below cutoff |
| 796 | [davinci-resolve-mcp](https://github.com/samuelgursky/davinci-resolve-mcp) | other | 4,843 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 797 | [kaiju](https://github.com/KaijuEngine/kaiju) | other | 4,776 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 798 | [linkedin-mcp-server](https://github.com/stickerdaniel/linkedin-mcp-server) | comms | 4,517 | 3 | 5 | 1 | 1 | 5 | 3 | 18 | below cutoff |
| 799 | [api-anything](https://github.com/goodnight000/api-anything) | other | 4,505 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 800 | [mcp-server-chart](https://github.com/antvis/mcp-server-chart) | other | 4,445 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 801 | [spec-workflow-mcp](https://github.com/Pimzino/spec-workflow-mcp) | other | 4,304 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 802 | [godot-ai](https://github.com/hi-godot/godot-ai) | other | 4,178 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 803 | [microfeed](https://github.com/microfeed/microfeed) | cloud | 4,156 | 3 | 5 | 1 | 1 | 5 | 3 | 18 | below cutoff |
| 804 | [wslmanager](https://github.com/bostrot/wslmanager) | other | 4,104 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 805 | [KiCAD-MCP-Server](https://github.com/mixelpixx/KiCAD-MCP-Server) | other | 3,984 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 806 | [freecad-mcp](https://github.com/neka-nat/freecad-mcp) | other | 3,773 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 807 | [google_workspace_mcp](https://github.com/taylorwilsdon/google_workspace_mcp) | comms | 3,672 | 3 | 5 | 1 | 1 | 5 | 3 | 18 | below cutoff |
| 808 | [ableton-mcp](https://github.com/ahujasid/ableton-mcp) | other | 3,589 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 809 | [fli](https://github.com/punitarani/fli) | other | 3,574 | 3 | 5 | 1 | 3 | 5 | 1 | 18 | other |
| 810 | [MCP-SuperAssistant](https://github.com/srbhptl39/MCP-SuperAssistant) | search | 2,761 | 2 | 5 | 1 | 1 | 5 | 4 | 18 | below cutoff |
| 811 | [mcp-server-guide](https://github.com/figma/mcp-server-guide) | devtools | 2,640 | 2 | 5 | 5 | 1 | 0 | 5 | 18 | below cutoff |
| 812 | [kubernetes-mcp-server](https://github.com/containers/kubernetes-mcp-server) | cloud | 2,333 | 2 | 5 | 1 | 2 | 5 | 3 | 18 | below cutoff |
| 813 | [mcpb](https://github.com/modelcontextprotocol/mcpb) | other | 2,202 | 2 | 5 | 5 | 5 | 0 | 1 | 18 | other |
| 814 | [RPA](https://github.com/A9T9/RPA) | browser | 2,122 | 2 | 5 | 1 | 5 | 0 | 5 | 18 | below cutoff |
| 815 | [open-webSearch](https://github.com/Aas-ee/open-webSearch) | search | 1,951 | 2 | 5 | 1 | 1 | 5 | 4 | 18 | below cutoff |
| 816 | [everyinfra-agent-plugins](https://github.com/everyinfra/everyinfra-agent-plugins) | search | 1,834 | 2 | 5 | 1 | 1 | 5 | 4 | 18 | below cutoff |
| 817 | [mcp-server-kubernetes](https://github.com/Flux159/mcp-server-kubernetes) | cloud | 1,622 | 2 | 5 | 1 | 2 | 5 | 3 | 18 | below cutoff |
| 818 | [crw](https://github.com/fastcrw/crw) | search | 1,390 | 2 | 5 | 1 | 1 | 5 | 4 | 18 | below cutoff |
| 819 | [search2ai](https://github.com/fatwang2/search2ai) | search | 1,294 | 2 | 5 | 1 | 1 | 5 | 4 | 18 | below cutoff |
| 820 | [token-savior](https://github.com/Mibayy/token-savior) | memory | 1,249 | 2 | 5 | 1 | 1 | 5 | 4 | 18 | below cutoff |
| 821 | [Awwwards-mcp](https://github.com/INSANE0777/Awwwards-mcp) | search | 1,242 | 2 | 5 | 1 | 1 | 5 | 4 | 18 | below cutoff |
| 822 | [huatuo](https://github.com/ccfos/huatuo) | cloud | 1,160 | 2 | 5 | 1 | 2 | 5 | 3 | 18 | below cutoff |
| 823 | [world-intel-mcp](https://github.com/marc-shade/world-intel-mcp) | search | 1,113 | 2 | 5 | 1 | 1 | 5 | 4 | 18 | below cutoff |
| 824 | [toolkit](https://github.com/getsentry/toolkit) | devtools | 1,002 | 2 | 5 | 5 | 1 | 0 | 5 | 18 | below cutoff |
| 825 | [kubectl-mcp-server](https://github.com/rohitg00/kubectl-mcp-server) | cloud | 977 | 2 | 5 | 1 | 2 | 5 | 3 | 18 | below cutoff |
| 826 | [logchef](https://github.com/mr-karan/logchef) | database | 956 | 2 | 5 | 1 | 1 | 5 | 4 | 18 | below cutoff |
| 827 | [android-remote-control-mcp](https://github.com/danielealbano/android-remote-control-mcp) | filesystem | 947 | 2 | 5 | 1 | 1 | 5 | 4 | 18 | below cutoff |
| 828 | [master-fetch](https://github.com/dondai1234/master-fetch) | search | 910 | 2 | 5 | 1 | 1 | 5 | 4 | 18 | below cutoff |
| 829 | [okf-agent-memory](https://github.com/okf-memory/okf-agent-memory) | memory | 898 | 2 | 5 | 1 | 1 | 5 | 4 | 18 | below cutoff |
| 830 | [caldrin-search-oss](https://github.com/ankurmans/caldrin-search-oss) | search | 851 | 2 | 5 | 1 | 1 | 5 | 4 | 18 | below cutoff |
| 831 | [supabase-mcp-server](https://github.com/alexander-zuev/supabase-mcp-server) | database | 838 | 2 | 5 | 1 | 1 | 5 | 4 | 18 | below cutoff |
| 832 | [purple](https://github.com/erickochen/purple) | cloud | 817 | 2 | 5 | 1 | 2 | 5 | 3 | 18 | below cutoff |
| 833 | [dingo](https://github.com/MigoXLab/dingo) | other | 772 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 834 | [context-portal](https://github.com/GreatScottyMac/context-portal) | memory | 766 | 1 | 3 | 1 | 4 | 5 | 4 | 18 | below cutoff |
| 835 | [Agenvoy](https://github.com/pardnchiu/Agenvoy) | other | 753 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 836 | [BetterSPICE](https://github.com/arwidcool/BetterSPICE) | browser | 750 | 1 | 5 | 1 | 4 | 2 | 5 | 18 | below cutoff |
| 837 | [obsidian-mcp-server](https://github.com/cyanheads/obsidian-mcp-server) | search | 734 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 838 | [firefox-mcp](https://github.com/mozilla/firefox-mcp) | search | 683 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 839 | [spanish-top-tech-companies](https://github.com/pugarte7/spanish-top-tech-companies) | search | 668 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 840 | [premiere-pro-mcp](https://github.com/leancoderkavy/premiere-pro-mcp) | other | 666 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 841 | [openanalytics](https://github.com/OpenLabs-so/openanalytics) | other | 662 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 842 | [mcp-link](https://github.com/automation-ai-labs/mcp-link) | devtools | 625 | 1 | 1 | 3 | 3 | 5 | 5 | 18 | below cutoff |
| 843 | [mcp-for-argocd](https://github.com/argoproj-labs/mcp-for-argocd) | other | 621 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 844 | [auto-ontology-mcp](https://github.com/gogoymh/auto-ontology-mcp) | docs | 617 | 1 | 5 | 1 | 1 | 5 | 5 | 18 | below cutoff |
| 845 | [attestix](https://github.com/VibeTensor/attestix) | other | 609 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 846 | [skill-creator](https://github.com/sandiiarov/skill-creator) | devtools | 601 | 1 | 3 | 1 | 3 | 5 | 5 | 18 | below cutoff |
| 847 | [mcp-pointer](https://github.com/etsd-tech/mcp-pointer) | other | 600 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 848 | [agent-opfor](https://github.com/KeyValueSoftwareSystems/agent-opfor) | other | 595 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 849 | [joinly](https://github.com/joinly-ai/joinly) | other | 583 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 850 | [apple-health-mcp](https://github.com/neiltron/apple-health-mcp) | other | 581 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 851 | [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | search | 567 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 852 | [floci-ui](https://github.com/floci-io/floci-ui) | cloud | 564 | 1 | 5 | 3 | 1 | 5 | 3 | 18 | below cutoff |
| 853 | [Mantic.sh](https://github.com/marcoaapfortes/Mantic.sh) | search | 551 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 854 | [Agent-Cockpit](https://github.com/chutingyean/Agent-Cockpit) | search | 527 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 855 | [notebooklm-skill](https://github.com/claude-world/notebooklm-skill) | search | 516 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 856 | [copilot-mcp](https://github.com/VikashLoomba/copilot-mcp) | devtools | 506 | 1 | 3 | 1 | 3 | 5 | 5 | 18 | below cutoff |
| 857 | [private-journal-mcp](https://github.com/obra/private-journal-mcp) | other | 495 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 858 | [stitch](https://github.com/gemini-cli-extensions/stitch) | other | 495 | 1 | 3 | 5 | 3 | 5 | 1 | 18 | other |
| 859 | [binary_ninja_mcp](https://github.com/fosdickio/binary_ninja_mcp) | other | 493 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 860 | [clipy-mcp](https://github.com/clipy-recorder/clipy-mcp) | search | 480 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 861 | [tidewave_rails](https://github.com/tidewave-ai/tidewave_rails) | other | 476 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 862 | [quickbooks-online-mcp-server](https://github.com/intuit/quickbooks-online-mcp-server) | search | 475 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 863 | [mcp](https://github.com/zapier/mcp) | other | 473 | 1 | 5 | 5 | 1 | 5 | 1 | 18 | other |
| 864 | [mcp-teams-server](https://github.com/InditexTech/mcp-teams-server) | comms | 473 | 1 | 5 | 3 | 1 | 5 | 3 | 18 | below cutoff |
| 865 | [funplay-cocos-mcp](https://github.com/FunplayAI/funplay-cocos-mcp) | other | 470 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 866 | [stock-screener](https://github.com/xang1234/stock-screener) | search | 453 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 867 | [guaardvark](https://github.com/guaardvark/guaardvark) | browser | 419 | 1 | 5 | 1 | 1 | 5 | 5 | 18 | below cutoff |
| 868 | [clawdcursor](https://github.com/AmrDab/clawdcursor) | other | 411 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 869 | [bagel](https://github.com/Extelligence-ai/bagel) | other | 410 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 870 | [BeatDesign](https://github.com/BeatAPI/BeatDesign) | other | 401 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 871 | [radare2-mcp](https://github.com/radareorg/radare2-mcp) | other | 401 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 872 | [ebook-mcp](https://github.com/onebirdrocks/ebook-mcp) | docs | 399 | 1 | 3 | 1 | 3 | 5 | 5 | 18 | below cutoff |
| 873 | [screenbench](https://github.com/xintu1314/screenbench) | other | 393 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 874 | [blockrun-mcp](https://github.com/BlockRunAI/blockrun-mcp) | comms | 392 | 1 | 5 | 3 | 1 | 5 | 3 | 18 | below cutoff |
| 875 | [xcode-mcp-server](https://github.com/r-huijts/xcode-mcp-server) | devtools | 386 | 1 | 3 | 1 | 3 | 5 | 5 | 18 | below cutoff |
| 876 | [facebook-ads-mcp-server](https://github.com/gomarble-ai/facebook-ads-mcp-server) | other | 373 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 877 | [mcp-everything-search](https://github.com/mamertofabian/mcp-everything-search) | search | 372 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 878 | [designtaste](https://github.com/ethanplusai/designtaste) | other | 365 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 879 | [showtime](https://github.com/FavioVazquez/showtime) | devtools | 358 | 1 | 5 | 1 | 1 | 5 | 5 | 18 | below cutoff |
| 880 | [mcp-logseq](https://github.com/ergut/mcp-logseq) | other | 354 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 881 | [codemogger](https://github.com/glommer/codemogger) | devtools | 351 | 1 | 3 | 1 | 3 | 5 | 5 | 18 | below cutoff |
| 882 | [canvas-mcp](https://github.com/vishalsachdev/canvas-mcp) | other | 350 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 883 | [investor-agent](https://github.com/ferdousbhai/investor-agent) | other | 350 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 884 | [gimp-mcp](https://github.com/gimp-mcp/gimp-mcp) | other | 349 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 885 | [mcp-documentation-server](https://github.com/andrea9293/mcp-documentation-server) | search | 347 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 886 | [qanat](https://github.com/stlavocado/qanat) | search | 343 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 887 | [funplay-unity-mcp](https://github.com/FunplayAI/funplay-unity-mcp) | other | 339 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 888 | [browsentic](https://github.com/imshaikot/browsentic) | browser | 336 | 1 | 5 | 1 | 1 | 5 | 5 | 18 | below cutoff |
| 889 | [laravel-mcp-server](https://github.com/opgginc/laravel-mcp-server) | other | 331 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 890 | [chrome-devtools-mcp](https://github.com/benjaminr/chrome-devtools-mcp) | browser | 319 | 1 | 1 | 1 | 5 | 5 | 5 | 18 | below cutoff |
| 891 | [cdp-bridge-mcp](https://github.com/Unagi-cq/cdp-bridge-mcp) | browser | 310 | 1 | 5 | 1 | 1 | 5 | 5 | 18 | below cutoff |
| 892 | [emulo](https://github.com/ohad6k/emulo) | other | 310 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 893 | [lunora](https://github.com/anolilab/lunora) | cloud | 310 | 1 | 5 | 3 | 1 | 5 | 3 | 18 | below cutoff |
| 894 | [dsh-baton](https://github.com/JialaoLiu/dsh-baton) | other | 309 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 895 | [sketchcraft](https://github.com/jasonsutter87/sketchcraft) | other | 308 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 896 | [tmux-mcp](https://github.com/nickgnd/tmux-mcp) | devtools | 307 | 1 | 3 | 1 | 3 | 5 | 5 | 18 | below cutoff |
| 897 | [Wazuh-MCP-Server](https://github.com/gensecaihq/Wazuh-MCP-Server) | other | 303 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 898 | [workopia-mcp](https://github.com/workopia/workopia-mcp) | search | 297 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 899 | [mcp-server-gsc](https://github.com/ahonn/mcp-server-gsc) | search | 295 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 900 | [argo](https://github.com/taxueseek/argo) | search | 294 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 901 | [apple-mail-mcp](https://github.com/patrickfreyer/apple-mail-mcp) | search | 288 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 902 | [alfanous](https://github.com/Alfanous-team/alfanous) | search | 287 | 1 | 3 | 3 | 2 | 5 | 4 | 18 | below cutoff |
| 903 | [idx](https://github.com/fzn0x/idx) | devtools | 287 | 1 | 5 | 1 | 1 | 5 | 5 | 18 | below cutoff |
| 904 | [mcp-maigret](https://github.com/w0h1v/mcp-maigret) | search | 283 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 905 | [smitline](https://github.com/kaelorlabs/smitline) | comms | 282 | 1 | 5 | 3 | 1 | 5 | 3 | 18 | below cutoff |
| 906 | [llmtrim](https://github.com/fkiene/llmtrim) | other | 281 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 907 | [hitl-mcp](https://github.com/ZenlixAI/hitl-mcp) | other | 275 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 908 | [figma-ui-mcp](https://github.com/TranHoaiHung/figma-ui-mcp) | devtools | 274 | 1 | 5 | 1 | 1 | 5 | 5 | 18 | below cutoff |
| 909 | [netbox-mcp-server](https://github.com/netboxlabs/netbox-mcp-server) | other | 269 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 910 | [gemini-mcp](https://github.com/RLabs-Inc/gemini-mcp) | other | 268 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 911 | [PyScrappy](https://github.com/mldsveda/PyScrappy) | search | 267 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 912 | [logic-pro-mcp](https://github.com/MongLong0214/logic-pro-mcp) | other | 265 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 913 | [DeLive](https://github.com/XimilalaXiang/DeLive) | other | 262 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 914 | [backlog-mcp-server](https://github.com/nulab/backlog-mcp-server) | other | 260 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 915 | [blenderwright](https://github.com/HoldMyBeer-gg/blenderwright) | other | 257 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 916 | [google-tag-manager-mcp-server](https://github.com/stape-io/google-tag-manager-mcp-server) | other | 256 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 917 | [amazon-scraper-v2](https://github.com/apiguru-app/amazon-scraper-v2) | search | 252 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 918 | [mcp-server-for-revit-python](https://github.com/mcp-servers-for-revit/mcp-server-for-revit-python) | other | 252 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 919 | [ghost-mcp](https://github.com/MFYDev/ghost-mcp) | other | 251 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 920 | [vexor](https://github.com/scarletkc/vexor) | search | 251 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 921 | [google-drive-mcp](https://github.com/piotr-agier/google-drive-mcp) | docs | 250 | 1 | 5 | 1 | 1 | 5 | 5 | 18 | below cutoff |
| 922 | [figma-flutter-mcp](https://github.com/mhmzdev/figma-flutter-mcp) | devtools | 245 | 1 | 3 | 3 | 1 | 5 | 5 | 18 | below cutoff |
| 923 | [origin-pro-mcp-skill](https://github.com/leima-max/origin-pro-mcp-skill) | docs | 245 | 1 | 3 | 1 | 3 | 5 | 5 | 18 | below cutoff |
| 924 | [rikune](https://github.com/Last-emo-boy/rikune) | other | 241 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 925 | [unsplash-mcp-server](https://github.com/hellokaton/unsplash-mcp-server) | search | 240 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 926 | [MCP-connect](https://github.com/EvalsOne/MCP-connect) | cloud | 239 | 1 | 3 | 1 | 5 | 5 | 3 | 18 | below cutoff |
| 927 | [MinerU-Ecosystem](https://github.com/opendatalab/MinerU-Ecosystem) | other | 239 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 928 | [x-twitter-scraper](https://github.com/Xquik-dev/x-twitter-scraper) | comms | 238 | 1 | 5 | 3 | 1 | 5 | 3 | 18 | below cutoff |
| 929 | [mcp](https://github.com/magicuidesign/mcp) | search | 236 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 930 | [multiCAD-mcp](https://github.com/AnCode666/multiCAD-mcp) | other | 235 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 931 | [comfy-pilot](https://github.com/ConstantineB6/comfy-pilot) | devtools | 232 | 1 | 3 | 1 | 3 | 5 | 5 | 18 | below cutoff |
| 932 | [seo-skills](https://github.com/seranking/seo-skills) | search | 231 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 933 | [Reversecore_MCP](https://github.com/sjkim1127/Reversecore_MCP) | search | 229 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 934 | [foxprofile](https://github.com/chienbm98/foxprofile) | browser | 228 | 1 | 5 | 1 | 1 | 5 | 5 | 18 | below cutoff |
| 935 | [RepoMapper](https://github.com/pdavis68/RepoMapper) | devtools | 225 | 1 | 1 | 1 | 5 | 5 | 5 | 18 | below cutoff |
| 936 | [agentor](https://github.com/CelestoAI/agentor) | other | 219 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 937 | [apple-notes-mcp](https://github.com/sweetrb/apple-notes-mcp) | search | 219 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 938 | [reaper-mcp](https://github.com/bonfire-systems/reaper-mcp) | other | 216 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 939 | [trainingpeaks-mcp](https://github.com/JamsusMaximus/trainingpeaks-mcp) | other | 216 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 940 | [isaac-sim-mcp](https://github.com/omni-mcp/isaac-sim-mcp) | other | 215 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 941 | [gistpad-mcp](https://github.com/lostintangent/gistpad-mcp) | devtools | 209 | 1 | 3 | 1 | 3 | 5 | 5 | 18 | below cutoff |
| 942 | [free-search-mcp](https://github.com/sweetcornna/free-search-mcp) | browser | 207 | 1 | 5 | 1 | 1 | 5 | 5 | 18 | below cutoff |
| 943 | [bear-notes-mcp](https://github.com/vasylenko/bear-notes-mcp) | other | 206 | 1 | 5 | 1 | 5 | 5 | 1 | 18 | other |
| 944 | [handle-mcp](https://github.com/NJohansen/handle-mcp) | search | 204 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 945 | [mcp-simple-arxiv](https://github.com/andybrandt/mcp-simple-arxiv) | search | 203 | 1 | 5 | 1 | 2 | 5 | 4 | 18 | below cutoff |
| 946 | [korea-stock-mcp](https://github.com/jjlabsio/korea-stock-mcp) | other | 200 | 1 | 5 | 3 | 3 | 5 | 1 | 18 | other |
| 947 | [mcp](https://github.com/ffxfnet/mcp) | database | 199 | 0 | 5 | 1 | 3 | 5 | 4 | 18 | below cutoff |
| 948 | [smart-coding-mcp](https://github.com/omar-haris/smart-coding-mcp) | search | 199 | 0 | 3 | 1 | 5 | 5 | 4 | 18 | below cutoff |
| 949 | [iv-studio](https://github.com/hollisorg/iv-studio) | cloud | 192 | 0 | 5 | 3 | 2 | 5 | 3 | 18 | below cutoff |
| 950 | [disrobe](https://github.com/1-3-7/disrobe) | devtools | 182 | 0 | 5 | 3 | 3 | 2 | 5 | 18 | below cutoff |
| 951 | [faucet](https://github.com/faucetdb/faucet) | database | 182 | 0 | 5 | 1 | 3 | 5 | 4 | 18 | below cutoff |
| 952 | [dbt-llm-agent](https://github.com/pragunbhutani/dbt-llm-agent) | database | 180 | 0 | 5 | 1 | 3 | 5 | 4 | 18 | below cutoff |
| 953 | [pg-mcp-server](https://github.com/ericzakariasson/pg-mcp-server) | database | 178 | 0 | 5 | 1 | 3 | 5 | 4 | 18 | below cutoff |
| 954 | [engraph](https://github.com/devwhodevs/engraph) | memory | 175 | 0 | 3 | 1 | 5 | 5 | 4 | 18 | below cutoff |
| 955 | [mcp-simple-pubmed](https://github.com/andybrandt/mcp-simple-pubmed) | database | 174 | 0 | 5 | 1 | 3 | 5 | 4 | 18 | below cutoff |
| 956 | [MCP-PostgreSQL-Ops](https://github.com/call518/MCP-PostgreSQL-Ops) | database | 165 | 0 | 5 | 1 | 3 | 5 | 4 | 18 | below cutoff |
| 957 | [ffmpeg-mcp](https://github.com/video-creator/ffmpeg-mcp) | search | 161 | 0 | 3 | 1 | 5 | 5 | 4 | 18 | below cutoff |
| 958 | [GhostDesk](https://github.com/YV17labs/GhostDesk) | browser | 161 | 0 | 5 | 3 | 5 | 0 | 5 | 18 | below cutoff |
| 959 | [glance](https://github.com/DebugBase/glance) | browser | 158 | 0 | 3 | 1 | 4 | 5 | 5 | 18 | below cutoff |
| 960 | [teslamate-mcp](https://github.com/cobanov/teslamate-mcp) | database | 146 | 0 | 5 | 1 | 3 | 5 | 4 | 18 | below cutoff |
| 961 | [yoktez-mcp](https://github.com/saidsurucu/yoktez-mcp) | database | 140 | 0 | 5 | 1 | 3 | 5 | 4 | 18 | below cutoff |
| 962 | [schemagate](https://github.com/ashishsinha1602/schemagate) | database | 131 | 0 | 5 | 1 | 3 | 5 | 4 | 18 | below cutoff |
| 963 | [mcp-sqlite](https://github.com/jparkerweb/mcp-sqlite) | database | 130 | 0 | 3 | 1 | 5 | 5 | 4 | 18 | below cutoff |
| 964 | [tiger-cli](https://github.com/timescale/tiger-cli) | database | 127 | 0 | 5 | 1 | 3 | 5 | 4 | 18 | below cutoff |
| 965 | [db-branch](https://github.com/db-branch/db-branch) | database | 126 | 0 | 5 | 1 | 3 | 5 | 4 | 18 | below cutoff |
| 966 | [spikard](https://github.com/Goldziher/spikard) | database | 124 | 0 | 5 | 1 | 3 | 5 | 4 | 18 | below cutoff |
| 967 | [tela](https://github.com/zcag/tela) | database | 123 | 0 | 5 | 1 | 3 | 5 | 4 | 18 | below cutoff |
| 968 | [langfuse-mcp](https://github.com/avivsinai/langfuse-mcp) | cloud | 112 | 0 | 5 | 3 | 2 | 5 | 3 | 18 | below cutoff |
| 969 | [masume](https://github.com/masumedb/masume) | database | 110 | 0 | 5 | 1 | 3 | 5 | 4 | 18 | below cutoff |
| 970 | [flowlens-mcp-server](https://github.com/magentic/flowlens-mcp-server) | browser | 109 | 0 | 3 | 1 | 4 | 5 | 5 | 18 | below cutoff |
| 971 | [autoclip](https://github.com/zhouxiaoka/autoclip) | other | 24,418 | 4 | 5 | 1 | 1 | 5 | 1 | 17 | other |
| 972 | [dsh-infinite-gen-5](https://github.com/Minglink/dsh-infinite-gen-5) | devtools | 5,075 | 3 | 5 | 1 | 3 | 0 | 5 | 17 | below cutoff |
| 973 | [shadcn-ui-mcp-server](https://github.com/Jpisnice/shadcn-ui-mcp-server) | other | 3,131 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 974 | [jadx-ai-mcp](https://github.com/zinja-coder/jadx-ai-mcp) | other | 3,110 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 975 | [gortex](https://github.com/zzet/gortex) | comms | 2,948 | 2 | 5 | 1 | 1 | 5 | 3 | 17 | below cutoff |
| 976 | [mcp_excalidraw](https://github.com/yctimlin/mcp_excalidraw) | other | 2,761 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 977 | [semiotic](https://github.com/nteract/semiotic) | other | 2,721 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 978 | [lanhu-mcp](https://github.com/dsphper/lanhu-mcp) | other | 2,654 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 979 | [fastsh](https://github.com/QwinkleTee/fastsh) | other | 2,562 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 980 | [boss-agent-cli](https://github.com/can4hou6joeng4/boss-agent-cli) | other | 2,372 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 981 | [LetsFG](https://github.com/LetsFG/LetsFG) | other | 2,339 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 982 | [coop-anything](https://github.com/cranebeaker/coop-anything) | other | 2,332 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 983 | [telegram-mcp](https://github.com/chigwell/telegram-mcp) | comms | 2,261 | 2 | 5 | 1 | 1 | 5 | 3 | 17 | below cutoff |
| 984 | [chatmcp](https://github.com/daodao97/chatmcp) | other | 2,223 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 985 | [remocn](https://github.com/Remocn/remocn) | other | 2,217 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 986 | [Qu1cksc0pe](https://github.com/CYB3RMX/Qu1cksc0pe) | other | 2,124 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 987 | [OpenOSINT](https://github.com/OpenOSINT/OpenOSINT) | other | 2,106 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 988 | [iMCP](https://github.com/mattt/iMCP) | comms | 2,097 | 2 | 5 | 1 | 1 | 5 | 3 | 17 | below cutoff |
| 989 | [mcp-unity](https://github.com/CoderGamester/mcp-unity) | other | 2,023 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 990 | [mirobody](https://github.com/thetahealth/mirobody) | cloud | 2,003 | 2 | 5 | 1 | 1 | 5 | 3 | 17 | below cutoff |
| 991 | [relaticle](https://github.com/relaticle/relaticle) | cloud | 1,977 | 2 | 5 | 1 | 1 | 5 | 3 | 17 | below cutoff |
| 992 | [slack-mcp-server](https://github.com/korotovsky/slack-mcp-server) | comms | 1,933 | 2 | 5 | 1 | 1 | 5 | 3 | 17 | below cutoff |
| 993 | [mcp-brasil](https://github.com/Mcp-Brasil/mcp-brasil) | other | 1,903 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 994 | [MeiGen-AI-Design-MCP](https://github.com/jau123/MeiGen-AI-Design-MCP) | other | 1,822 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 995 | [cve-mcp-server](https://github.com/mukul975/cve-mcp-server) | other | 1,820 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 996 | [mcp-windbg](https://github.com/svnscha/mcp-windbg) | other | 1,696 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 997 | [MCPJungle](https://github.com/mcpjungle/MCPJungle) | other | 1,662 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 998 | [garmin_mcp](https://github.com/Taxuspt/garmin_mcp) | other | 1,652 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 999 | [codemcp](https://github.com/ezyang/codemcp) | other | 1,606 | 2 | 3 | 1 | 5 | 5 | 1 | 17 | other |
| 1000 | [rust-blender-mcp](https://github.com/EL4CTEO/rust-blender-mcp) | other | 1,569 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1001 | [ros-mcp-server](https://github.com/robotmcp/ros-mcp-server) | other | 1,567 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1002 | [voicemode](https://github.com/mbailey/voicemode) | other | 1,521 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1003 | [better-icons](https://github.com/better-auth/better-icons) | search | 1,520 | 2 | 3 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1004 | [drawio-mcp-server](https://github.com/lgazo/drawio-mcp-server) | other | 1,511 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1005 | [keeper.sh](https://github.com/ridafkih/keeper.sh) | comms | 1,507 | 2 | 5 | 1 | 1 | 5 | 3 | 17 | below cutoff |
| 1006 | [apple-docs-mcp](https://github.com/kimsungwhee/apple-docs-mcp) | search | 1,395 | 2 | 3 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1007 | [jupyter-mcp-server](https://github.com/datalayer/jupyter-mcp-server) | other | 1,345 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1008 | [unifi-mcp](https://github.com/sirkirby/unifi-mcp) | other | 1,303 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1009 | [coding-tools-mcp](https://github.com/xyTom/coding-tools-mcp) | other | 1,290 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1010 | [mcp-server](https://github.com/danielgallen/mcp-server) | other | 1,274 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1011 | [aseprite-mcp](https://github.com/diivi/aseprite-mcp) | other | 1,205 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1012 | [ssh-mcp-server](https://github.com/classfang/ssh-mcp-server) | other | 1,145 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1013 | [northcinder](https://github.com/cinderline/northcinder) | other | 1,139 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1014 | [photoshop-mcp](https://github.com/alisaitteke/photoshop-mcp) | other | 1,134 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1015 | [mcd-saver-strategist](https://github.com/hujjun/mcd-saver-strategist) | other | 1,126 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1016 | [Unreal_mcp](https://github.com/ChiR24/Unreal_mcp) | other | 1,106 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1017 | [Adobe_Premiere_Pro_MCP](https://github.com/hetpatel-11/Adobe_Premiere_Pro_MCP) | other | 1,073 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1018 | [excel-mcp-server](https://github.com/negokaz/excel-mcp-server) | docs | 1,051 | 2 | 1 | 1 | 3 | 5 | 5 | 17 | below cutoff |
| 1019 | [mcp-google-sheets](https://github.com/xing5/mcp-google-sheets) | docs | 1,030 | 2 | 3 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1020 | [x-reader](https://github.com/runesleo/x-reader) | other | 1,021 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1021 | [comfyui-mcp](https://github.com/artokun/comfyui-mcp) | cloud | 1,016 | 2 | 5 | 1 | 1 | 5 | 3 | 17 | below cutoff |
| 1022 | [ssh-mcp](https://github.com/tufantunc/ssh-mcp) | other | 960 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1023 | [retentioneering-tools](https://github.com/retentioneering/retentioneering-tools) | other | 954 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1024 | [reddit-mcp-buddy](https://github.com/karanb192/reddit-mcp-buddy) | comms | 930 | 2 | 5 | 1 | 1 | 5 | 3 | 17 | below cutoff |
| 1025 | [memory-bank-mcp](https://github.com/alioshr/memory-bank-mcp) | memory | 925 | 2 | 1 | 1 | 4 | 5 | 4 | 17 | below cutoff |
| 1026 | [NTSCRT](https://github.com/finnmckenty/NTSCRT) | other | 912 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1027 | [mcp-nixos](https://github.com/utensils/mcp-nixos) | other | 906 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1028 | [Godot-MCP-Native](https://github.com/yurineko73/Godot-MCP-Native) | other | 899 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1029 | [lumreels](https://github.com/lumtekvn/lumreels) | other | 894 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1030 | [tapo](https://github.com/mihai-dinculescu/tapo) | other | 891 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1031 | [jadx-mcp-server](https://github.com/zinja-coder/jadx-mcp-server) | other | 874 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1032 | [VibeUE](https://github.com/kevinpbuckley/VibeUE) | other | 861 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1033 | [minecraft-mcp-server](https://github.com/yuniko-software/minecraft-mcp-server) | other | 853 | 2 | 3 | 3 | 3 | 5 | 1 | 17 | other |
| 1034 | [fauxnix](https://github.com/20000419/fauxnix) | other | 828 | 2 | 5 | 1 | 3 | 5 | 1 | 17 | other |
| 1035 | [axuse](https://github.com/ctoldigital/axuse) | browser | 822 | 2 | 5 | 1 | 4 | 0 | 5 | 17 | below cutoff |
| 1036 | [rota](https://github.com/alpkeskin/rota) | search | 783 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1037 | [stash](https://github.com/alash3al/stash) | memory | 773 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1038 | [mcp-server-docker](https://github.com/ckreiling/mcp-server-docker) | cloud | 763 | 1 | 5 | 1 | 2 | 5 | 3 | 17 | below cutoff |
| 1039 | [crawlseo](https://github.com/crawlseo/crawlseo) | search | 744 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1040 | [mcp-handler](https://github.com/vercel-labs/mcp-handler) | devtools | 717 | 1 | 5 | 3 | 3 | 0 | 5 | 17 | below cutoff |
| 1041 | [haiku.rag](https://github.com/ggozad/haiku.rag) | search | 685 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1042 | [google-trends-for-agent](https://github.com/meka-im/google-trends-for-agent) | search | 682 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1043 | [token-optimizer-mcp](https://github.com/ooples/token-optimizer-mcp) | memory | 610 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1044 | [pgmcp](https://github.com/subnetmarco/pgmcp) | database | 543 | 1 | 3 | 1 | 3 | 5 | 4 | 17 | below cutoff |
| 1045 | [ask-search](https://github.com/ythx-101/ask-search) | search | 540 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1046 | [prometheus-mcp-server](https://github.com/pab1it0/prometheus-mcp-server) | cloud | 528 | 1 | 5 | 1 | 2 | 5 | 3 | 17 | below cutoff |
| 1047 | [roam-code](https://github.com/Cranot/roam-code) | database | 518 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1048 | [memtrace-public](https://github.com/syncable-dev/memtrace-public) | memory | 516 | 1 | 5 | 3 | 4 | 0 | 4 | 17 | below cutoff |
| 1049 | [graymatter](https://github.com/angelnicolasc/graymatter) | memory | 500 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1050 | [puppeteer-mcp-server](https://github.com/merajmehrabi/puppeteer-mcp-server) | browser | 491 | 1 | 1 | 1 | 4 | 5 | 5 | 17 | below cutoff |
| 1051 | [seo-monster](https://github.com/avansaber/seo-monster) | search | 485 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1052 | [Godot-MCP](https://github.com/IvanMurzak/Godot-MCP) | cloud | 444 | 1 | 5 | 1 | 2 | 5 | 3 | 17 | below cutoff |
| 1053 | [GrokSearch-rs](https://github.com/Episkey-G/GrokSearch-rs) | search | 444 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1054 | [nextcloud-mcp-server](https://github.com/cbcoutinho/nextcloud-mcp-server) | cloud | 441 | 1 | 5 | 1 | 2 | 5 | 3 | 17 | below cutoff |
| 1055 | [mcp-database-server](https://github.com/executeautomation/mcp-database-server) | database | 410 | 1 | 1 | 1 | 5 | 5 | 4 | 17 | below cutoff |
| 1056 | [claude-in-mobile](https://github.com/AlexGladkov/claude-in-mobile) | browser | 387 | 1 | 5 | 1 | 5 | 0 | 5 | 17 | below cutoff |
| 1057 | [mcp-k8s-go](https://github.com/strowk/mcp-k8s-go) | cloud | 383 | 1 | 5 | 1 | 2 | 5 | 3 | 17 | below cutoff |
| 1058 | [mcp-omnisearch](https://github.com/spences10/mcp-omnisearch) | search | 361 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1059 | [geo-aeo-tracker](https://github.com/danishashko/geo-aeo-tracker) | search | 352 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1060 | [devtools-debugger-mcp](https://github.com/ScriptedAlchemy/devtools-debugger-mcp) | browser | 351 | 1 | 1 | 1 | 4 | 5 | 5 | 17 | below cutoff |
| 1061 | [search-console-mcp](https://github.com/saurabhsharma2u/search-console-mcp) | search | 344 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1062 | [shodh-memory](https://github.com/varun29ankuS/shodh-memory) | memory | 335 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1063 | [facebook-ads-library-mcp](https://github.com/RamsesAguirre777/facebook-ads-library-mcp) | search | 321 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1064 | [lumen](https://github.com/ory/lumen) | database | 321 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1065 | [knowledge-rag](https://github.com/lyonzin/knowledge-rag) | database | 318 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1066 | [MCP-Server-Playwright](https://github.com/VikashLoomba/MCP-Server-Playwright) | browser | 298 | 1 | 1 | 1 | 4 | 5 | 5 | 17 | below cutoff |
| 1067 | [o3-search-mcp](https://github.com/yoshiko-pg/o3-search-mcp) | search | 286 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1068 | [mcp-reasoner](https://github.com/Jacck/mcp-reasoner) | search | 277 | 1 | 1 | 1 | 5 | 5 | 4 | 17 | below cutoff |
| 1069 | [mysql_mcp_server_pro](https://github.com/wenb1n-dev/mysql_mcp_server_pro) | database | 249 | 1 | 1 | 3 | 3 | 5 | 4 | 17 | below cutoff |
| 1070 | [Claude-Patent-Creator](https://github.com/RobThePCGuy/Claude-Patent-Creator) | database | 230 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1071 | [opik-mcp](https://github.com/comet-ml/opik-mcp) | cloud | 226 | 1 | 5 | 1 | 2 | 5 | 3 | 17 | below cutoff |
| 1072 | [perplexity-web-mcp](https://github.com/jacob-bd/perplexity-web-mcp) | search | 222 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1073 | [flexible-graphrag](https://github.com/stevereiner/flexible-graphrag) | search | 208 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1074 | [opentelemetry-mcp-server](https://github.com/traceloop/opentelemetry-mcp-server) | cloud | 207 | 1 | 5 | 1 | 2 | 5 | 3 | 17 | below cutoff |
| 1075 | [Suganthans-GSC-MCP](https://github.com/Suganthan-Mohanadasan/Suganthans-GSC-MCP) | search | 205 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1076 | [searxNcrawl](https://github.com/DasDigitaleMomentum/searxNcrawl) | search | 203 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1077 | [mcp-text-editor](https://github.com/tumf/mcp-text-editor) | filesystem | 202 | 1 | 5 | 1 | 1 | 5 | 4 | 17 | below cutoff |
| 1078 | [bilibili-mcp-js](https://github.com/34892002/bilibili-mcp-js) | search | 199 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1079 | [glade-mcp](https://github.com/Glade-tool/glade-mcp) | search | 199 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1080 | [serpapi-mcp](https://github.com/serpapi/serpapi-mcp) | search | 198 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1081 | [auto-mcp](https://github.com/brizzai/auto-mcp) | devtools | 195 | 0 | 1 | 3 | 3 | 5 | 5 | 17 | below cutoff |
| 1082 | [lsp-mcp](https://github.com/jonrad/lsp-mcp) | devtools | 194 | 0 | 1 | 1 | 5 | 5 | 5 | 17 | below cutoff |
| 1083 | [obsidian-web-mcp](https://github.com/jimprosser/obsidian-web-mcp) | docs | 193 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1084 | [paper-search-mcp-nodejs](https://github.com/Dianel555/paper-search-mcp-nodejs) | search | 192 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1085 | [Pixelbolt](https://github.com/skulitom/Pixelbolt) | other | 189 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1086 | [origin-mcp](https://github.com/Ge-Shun/origin-mcp) | other | 188 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1087 | [agentql-mcp](https://github.com/tinyfish-io/agentql-mcp) | other | 186 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1088 | [charlotte](https://github.com/TickTockBent/charlotte) | browser | 185 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1089 | [mcp-scholarly](https://github.com/adityak74/mcp-scholarly) | search | 185 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1090 | [native](https://github.com/withnative/native) | other | 185 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1091 | [ollama-mcp](https://github.com/rawveg/ollama-mcp) | other | 183 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1092 | [gtasks-mcp](https://github.com/zcaceres/gtasks-mcp) | other | 181 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1093 | [zig-mcp](https://github.com/zig-wasm/zig-mcp) | docs | 181 | 0 | 3 | 1 | 3 | 5 | 5 | 17 | below cutoff |
| 1094 | [claude-historian-mcp](https://github.com/Vvkmnn/claude-historian-mcp) | search | 180 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1095 | [pdf-mcp](https://github.com/jztan/pdf-mcp) | search | 180 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1096 | [Aldine](https://github.com/trahloff/Aldine) | docs | 179 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1097 | [figma-mcp-server](https://github.com/Antonytm/figma-mcp-server) | devtools | 178 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1098 | [pubmed-mcp-server](https://github.com/cyanheads/pubmed-mcp-server) | search | 178 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1099 | [omem](https://github.com/ourmem/omem) | memory | 176 | 0 | 3 | 1 | 4 | 5 | 4 | 17 | below cutoff |
| 1100 | [mcp](https://github.com/taskade/mcp) | other | 175 | 0 | 5 | 5 | 1 | 5 | 1 | 17 | other |
| 1101 | [opencode-mcp](https://github.com/AlaeddineMessadi/opencode-mcp) | other | 175 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1102 | [Taiwan-Health-MCP](https://github.com/healthymind-tech/Taiwan-Health-MCP) | other | 175 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1103 | [geiger](https://github.com/Atomburstofficial/geiger) | other | 174 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1104 | [ggsrun](https://github.com/tanaikech/ggsrun) | docs | 174 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1105 | [mcp-1panel](https://github.com/1Panel-dev/mcp-1panel) | other | 173 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1106 | [paladio](https://github.com/Leandro-Juan/paladio) | other | 173 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1107 | [mcp-server-serper](https://github.com/marcopesani/mcp-server-serper) | search | 172 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1108 | [mealie-mcp-server](https://github.com/rldiao/mealie-mcp-server) | other | 172 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1109 | [oh-my-android](https://github.com/ateymoori/oh-my-android) | devtools | 172 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1110 | [openfate-mcp](https://github.com/openfate-ai/openfate-mcp) | other | 170 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1111 | [TZeroAlgorithm](https://github.com/toprakahmetaydogmus/TZeroAlgorithm) | other | 170 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1112 | [servo-fetch](https://github.com/konippi/servo-fetch) | browser | 169 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1113 | [mcp-audit](https://github.com/apisec-inc/mcp-audit) | other | 168 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1114 | [pcbparts-mcp](https://github.com/Averyy/pcbparts-mcp) | search | 168 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1115 | [mcp-jenkins](https://github.com/lanbaoshen/mcp-jenkins) | other | 167 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1116 | [semantic-scholar-fastmcp-mcp-server](https://github.com/zongmin-yu/semantic-scholar-fastmcp-mcp-server) | docs | 167 | 0 | 3 | 1 | 3 | 5 | 5 | 17 | below cutoff |
| 1117 | [remote-mcp-server](https://github.com/gleanwork/remote-mcp-server) | devtools | 166 | 0 | 3 | 1 | 3 | 5 | 5 | 17 | below cutoff |
| 1118 | [mcp-zotero](https://github.com/kaliaboi/mcp-zotero) | docs | 165 | 0 | 1 | 1 | 5 | 5 | 5 | 17 | below cutoff |
| 1119 | [docs-mcp](https://github.com/cometchat/docs-mcp) | search | 164 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1120 | [edge-stats](https://github.com/LuxAlgo/edge-stats) | other | 164 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1121 | [leetcode-mcp-server](https://github.com/jinzcdev/leetcode-mcp-server) | other | 164 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1122 | [claudeus-wp-mcp](https://github.com/deus-h/claudeus-wp-mcp) | docs | 161 | 0 | 3 | 1 | 3 | 5 | 5 | 17 | below cutoff |
| 1123 | [wechat-decrypt](https://github.com/328336690/wechat-decrypt) | memory | 160 | 0 | 3 | 1 | 4 | 5 | 4 | 17 | below cutoff |
| 1124 | [cve-intel](https://github.com/Fazmin/cve-intel) | other | 159 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1125 | [hayhooks](https://github.com/deepset-ai/hayhooks) | other | 159 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1126 | [LumaBrowser](https://github.com/amurgola/LumaBrowser) | browser | 159 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1127 | [nse-bse-indian-stock-market-data-mcp](https://github.com/Tapetide-hq/nse-bse-indian-stock-market-data-mcp) | other | 159 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1128 | [postman-mcp-server](https://github.com/delano/postman-mcp-server) | devtools | 158 | 0 | 3 | 1 | 3 | 5 | 5 | 17 | below cutoff |
| 1129 | [sonic-match-mcp](https://github.com/js713-lab/sonic-match-mcp) | other | 153 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1130 | [arxiv-latex-mcp](https://github.com/takashiishida/arxiv-latex-mcp) | search | 152 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1131 | [mcp-juridico-brasil](https://github.com/DeHor-Labs/mcp-juridico-brasil) | other | 151 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1132 | [one-search-mcp](https://github.com/yokingma/one-search-mcp) | browser | 149 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1133 | [openInvest](https://github.com/longsizhuo/openInvest) | search | 148 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1134 | [Frida-GUI-Helper](https://github.com/2218164692/Frida-GUI-Helper) | devtools | 147 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1135 | [google-ads-mcp-server](https://github.com/gomarble-ai/google-ads-mcp-server) | other | 147 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1136 | [Delphi-MCP-Server](https://github.com/GDKsoftware/Delphi-MCP-Server) | other | 146 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1137 | [serpmaven](https://github.com/nodemaven/serpmaven) | browser | 145 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1138 | [socket-mcp](https://github.com/SocketDev/socket-mcp) | other | 145 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1139 | [mindbase-llm-wiki](https://github.com/frankchu91/mindbase-llm-wiki) | docs | 144 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1140 | [ccrider](https://github.com/neilberkman/ccrider) | search | 142 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1141 | [mesh-repair-mcp](https://github.com/alphadl/mesh-repair-mcp) | other | 141 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1142 | [gemini-workspace](https://github.com/cunninghamcard-bit/gemini-workspace) | other | 140 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1143 | [line-desktop-mcp](https://github.com/dtwang/line-desktop-mcp) | comms | 140 | 0 | 3 | 1 | 5 | 5 | 3 | 17 | below cutoff |
| 1144 | [migros-mcp](https://github.com/lewpgs/migros-mcp) | search | 140 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1145 | [posecode](https://github.com/posecode-dev/posecode) | other | 138 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1146 | [librarium](https://github.com/jkudish/librarium) | search | 137 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1147 | [Antigravity-Chrome](https://github.com/AIFansX/Antigravity-Chrome) | browser | 136 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1148 | [clipmivo-tools](https://github.com/BarneyD66/clipmivo-tools) | other | 134 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1149 | [apple-mail-mcp](https://github.com/sweetrb/apple-mail-mcp) | search | 133 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1150 | [godoc-mcp](https://github.com/mrjoshuak/godoc-mcp) | docs | 133 | 0 | 3 | 1 | 3 | 5 | 5 | 17 | below cutoff |
| 1151 | [server-google-news](https://github.com/ChanMeng666/server-google-news) | search | 133 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1152 | [uisight](https://github.com/sololabstr/uisight) | other | 133 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1153 | [yandex-metrika-mcp](https://github.com/DevCrabs-Inc/yandex-metrika-mcp) | other | 133 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1154 | [predictive-maintenance-mcp](https://github.com/LGDiMaggio/predictive-maintenance-mcp) | other | 132 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1155 | [ableton-live-mcp](https://github.com/wstierhout/ableton-live-mcp) | other | 131 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1156 | [cove-sensory-mcp](https://github.com/moonlin1213/cove-sensory-mcp) | other | 131 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1157 | [erpnext-mcp-server](https://github.com/rakeshgangwar/erpnext-mcp-server) | other | 131 | 0 | 3 | 5 | 3 | 5 | 1 | 17 | other |
| 1158 | [scrapling-fetch-mcp](https://github.com/cyberchitta/scrapling-fetch-mcp) | search | 131 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1159 | [lsp-mcp](https://github.com/Tritlo/lsp-mcp) | devtools | 129 | 0 | 1 | 1 | 5 | 5 | 5 | 17 | below cutoff |
| 1160 | [mc-points-steward](https://github.com/yurenpai/mc-points-steward) | other | 129 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1161 | [obsidian-hybrid-search](https://github.com/flowing-abyss/obsidian-hybrid-search) | search | 129 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1162 | [inkscape_mcp](https://github.com/aravindev/inkscape_mcp) | other | 125 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1163 | [codex-bridge](https://github.com/eLyiN/codex-bridge) | other | 124 | 0 | 5 | 5 | 1 | 5 | 1 | 17 | other |
| 1164 | [flashbrowse](https://github.com/nhrbuilds/flashbrowse) | browser | 124 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1165 | [mcp-svelte-docs](https://github.com/spences10/mcp-svelte-docs) | search | 124 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1166 | [pug](https://github.com/pug-sh/pug) | search | 124 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1167 | [FlaUI-MCP](https://github.com/shanselman/FlaUI-MCP) | other | 123 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1168 | [keep-mcp](https://github.com/feuerdev/keep-mcp) | other | 122 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1169 | [mcp-windows-desktop-automation](https://github.com/mario-andreschak/mcp-windows-desktop-automation) | other | 121 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1170 | [suede-creator-skills](https://github.com/JasonColapietro/suede-creator-skills) | search | 121 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1171 | [yardmaster](https://github.com/bartan34/yardmaster) | devtools | 121 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1172 | [anansi](https://github.com/mdowis/anansi) | browser | 120 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1173 | [horizun-revit-mcp](https://github.com/HorizunGroup/horizun-revit-mcp) | other | 120 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1174 | [darknet-mcp-server](https://github.com/1SHA1024/darknet-mcp-server) | search | 119 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1175 | [junos-mcp-server](https://github.com/Juniper/junos-mcp-server) | other | 119 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1176 | [Oneiros](https://github.com/appleweiping/Oneiros) | search | 119 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1177 | [remote-mcp-functions](https://github.com/Azure-Samples/remote-mcp-functions) | cloud | 119 | 0 | 3 | 5 | 1 | 5 | 3 | 17 | below cutoff |
| 1178 | [web-api-mcp](https://github.com/oxylabs/web-api-mcp) | other | 118 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1179 | [apple-rag-mcp](https://github.com/BingoWon/apple-rag-mcp) | search | 117 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1180 | [django-ai-boost](https://github.com/vintasoftware/django-ai-boost) | other | 117 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1181 | [inkscape-mcp](https://github.com/sandraschi/inkscape-mcp) | other | 117 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1182 | [agent-search-mcp](https://github.com/lennney/agent-search-mcp) | search | 115 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1183 | [pond](https://github.com/tenequm/pond) | search | 115 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1184 | [us-gov-open-data-mcp](https://github.com/lzinga/us-gov-open-data-mcp) | other | 115 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1185 | [atlassian-dc-mcp](https://github.com/b1ff/atlassian-dc-mcp) | docs | 113 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1186 | [doc-scraper](https://github.com/Sriram-PR/doc-scraper) | search | 113 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1187 | [editor](https://github.com/MakeMyClip/editor) | browser | 113 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1188 | [mcp-observatory](https://github.com/clearframes/mcp-observatory) | other | 113 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1189 | [redmine_ai_helper](https://github.com/haru/redmine_ai_helper) | search | 113 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1190 | [agentic-pymol](https://github.com/Arcadia-Science/agentic-pymol) | other | 112 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1191 | [lapras-mcp-server](https://github.com/lapras-inc/lapras-mcp-server) | other | 112 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1192 | [reqwise-figma-mcp](https://github.com/hoangpm96/reqwise-figma-mcp) | devtools | 111 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1193 | [codex-control-plane-mcp](https://github.com/aresyn/codex-control-plane-mcp) | other | 110 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1194 | [jev-seo](https://github.com/AkashPriyadarshii/jev-seo) | search | 110 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1195 | [twenty-crm-mcp-server](https://github.com/mhenry3164/twenty-crm-mcp-server) | search | 110 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1196 | [genmedia-mcp](https://github.com/Hikhakk/genmedia-mcp) | other | 109 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1197 | [meshy-mcp-server](https://github.com/meshy-dev/meshy-mcp-server) | other | 109 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1198 | [ollama-mcp-bridge](https://github.com/jonigl/ollama-mcp-bridge) | other | 109 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1199 | [opgg-mcp](https://github.com/opgginc/opgg-mcp) | other | 109 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1200 | [ChatGPT-Web2API](https://github.com/Octo-Lex/ChatGPT-Web2API) | browser | 108 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1201 | [huashu-doubao-search](https://github.com/alchaincyf/huashu-doubao-search) | search | 108 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1202 | [mcp-gsheets](https://github.com/freema/mcp-gsheets) | docs | 108 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1203 | [Muse-Chat-MCP](https://github.com/duclm1x1/Muse-Chat-MCP) | browser | 108 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1204 | [OpenKeylet](https://github.com/omaekumiko2-create/OpenKeylet) | docs | 108 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1205 | [swissdevjobs-cli](https://github.com/Stupidoodle/swissdevjobs-cli) | search | 108 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1206 | [web-researcher-mcp](https://github.com/zoharbabin/web-researcher-mcp) | search | 108 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1207 | [bead-colors-mcp](https://github.com/jsspace/bead-colors-mcp) | other | 107 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1208 | [RimSage](https://github.com/realloon/RimSage) | search | 107 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1209 | [the-brains](https://github.com/VicPitic/the-brains) | search | 107 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1210 | [WebAI2PC](https://github.com/cosmosomo/WebAI2PC) | docs | 107 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1211 | [localrouter](https://github.com/jayleaton/localrouter) | other | 106 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1212 | [korean-tax-calc-mcp](https://github.com/UpstageAI/korean-tax-calc-mcp) | other | 105 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1213 | [MCP-India-Stack](https://github.com/rehan1020/MCP-India-Stack) | other | 105 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1214 | [mcp-open-library](https://github.com/8enSmith/mcp-open-library) | search | 105 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1215 | [openrouter-mcp-multimodal](https://github.com/stabgan/openrouter-mcp-multimodal) | other | 105 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1216 | [chinese-sensitive-words-mcp](https://github.com/CCCpan/chinese-sensitive-words-mcp) | docs | 104 | 0 | 3 | 1 | 3 | 5 | 5 | 17 | below cutoff |
| 1217 | [clinicaltrialsgov-mcp-server](https://github.com/cyanheads/clinicaltrialsgov-mcp-server) | search | 104 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1218 | [mcpc](https://github.com/mcpc-tech/mcpc) | other | 104 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1219 | [Navidrome-MCP](https://github.com/Blakeem/Navidrome-MCP) | search | 104 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1220 | [brain-in-the-fish](https://github.com/fabio-rovai/brain-in-the-fish) | other | 103 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1221 | [figma-console-mcp-skills](https://github.com/southleft/figma-console-mcp-skills) | docs | 102 | 0 | 5 | 1 | 1 | 5 | 5 | 17 | below cutoff |
| 1222 | [log-mcp](https://github.com/ascii766164696D/log-mcp) | filesystem | 102 | 0 | 3 | 1 | 4 | 5 | 4 | 17 | below cutoff |
| 1223 | [msp-skills](https://github.com/Servosity/msp-skills) | other | 102 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1224 | [ramparts](https://github.com/highflame-ai/ramparts) | other | 101 | 0 | 5 | 3 | 3 | 5 | 1 | 17 | other |
| 1225 | [rbx-headless](https://github.com/Intelfy-Co/rbx-headless) | other | 101 | 0 | 5 | 1 | 5 | 5 | 1 | 17 | other |
| 1226 | [roam-research-mcp](https://github.com/2b3pro/roam-research-mcp) | search | 101 | 0 | 5 | 1 | 2 | 5 | 4 | 17 | below cutoff |
| 1227 | [claude-task-master](https://github.com/eyaltoledano/claude-task-master) | other | 28,630 | 4 | 5 | 1 | 3 | 2 | 1 | 16 | other |
| 1228 | [screenpipe](https://github.com/screenpipe/screenpipe) | other | 22,797 | 4 | 5 | 1 | 5 | 0 | 1 | 16 | other |
| 1229 | [fastapi_mcp](https://github.com/tadata-org/fastapi_mcp) | other | 12,038 | 3 | 1 | 3 | 3 | 5 | 1 | 16 | other |
| 1230 | [AiSOC](https://github.com/beenuar/AiSOC) | other | 9,061 | 3 | 5 | 1 | 1 | 5 | 1 | 16 | other |
| 1231 | [godot-mcp](https://github.com/Coding-Solo/godot-mcp) | other | 7,131 | 3 | 3 | 1 | 3 | 5 | 1 | 16 | other |
| 1232 | [esp32-iphone-agent](https://github.com/onehumanbeing/esp32-iphone-agent) | other | 6,229 | 3 | 5 | 1 | 1 | 5 | 1 | 16 | other |
| 1233 | [tradingmcp](https://github.com/atilaahmettaner/tradingmcp) | other | 5,415 | 3 | 5 | 1 | 1 | 5 | 1 | 16 | other |
| 1234 | [Unity-MCP](https://github.com/IvanMurzak/Unity-MCP) | other | 4,864 | 3 | 5 | 1 | 1 | 5 | 1 | 16 | other |
| 1235 | [google-analytics-mcp](https://github.com/googleanalytics/google-analytics-mcp) | other | 4,000 | 3 | 5 | 1 | 1 | 5 | 1 | 16 | other |
| 1236 | [bowel](https://github.com/21stware/bowel) | devtools | 1,501 | 2 | 5 | 1 | 3 | 0 | 5 | 16 | below cutoff |
| 1237 | [storybloq](https://github.com/Storybloq/storybloq) | memory | 796 | 2 | 5 | 1 | 4 | 0 | 4 | 16 | below cutoff |
| 1238 | [CAD-MCP](https://github.com/daobataotie/CAD-MCP) | other | 789 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1239 | [polymarket-mcp-server](https://github.com/caiovicentino/polymarket-mcp-server) | other | 782 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1240 | [alphasift](https://github.com/ZhuLinsen/alphasift) | other | 772 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1241 | [nextcrm-app](https://github.com/pdovhomilja/nextcrm-app) | comms | 756 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1242 | [Feishu-MCP](https://github.com/cso1z/Feishu-MCP) | comms | 755 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1243 | [yutu](https://github.com/eat-pray-ai/yutu) | other | 753 | 1 | 5 | 3 | 1 | 5 | 1 | 16 | other |
| 1244 | [SourceWeft](https://github.com/SourceWeft/SourceWeft) | other | 752 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1245 | [poo](https://github.com/morajabi/poo) | other | 736 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1246 | [envkit-releases](https://github.com/Env-Kit/envkit-releases) | database | 730 | 1 | 5 | 1 | 5 | 0 | 4 | 16 | below cutoff |
| 1247 | [borsa-mcp](https://github.com/saidsurucu/borsa-mcp) | other | 729 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1248 | [passage-of-time-mcp](https://github.com/jlumbroso/passage-of-time-mcp) | other | 721 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1249 | [arcticdb_mcp](https://github.com/YMuskrat/arcticdb_mcp) | other | 704 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1250 | [openreality](https://github.com/reality-opened/openreality) | other | 702 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1251 | [biomcp](https://github.com/genomoncology/biomcp) | other | 694 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1252 | [claude-talk-to-figma-mcp](https://github.com/arinspunk/claude-talk-to-figma-mcp) | devtools | 694 | 1 | 3 | 1 | 1 | 5 | 5 | 16 | below cutoff |
| 1253 | [google-docs-mcp](https://github.com/a-bonus/google-docs-mcp) | comms | 694 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1254 | [seo](https://github.com/iannuttall/seo) | comms | 691 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1255 | [XActions](https://github.com/nirholas/XActions) | comms | 690 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1256 | [blockbench-mcp-plugin](https://github.com/jasonjgardner/blockbench-mcp-plugin) | other | 678 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1257 | [claw-orchestrator](https://github.com/Enderfga/claw-orchestrator) | other | 669 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1258 | [things-mcp](https://github.com/hald/things-mcp) | other | 665 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1259 | [godot-mcp-pro](https://github.com/youichi-uda/godot-mcp-pro) | other | 658 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1260 | [discord-mcp](https://github.com/SaseQ/discord-mcp) | comms | 657 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1261 | [touchdesigner-mcp](https://github.com/8beeeaaat/touchdesigner-mcp) | other | 657 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1262 | [better-design](https://github.com/marvkr/better-design) | other | 636 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1263 | [Corbell](https://github.com/Corbell-AI/Corbell) | comms | 631 | 1 | 3 | 3 | 1 | 5 | 3 | 16 | below cutoff |
| 1264 | [Master-skill](https://github.com/xr843/Master-skill) | other | 631 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1265 | [apple-doc-mcp](https://github.com/MightyDillah/apple-doc-mcp) | search | 629 | 1 | 3 | 1 | 2 | 5 | 4 | 16 | below cutoff |
| 1266 | [Autocad-MCP](https://github.com/U-C4N/Autocad-MCP) | other | 620 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1267 | [anki-mcp-server](https://github.com/ankimcp/anki-mcp-server) | other | 615 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1268 | [camoufox-reverse-mcp](https://github.com/WhiteNightShadow/camoufox-reverse-mcp) | other | 607 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1269 | [FantasyPremierLeague](https://github.com/joreilly/FantasyPremierLeague) | other | 603 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1270 | [usb-rea](https://github.com/emirmrkaljevic/usb-rea) | other | 601 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1271 | [mcp-pandoc](https://github.com/vivekVells/mcp-pandoc) | other | 587 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1272 | [mcp-sequentialthinking-tools](https://github.com/spences10/mcp-sequentialthinking-tools) | other | 587 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1273 | [goofish-cli](https://github.com/fancyboi999/goofish-cli) | other | 579 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1274 | [corvo-nfse](https://github.com/corvo-technology/corvo-nfse) | cloud | 564 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1275 | [blitzstrike](https://github.com/shinthink/blitzstrike) | other | 563 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1276 | [godot-mcp](https://github.com/tugcantopaloglu/godot-mcp) | other | 563 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1277 | [kokon](https://github.com/GabrieleLozupone/kokon) | other | 563 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1278 | [docsagent](https://github.com/docsagent/docsagent) | search | 562 | 1 | 5 | 1 | 5 | 0 | 4 | 16 | below cutoff |
| 1279 | [STS2MCP](https://github.com/Gennadiyev/STS2MCP) | other | 561 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1280 | [tda](https://github.com/irockel/tda) | other | 555 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1281 | [n8n-workflow-builder](https://github.com/makafeli/n8n-workflow-builder) | other | 550 | 1 | 3 | 1 | 5 | 5 | 1 | 16 | other |
| 1282 | [agent](https://github.com/1mcp-app/agent) | other | 549 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1283 | [Mitsu](https://github.com/ARCANGEL0/Mitsu) | other | 549 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1284 | [ue-mcp](https://github.com/db-lyon/ue-mcp) | other | 547 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1285 | [agent-trade-kit](https://github.com/okx/agent-trade-kit) | other | 541 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1286 | [freee-mcp](https://github.com/freee/freee-mcp) | other | 533 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1287 | [mcp-hub](https://github.com/ravitemer/mcp-hub) | other | 531 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1288 | [ifc-lite](https://github.com/LTplus-AG/ifc-lite) | comms | 530 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1289 | [appium-mcp](https://github.com/appium/appium-mcp) | other | 526 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1290 | [marionette_mcp](https://github.com/leancodepl/marionette_mcp) | other | 526 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1291 | [thunderbird-mcp](https://github.com/TKasperczyk/thunderbird-mcp) | comms | 517 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1292 | [strava-mcp](https://github.com/r-huijts/strava-mcp) | other | 514 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1293 | [sandbox-mcp](https://github.com/shanselman/sandbox-mcp) | other | 512 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1294 | [mcp-servers-for-revit](https://github.com/mcp-servers-for-revit/mcp-servers-for-revit) | other | 506 | 1 | 3 | 3 | 3 | 5 | 1 | 16 | other |
| 1295 | [vibe-check-mcp-server](https://github.com/PV-Bhat/vibe-check-mcp-server) | other | 505 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1296 | [bambu-printer-mcp](https://github.com/DMontgomery40/bambu-printer-mcp) | other | 499 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1297 | [fxhoudinimcp](https://github.com/healkeiser/fxhoudinimcp) | other | 495 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1298 | [eda-agent](https://github.com/salitronic/eda-agent) | other | 493 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1299 | [flyto-core](https://github.com/flytohub/flyto-core) | other | 484 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1300 | [evmole](https://github.com/cdump/evmole) | other | 479 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1301 | [PublicFreeSuffix](https://github.com/PublicFreeSuffix/PublicFreeSuffix) | other | 465 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1302 | [godot-mcp](https://github.com/tomyud1/godot-mcp) | other | 463 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1303 | [doctor](https://github.com/sisig-ai/doctor) | search | 462 | 1 | 1 | 3 | 2 | 5 | 4 | 16 | below cutoff |
| 1304 | [3dsmax-mcp](https://github.com/cl0nazepamm/3dsmax-mcp) | other | 453 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1305 | [levelrail](https://github.com/glincker/levelrail) | cloud | 448 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1306 | [mcp-email-server](https://github.com/Wh1isper/mcp-email-server) | comms | 446 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1307 | [classifier-dev](https://github.com/mrmps/classifier-dev) | cloud | 443 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1308 | [mcp](https://github.com/mondaycom/mcp) | other | 443 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1309 | [mcp-odoo](https://github.com/erpipe-org/mcp-odoo) | other | 442 | 1 | 5 | 3 | 1 | 5 | 1 | 16 | other |
| 1310 | [edgeone-makers-mcp](https://github.com/TencentEdgeOne/edgeone-makers-mcp) | other | 440 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1311 | [monarch-mcp-server](https://github.com/robcerda/monarch-mcp-server) | other | 438 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1312 | [trading_skills](https://github.com/staskh/trading_skills) | other | 438 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1313 | [DayBee](https://github.com/nexmoe/DayBee) | search | 437 | 1 | 5 | 1 | 5 | 0 | 4 | 16 | below cutoff |
| 1314 | [mcp-server-12306](https://github.com/drfccv/mcp-server-12306) | other | 436 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1315 | [evil-winrm-py](https://github.com/adityatelange/evil-winrm-py) | other | 434 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1316 | [whatsapp-mcp](https://github.com/finereli/whatsapp-mcp) | comms | 430 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1317 | [mcp-server-odoo](https://github.com/ivnvxd/mcp-server-odoo) | other | 425 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1318 | [laradashboard](https://github.com/laradashboard/laradashboard) | other | 421 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1319 | [nanobanana-mcp-server](https://github.com/zhongweili/nanobanana-mcp-server) | other | 421 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1320 | [computer-use-mcp](https://github.com/domdomegg/computer-use-mcp) | other | 418 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1321 | [comfyui-mcp-server](https://github.com/joenorton/comfyui-mcp-server) | other | 414 | 1 | 3 | 1 | 5 | 5 | 1 | 16 | other |
| 1322 | [twitter-mcp](https://github.com/EnesCinr/twitter-mcp) | comms | 413 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1323 | [3d-new-era-ai](https://github.com/3dneweraai/3d-new-era-ai) | other | 412 | 1 | 5 | 3 | 1 | 5 | 1 | 16 | other |
| 1324 | [mcp-server-azure-devops](https://github.com/Tiberriver256/mcp-server-azure-devops) | cloud | 409 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1325 | [mcp_massive](https://github.com/massive-com/mcp_massive) | other | 404 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1326 | [mcp-code-graph](https://github.com/diffbot/mcp-code-graph) | devtools | 402 | 1 | 1 | 1 | 3 | 5 | 5 | 16 | below cutoff |
| 1327 | [xero-mcp-server](https://github.com/XeroAPI/xero-mcp-server) | other | 402 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1328 | [intervals-mcp-server](https://github.com/mvilanova/intervals-mcp-server) | other | 401 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1329 | [applescript-mcp](https://github.com/joshrutkowski/applescript-mcp) | other | 398 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1330 | [overlook](https://github.com/bnlqn/overlook) | other | 397 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1331 | [sec-edgar-mcp](https://github.com/stefanoamorelli/sec-edgar-mcp) | other | 397 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1332 | [StatsPAI](https://github.com/brycewang-stanford/StatsPAI) | other | 397 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1333 | [STS2-Agent](https://github.com/CharTyr/STS2-Agent) | other | 393 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1334 | [whatsapp-mcp](https://github.com/verygoodplugins/whatsapp-mcp) | comms | 391 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1335 | [mikrotik-mcp](https://github.com/wiresage/mikrotik-mcp) | other | 383 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1336 | [evm-mcp-server](https://github.com/mcpdotdirect/evm-mcp-server) | other | 380 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1337 | [reddit-mcp-server](https://github.com/jordanburke/reddit-mcp-server) | comms | 379 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1338 | [yahoo-finance-mcp](https://github.com/Alex2Yang97/yahoo-finance-mcp) | other | 379 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1339 | [hookdeck-cli](https://github.com/hookdeck/hookdeck-cli) | other | 372 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1340 | [localdive](https://github.com/EschatiaLabs/localdive) | other | 372 | 1 | 5 | 3 | 1 | 5 | 1 | 16 | other |
| 1341 | [EDT-MCP](https://github.com/DitriXNew/EDT-MCP) | other | 367 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1342 | [photoshop-python-api-mcp-server](https://github.com/loonghao/photoshop-python-api-mcp-server) | other | 366 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1343 | [boot-ui](https://github.com/jdubois/boot-ui) | other | 365 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1344 | [deepseek-mcp-server](https://github.com/DMontgomery40/deepseek-mcp-server) | other | 365 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1345 | [fl-studio-mcp](https://github.com/karl-andres/fl-studio-mcp) | other | 364 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1346 | [h1-brain](https://github.com/PatrikFehrenbach/h1-brain) | other | 364 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1347 | [doris-mcp-server](https://github.com/apache/doris-mcp-server) | other | 363 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1348 | [daiso-mcp](https://github.com/hmmhmmhm/daiso-mcp) | other | 362 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1349 | [soundbox](https://github.com/mirli-ai/soundbox) | other | 361 | 1 | 5 | 3 | 1 | 5 | 1 | 16 | other |
| 1350 | [hass-mcp](https://github.com/voska/hass-mcp) | other | 353 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1351 | [mcp-server](https://github.com/bitwarden/mcp-server) | other | 353 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1352 | [cheap-ag](https://github.com/muaaz9329/cheap-ag) | other | 351 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1353 | [mac_messages_mcp](https://github.com/carterlasalle/mac_messages_mcp) | comms | 347 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1354 | [Frappe_Assistant_Core](https://github.com/buildswithpaul/Frappe_Assistant_Core) | other | 343 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1355 | [mcp-server-tauri](https://github.com/hypothesi/mcp-server-tauri) | other | 343 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1356 | [kite-mcp-server](https://github.com/zerodha/kite-mcp-server) | other | 342 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1357 | [facebook-ads-library-mcp](https://github.com/proxy-intell/facebook-ads-library-mcp) | other | 341 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1358 | [rabbithole](https://github.com/shlokkhemani/rabbithole) | other | 338 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1359 | [Charles-mcp](https://github.com/heizaheiza/Charles-mcp) | other | 337 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1360 | [mcp-server](https://github.com/volcengine/mcp-server) | other | 336 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1361 | [linux-mcp-server](https://github.com/rhel-lightspeed/linux-mcp-server) | other | 335 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1362 | [WeChat-MCP](https://github.com/BiboyQG/WeChat-MCP) | comms | 335 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1363 | [ConnectChats](https://github.com/ConnectChats/ConnectChats) | comms | 333 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1364 | [BurpMCP-Ultra](https://github.com/Cy-S3c/BurpMCP-Ultra) | other | 331 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1365 | [mcp-neovim-server](https://github.com/bigcodegen/mcp-neovim-server) | other | 325 | 1 | 1 | 5 | 3 | 5 | 1 | 16 | other |
| 1366 | [yt-dlp-mcp](https://github.com/kevinwatt/yt-dlp-mcp) | other | 325 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1367 | [apollo-mcp-server](https://github.com/apollographql/apollo-mcp-server) | other | 323 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1368 | [mcd-cn-assistant](https://github.com/junxchan54-maker/mcd-cn-assistant) | other | 323 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1369 | [DashClaw](https://github.com/ucsandman/DashClaw) | other | 320 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1370 | [adloop](https://github.com/kLOsk/adloop) | comms | 316 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1371 | [wave-mcp](https://github.com/Tencent/wave-mcp) | browser | 316 | 1 | 5 | 1 | 4 | 0 | 5 | 16 | below cutoff |
| 1372 | [mcpsvr](https://github.com/nanbingxyz/mcpsvr) | other | 315 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1373 | [domain-check](https://github.com/saidutt46/domain-check) | other | 314 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1374 | [agentic-tools](https://github.com/meta-quest/agentic-tools) | other | 312 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1375 | [obsidian-mcp](https://github.com/newtype-01/obsidian-mcp) | docs | 309 | 1 | 1 | 1 | 3 | 5 | 5 | 16 | below cutoff |
| 1376 | [three.ws](https://github.com/nirholas/three.ws) | other | 309 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1377 | [servicenow-mcp](https://github.com/echelon-ai-labs/servicenow-mcp) | other | 307 | 1 | 3 | 3 | 3 | 5 | 1 | 16 | other |
| 1378 | [kicad-mcp-pro](https://github.com/oaslananka/kicad-mcp-pro) | other | 306 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1379 | [core](https://github.com/asdecided/core) | other | 304 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1380 | [x-post-reader](https://github.com/escape9th/x-post-reader) | comms | 304 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1381 | [api-agent](https://github.com/agoda-com/api-agent) | other | 302 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1382 | [freecad-addon-robust-mcp-server](https://github.com/spkane/freecad-addon-robust-mcp-server) | other | 302 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1383 | [openmcp](https://github.com/getdatanaut/openmcp) | filesystem | 302 | 1 | 1 | 1 | 4 | 5 | 4 | 16 | below cutoff |
| 1384 | [rust-docs-mcp-server](https://github.com/Govcraft/rust-docs-mcp-server) | docs | 301 | 1 | 1 | 1 | 3 | 5 | 5 | 16 | below cutoff |
| 1385 | [Scan-Spring-GO](https://github.com/sspsec/Scan-Spring-GO) | other | 300 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1386 | [kmsg](https://github.com/channprj/kmsg) | comms | 298 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1387 | [consult7](https://github.com/szeider/consult7) | other | 294 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1388 | [falcon-mcp](https://github.com/CrowdStrike/falcon-mcp) | other | 293 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1389 | [ha-mcp-for-xiaozhi](https://github.com/c1pher-cn/ha-mcp-for-xiaozhi) | other | 292 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1390 | [meGPT](https://github.com/adrianco/meGPT) | other | 291 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1391 | [mcp-for-stata](https://github.com/SepineTam/mcp-for-stata) | other | 290 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1392 | [reddit-research-mcp](https://github.com/dialog-tools/reddit-research-mcp) | comms | 289 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1393 | [mcp-3D-printer-server](https://github.com/DMontgomery40/mcp-3D-printer-server) | other | 286 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1394 | [lightroom-mcp](https://github.com/Automaat/lightroom-mcp) | other | 285 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1395 | [mcp-1c](https://github.com/feenlace/mcp-1c) | other | 282 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1396 | [mcp-dev-latam](https://github.com/codespar/mcp-dev-latam) | comms | 280 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1397 | [yuque-mcp-server](https://github.com/yuque/yuque-mcp-server) | other | 279 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1398 | [codeindex](https://github.com/scheidydude/codeindex) | other | 276 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1399 | [agenticmail](https://github.com/agenticmail/agenticmail) | comms | 273 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1400 | [mcp-echarts](https://github.com/hustcc/mcp-echarts) | other | 272 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1401 | [MacOS-MCP](https://github.com/CursorTouch/MacOS-MCP) | other | 270 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1402 | [mcp-server-typescript](https://github.com/dataforseo/mcp-server-typescript) | other | 269 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1403 | [binary-ninja-headless-mcp](https://github.com/mrphrazer/binary-ninja-headless-mcp) | other | 266 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1404 | [mcp-foundry](https://github.com/microsoft-foundry/mcp-foundry) | cloud | 266 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1405 | [civ6-mcp](https://github.com/lmwilki/civ6-mcp) | other | 265 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1406 | [mcp-redmine](https://github.com/runekaagaard/mcp-redmine) | other | 263 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1407 | [atomic-mail-agentic](https://github.com/Atomic-Mail/atomic-mail-agentic) | comms | 261 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1408 | [mcp-arr](https://github.com/aplaceforallmystuff/mcp-arr) | other | 260 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1409 | [Equibles](https://github.com/daniel3303/Equibles) | cloud | 258 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1410 | [live-coding-music-mcp](https://github.com/williamzujkowski/live-coding-music-mcp) | other | 256 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1411 | [MCP-Defender](https://github.com/MCP-Defender/MCP-Defender) | other | 255 | 1 | 3 | 1 | 5 | 5 | 1 | 16 | other |
| 1412 | [agentcad](https://github.com/jdilla1277/agentcad) | other | 254 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1413 | [homelab-monitor](https://github.com/SikamikanikoBG/homelab-monitor) | cloud | 252 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1414 | [itasca-mcp](https://github.com/yusong652/itasca-mcp) | other | 252 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1415 | [mcp_chatbot](https://github.com/keli-wen/mcp_chatbot) | devtools | 252 | 1 | 1 | 1 | 3 | 5 | 5 | 16 | below cutoff |
| 1416 | [mcp-victoriametrics](https://github.com/VictoriaMetrics/mcp-victoriametrics) | other | 252 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1417 | [tripo-mcp](https://github.com/Tripo-Developer/tripo-mcp) | other | 252 | 1 | 1 | 5 | 3 | 5 | 1 | 16 | other |
| 1418 | [altium-mcp](https://github.com/coffeenmusic/altium-mcp) | other | 251 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1419 | [mcp-server-apple-events](https://github.com/FradSer/mcp-server-apple-events) | other | 249 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1420 | [scholar-search-mcp](https://github.com/Silung/scholar-search-mcp) | search | 249 | 1 | 3 | 1 | 2 | 5 | 4 | 16 | below cutoff |
| 1421 | [sample-serverless-mcp-servers/stateful-mcp-on-ecs-nodejs](https://github.com/aws-samples/sample-serverless-mcp-servers) | cloud | 248 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1422 | [sample-serverless-mcp-servers/stateful-mcp-on-ecs-python](https://github.com/aws-samples/sample-serverless-mcp-servers) | cloud | 248 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1423 | [sample-serverless-mcp-servers/stateless-mcp-on-ecs-nodejs](https://github.com/aws-samples/sample-serverless-mcp-servers) | cloud | 248 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1424 | [sample-serverless-mcp-servers/stateless-mcp-on-lambda-nodejs](https://github.com/aws-samples/sample-serverless-mcp-servers) | cloud | 248 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1425 | [sample-serverless-mcp-servers/stateless-mcp-on-lambda-python](https://github.com/aws-samples/sample-serverless-mcp-servers) | cloud | 248 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1426 | [traxagent-claude-plugin](https://github.com/ccarter01011/traxagent-claude-plugin) | other | 248 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1427 | [ZotSeek](https://github.com/introfini/ZotSeek) | search | 248 | 1 | 5 | 1 | 5 | 0 | 4 | 16 | below cutoff |
| 1428 | [akshare-one-mcp](https://github.com/zwldarren/akshare-one-mcp) | other | 247 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1429 | [antd-components-mcp](https://github.com/zhixiaoqiang/antd-components-mcp) | other | 247 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1430 | [flameox](https://github.com/morluto/flameox) | other | 244 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1431 | [facebook-mcp-server](https://github.com/HagaiHen/facebook-mcp-server) | other | 242 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1432 | [burp-mcp-agents](https://github.com/six2dez/burp-mcp-agents) | other | 239 | 1 | 3 | 1 | 5 | 5 | 1 | 16 | other |
| 1433 | [Windows-MCP.Net](https://github.com/shuyu-labs/Windows-MCP.Net) | other | 239 | 1 | 1 | 3 | 5 | 5 | 1 | 16 | other |
| 1434 | [mcp-server-commands](https://github.com/g0t4/mcp-server-commands) | other | 238 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1435 | [OpenWorkProof](https://github.com/dengyier/OpenWorkProof) | other | 237 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1436 | [mermaid-mcp-server](https://github.com/peng-shawn/mermaid-mcp-server) | other | 234 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1437 | [reqable-mcp](https://github.com/ElonJask/reqable-mcp) | other | 232 | 1 | 3 | 1 | 5 | 5 | 1 | 16 | other |
| 1438 | [alpha_vantage_mcp](https://github.com/alphavantage/alpha_vantage_mcp) | other | 231 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1439 | [design-systems-mcp](https://github.com/southleft/design-systems-mcp) | other | 231 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1440 | [interactive-brokers-mcp](https://github.com/code-rabi/interactive-brokers-mcp) | other | 230 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1441 | [Embody](https://github.com/dylanroscover/Embody) | other | 229 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1442 | [UnrealMotionGraphicsMCP](https://github.com/winyunq/UnrealMotionGraphicsMCP) | other | 229 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1443 | [linkedin-mcp-server](https://github.com/eliasbiondo/linkedin-mcp-server) | comms | 228 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1444 | [catia-v5-mcp-server](https://github.com/daiemon12/catia-v5-mcp-server) | other | 227 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1445 | [chiasmus](https://github.com/yogthos/chiasmus) | other | 226 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1446 | [claude-mermaid](https://github.com/veelenga/claude-mermaid) | other | 225 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1447 | [autopilot-jobhunt](https://github.com/tarunlnmiit/autopilot-jobhunt) | comms | 221 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1448 | [mcp-abap-abap-adt-api](https://github.com/mario-andreschak/mcp-abap-abap-adt-api) | other | 221 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1449 | [aleph](https://github.com/Hmbown/aleph) | search | 219 | 1 | 3 | 1 | 2 | 5 | 4 | 16 | below cutoff |
| 1450 | [NX_MCP](https://github.com/DreamEnding/NX_MCP) | other | 219 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1451 | [rmcp](https://github.com/finite-sample/rmcp) | other | 218 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1452 | [ig-mcp](https://github.com/jlbadano/ig-mcp) | other | 217 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1453 | [google-workspace-mcp](https://github.com/aaronsb/google-workspace-mcp) | comms | 216 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1454 | [task-orchestrator](https://github.com/jpicklyk/task-orchestrator) | other | 216 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1455 | [agent-iphone](https://github.com/minpeter/agent-iphone) | other | 215 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1456 | [labwired-core](https://github.com/w1ne/labwired-core) | other | 215 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1457 | [tiktok-mcp](https://github.com/Seym0n/tiktok-mcp) | other | 215 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1458 | [yfinance-mcp](https://github.com/narumiruna/yfinance-mcp) | other | 214 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1459 | [mcp-server-deep-research](https://github.com/reading-plus-ai/mcp-server-deep-research) | search | 213 | 1 | 1 | 3 | 2 | 5 | 4 | 16 | below cutoff |
| 1460 | [oh-my-cassette](https://github.com/Cassette-Editor/oh-my-cassette) | other | 213 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1461 | [gis-mcp](https://github.com/mahdin75/gis-mcp) | other | 212 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1462 | [quarkus-mcp-server](https://github.com/quarkiverse/quarkus-mcp-server) | other | 209 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1463 | [cms-harness](https://github.com/Michaelzhao9/cms-harness) | other | 207 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1464 | [mcp](https://github.com/mdn/mcp) | other | 207 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1465 | [flstudio-mcp](https://github.com/rosasynthesiz/flstudio-mcp) | other | 205 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1466 | [mcp_forge](https://github.com/mlzoo/mcp_forge) | other | 205 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1467 | [eplan-mcp](https://github.com/Canary-ECAD/eplan-mcp) | other | 204 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1468 | [godot-mcp](https://github.com/satelliteoflove/godot-mcp) | other | 203 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1469 | [betterlytics](https://github.com/betterlytics/betterlytics) | cloud | 202 | 1 | 5 | 1 | 1 | 5 | 3 | 16 | below cutoff |
| 1470 | [build123d-mcp](https://github.com/pzfreo/build123d-mcp) | other | 202 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1471 | [piyaz](https://github.com/FrkAk/piyaz) | other | 202 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1472 | [wanderlog-mcp](https://github.com/shaikhspeare/wanderlog-mcp) | other | 202 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1473 | [QuDAG](https://github.com/ruvnet/QuDAG) | other | 200 | 1 | 5 | 1 | 3 | 5 | 1 | 16 | other |
| 1474 | [salt.md](https://github.com/saltmd/salt.md) | database | 198 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1475 | [alibabacloud-devops-mcp-server](https://github.com/aliyun/alibabacloud-devops-mcp-server) | cloud | 194 | 0 | 5 | 1 | 2 | 5 | 3 | 16 | below cutoff |
| 1476 | [k8s-mcp-server](https://github.com/reza-gholizade/k8s-mcp-server) | cloud | 192 | 0 | 5 | 1 | 2 | 5 | 3 | 16 | below cutoff |
| 1477 | [playwright-plus-python-mcp](https://github.com/blackwhite084/playwright-plus-python-mcp) | browser | 187 | 0 | 1 | 1 | 4 | 5 | 5 | 16 | below cutoff |
| 1478 | [mcp-rubber-duck](https://github.com/nesquikm/mcp-rubber-duck) | search | 185 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1479 | [Benzi](https://github.com/oooscoos/Benzi) | devtools | 181 | 0 | 5 | 1 | 5 | 0 | 5 | 16 | below cutoff |
| 1480 | [mcp-server-duckdb](https://github.com/ktanaka101/mcp-server-duckdb) | database | 178 | 0 | 1 | 1 | 5 | 5 | 4 | 16 | below cutoff |
| 1481 | [digikala-mcp](https://github.com/mmdju/digikala-mcp) | search | 175 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1482 | [mongo-mcp](https://github.com/QuantGeekDev/mongo-mcp) | database | 175 | 0 | 1 | 3 | 3 | 5 | 4 | 16 | below cutoff |
| 1483 | [web3-research-mcp](https://github.com/aaronjmars/web3-research-mcp) | search | 174 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1484 | [excalidraw-architect-mcp](https://github.com/BV-Venky/excalidraw-architect-mcp) | memory | 166 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1485 | [mcp-read-website-fast](https://github.com/just-every/mcp-read-website-fast) | search | 164 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1486 | [All-In-One-Free-SEO-Tool](https://github.com/IamRamgarhia/All-In-One-Free-SEO-Tool) | search | 162 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1487 | [tamio](https://github.com/missuo/tamio) | cloud | 160 | 0 | 5 | 1 | 2 | 5 | 3 | 16 | below cutoff |
| 1488 | [prometheus-mcp](https://github.com/prometheus/prometheus-mcp) | cloud | 159 | 0 | 5 | 1 | 2 | 5 | 3 | 16 | below cutoff |
| 1489 | [mcpsurfr](https://github.com/nkapila6/mcpsurfr) | search | 153 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1490 | [mcp-k8s](https://github.com/silenceper/mcp-k8s) | cloud | 152 | 0 | 5 | 1 | 2 | 5 | 3 | 16 | below cutoff |
| 1491 | [perplexity-webui-scraper](https://github.com/henrique-coder/perplexity-webui-scraper) | search | 151 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1492 | [atlas](https://github.com/bloodfeast/atlas) | memory | 150 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1493 | [mcp-video-analyzer](https://github.com/guimatheus92/mcp-video-analyzer) | filesystem | 150 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1494 | [design-os-3d-blender](https://github.com/jangtrinh/design-os-3d-blender) | docs | 149 | 0 | 5 | 1 | 5 | 0 | 5 | 16 | below cutoff |
| 1495 | [frankensonos](https://github.com/Dicklesworthstone/frankensonos) | memory | 145 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1496 | [RivalSearchMCP](https://github.com/damionrashford/RivalSearchMCP) | search | 143 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1497 | [project-orchestrator](https://github.com/this-rs/project-orchestrator) | memory | 141 | 0 | 5 | 1 | 4 | 2 | 4 | 16 | below cutoff |
| 1498 | [alibaba-cloud-ops-mcp-server](https://github.com/aliyun/alibaba-cloud-ops-mcp-server) | cloud | 139 | 0 | 5 | 1 | 2 | 5 | 3 | 16 | below cutoff |
| 1499 | [brave-search-mcp](https://github.com/mikechao/brave-search-mcp) | search | 134 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1500 | [mcp-server-bigquery](https://github.com/LucasHild/mcp-server-bigquery) | database | 129 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1501 | [kingdee-k3cloud-mcp](https://github.com/adamzhang1987/kingdee-k3cloud-mcp) | cloud | 121 | 0 | 5 | 1 | 2 | 5 | 3 | 16 | below cutoff |
| 1502 | [cloud-harness-mcp](https://github.com/bestagentkits/cloud-harness-mcp) | cloud | 120 | 0 | 5 | 1 | 2 | 5 | 3 | 16 | below cutoff |
| 1503 | [deep-research-mcp](https://github.com/pminervini/deep-research-mcp) | search | 120 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1504 | [academic-search-mcp-server](https://github.com/afrise/academic-search-mcp-server) | search | 119 | 0 | 1 | 1 | 5 | 5 | 4 | 16 | below cutoff |
| 1505 | [mcp-abap-adt](https://github.com/fr0ster/mcp-abap-adt) | cloud | 117 | 0 | 5 | 1 | 2 | 5 | 3 | 16 | below cutoff |
| 1506 | [aliangboard](https://github.com/aliang-one/aliangboard) | cloud | 116 | 0 | 5 | 1 | 2 | 5 | 3 | 16 | below cutoff |
| 1507 | [dynoxide](https://github.com/nubo-db/dynoxide) | database | 112 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1508 | [mem0-mcp-selfhosted](https://github.com/elvismdev/mem0-mcp-selfhosted) | memory | 112 | 0 | 3 | 3 | 1 | 5 | 4 | 16 | below cutoff |
| 1509 | [sp500-mcp-server](https://github.com/zhensherlock/sp500-mcp-server) | database | 110 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1510 | [embody](https://github.com/LambdaTest/embody) | cloud | 108 | 0 | 5 | 1 | 2 | 5 | 3 | 16 | below cutoff |
| 1511 | [ops-codegraph-tool](https://github.com/optave/ops-codegraph-tool) | search | 108 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1512 | [alza-mcp-community](https://github.com/lukabudik/alza-mcp-community) | search | 107 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1513 | [vscode-mcp](https://github.com/tjx666/vscode-mcp) | devtools | 107 | 0 | 5 | 1 | 5 | 0 | 5 | 16 | below cutoff |
| 1514 | [Train-in-Silence](https://github.com/hlpun/Train-in-Silence) | cloud | 104 | 0 | 5 | 1 | 2 | 5 | 3 | 16 | below cutoff |
| 1515 | [repo-context-mcp](https://github.com/nduc99911/repo-context-mcp) | search | 102 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1516 | [DBPilot](https://github.com/SkyChenSky/DBPilot) | database | 101 | 0 | 5 | 1 | 1 | 5 | 4 | 16 | below cutoff |
| 1517 | [docker-android](https://github.com/budtmo/docker-android) | cloud | 16,312 | 4 | 5 | 1 | 2 | 0 | 3 | 15 | below cutoff |
| 1518 | [mcptools](https://github.com/f/mcptools) | other | 1,638 | 2 | 3 | 1 | 3 | 5 | 1 | 15 | other |
| 1519 | [mcp-language-server](https://github.com/isaacphi/mcp-language-server) | other | 1,630 | 2 | 3 | 1 | 3 | 5 | 1 | 15 | other |
| 1520 | [heym](https://github.com/heymrun/heym) | cloud | 1,537 | 2 | 5 | 1 | 2 | 2 | 3 | 15 | below cutoff |
| 1521 | [kanzo](https://github.com/emanuele-em/kanzo) | other | 1,498 | 2 | 5 | 1 | 1 | 5 | 1 | 15 | other |
| 1522 | [MTools](https://github.com/HG-ha/MTools) | other | 1,406 | 2 | 5 | 1 | 1 | 5 | 1 | 15 | other |
| 1523 | [mcp-cli](https://github.com/philschmid/mcp-cli) | other | 1,301 | 2 | 3 | 1 | 3 | 5 | 1 | 15 | other |
| 1524 | [agentrq](https://github.com/agentrq/agentrq) | other | 1,214 | 2 | 5 | 1 | 1 | 5 | 1 | 15 | other |
| 1525 | [ai-trader](https://github.com/whchien/ai-trader) | other | 1,150 | 2 | 3 | 1 | 3 | 5 | 1 | 15 | other |
| 1526 | [Pixelle-MCP](https://github.com/ATH-MaaS/Pixelle-MCP) | other | 1,134 | 2 | 3 | 1 | 3 | 5 | 1 | 15 | other |
| 1527 | [after-effects-mcp](https://github.com/DaxPerera/after-effects-mcp) | other | 1,037 | 2 | 3 | 1 | 3 | 5 | 1 | 15 | other |
| 1528 | [ollama-mcp-bridge](https://github.com/patruff/ollama-mcp-bridge) | other | 984 | 2 | 1 | 1 | 5 | 5 | 1 | 15 | other |
| 1529 | [nuxt-mcp-dev](https://github.com/antfu/nuxt-mcp-dev) | other | 915 | 2 | 3 | 1 | 3 | 5 | 1 | 15 | other |
| 1530 | [MCP-Kali-Server](https://github.com/Wh0am123/MCP-Kali-Server) | other | 901 | 2 | 3 | 1 | 3 | 5 | 1 | 15 | other |
| 1531 | [metatrader-mcp-server](https://github.com/ariadng/metatrader-mcp-server) | other | 882 | 2 | 3 | 1 | 3 | 5 | 1 | 15 | other |
| 1532 | [FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | other | 881 | 2 | 5 | 1 | 1 | 5 | 1 | 15 | other |
| 1533 | [server](https://github.com/php-mcp/server) | other | 880 | 2 | 1 | 3 | 3 | 5 | 1 | 15 | other |
| 1534 | [sonarqube-mcp-server](https://github.com/SonarSource/sonarqube-mcp-server) | other | 703 | 1 | 5 | 5 | 3 | 0 | 1 | 15 | other |
| 1535 | [google-search](https://github.com/web-agent-master/google-search) | browser | 631 | 1 | 1 | 3 | 5 | 0 | 5 | 15 | below cutoff |
| 1536 | [docker-mcp](https://github.com/QuantGeekDev/docker-mcp) | cloud | 504 | 1 | 1 | 3 | 2 | 5 | 3 | 15 | below cutoff |
| 1537 | [atlas-mcp-server](https://github.com/cyanheads/atlas-mcp-server) | database | 483 | 1 | 1 | 1 | 3 | 5 | 4 | 15 | below cutoff |
| 1538 | [ida-multi-mcp](https://github.com/MeroZemory/ida-multi-mcp) | devtools | 482 | 1 | 5 | 1 | 3 | 0 | 5 | 15 | below cutoff |
| 1539 | [gk-cli](https://github.com/gitkraken/gk-cli) | docs | 472 | 1 | 5 | 1 | 3 | 0 | 5 | 15 | below cutoff |
| 1540 | [mcp](https://github.com/Dokploy/mcp) | other | 457 | 1 | 5 | 5 | 3 | 0 | 1 | 15 | other |
| 1541 | [mcp-server-macos-use](https://github.com/mediar-ai/mcp-server-macos-use) | other | 365 | 1 | 5 | 3 | 3 | 2 | 1 | 15 | other |
| 1542 | [code-sandbox-mcp](https://github.com/Automata-Labs-team/code-sandbox-mcp) | cloud | 329 | 1 | 1 | 3 | 2 | 5 | 3 | 15 | below cutoff |
| 1543 | [YourMemory](https://github.com/sachitrafa/YourMemory) | memory | 279 | 1 | 5 | 1 | 4 | 0 | 4 | 15 | below cutoff |
| 1544 | [dutis](https://github.com/tsonglew/dutis) | filesystem | 265 | 1 | 5 | 1 | 4 | 0 | 4 | 15 | below cutoff |
| 1545 | [cachebro](https://github.com/glommer/cachebro) | filesystem | 221 | 1 | 3 | 1 | 1 | 5 | 4 | 15 | below cutoff |
| 1546 | [mcp-server-starrocks](https://github.com/StarRocks/mcp-server-starrocks) | other | 199 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1547 | [mcp-server-siri-shortcuts](https://github.com/dvcrn/mcp-server-siri-shortcuts) | other | 198 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1548 | [quarkus-mcp-server-examples](https://github.com/quarkiverse/quarkus-mcp-server-examples) | other | 197 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1549 | [ZeroSlop](https://github.com/manavmishra/ZeroSlop) | other | 197 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1550 | [deliberation](https://github.com/antonbabenko/deliberation) | other | 196 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1551 | [mesh-api](https://github.com/mr-tbot/mesh-api) | comms | 193 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1552 | [mesh2cad](https://github.com/emirmrkaljevic/mesh2cad) | other | 193 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1553 | [wpsnote-skills](https://github.com/wpsnote/wpsnote-skills) | other | 193 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1554 | [code-assistant](https://github.com/stippi/code-assistant) | other | 192 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1555 | [raindrop-mcp](https://github.com/adeze/raindrop-mcp) | other | 192 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1556 | [content-core](https://github.com/lfnovo/content-core) | other | 191 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1557 | [math-mcp](https://github.com/EthanHenrickson/math-mcp) | other | 191 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1558 | [openscad-mcp](https://github.com/RobertCoop/openscad-mcp) | other | 191 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1559 | [ida-mcp-server-plugin](https://github.com/taida957789/ida-mcp-server-plugin) | devtools | 190 | 0 | 1 | 1 | 3 | 5 | 5 | 15 | below cutoff |
| 1560 | [x-use](https://github.com/ihuzaifashoukat/x-use) | comms | 190 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1561 | [google-slides-mcp](https://github.com/matteoantoci/google-slides-mcp) | other | 189 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1562 | [mcp-solver](https://github.com/szeider/mcp-solver) | other | 189 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1563 | [discord-mcp](https://github.com/cappyeo/discord-mcp) | comms | 188 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1564 | [ai-rulez](https://github.com/Goldziher/ai-rulez) | other | 187 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1565 | [fcp-mcp-server](https://github.com/DareDev256/fcp-mcp-server) | other | 187 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1566 | [mcp-access-point](https://github.com/sxhxliang/mcp-access-point) | other | 187 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1567 | [d365fo-mcp-server](https://github.com/dynamics365ninja/d365fo-mcp-server) | other | 185 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1568 | [email-mcp](https://github.com/codefuturist/email-mcp) | comms | 184 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1569 | [mcp](https://github.com/hostinger/mcp) | other | 184 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1570 | [comet-mcp](https://github.com/hanzili/comet-mcp) | browser | 183 | 0 | 3 | 1 | 1 | 5 | 5 | 15 | below cutoff |
| 1571 | [mcp-server-apache-airflow](https://github.com/yangkyeongmo/mcp-server-apache-airflow) | other | 183 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1572 | [reins](https://github.com/V-T-V/reins) | other | 183 | 0 | 5 | 3 | 1 | 5 | 1 | 15 | other |
| 1573 | [slack-skills-plugin](https://github.com/slackapi/slack-skills-plugin) | comms | 183 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1574 | [vivado-mcp](https://github.com/mapleleavessssssss-wq/vivado-mcp) | other | 183 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1575 | [onedrive-cli](https://github.com/lionello/onedrive-cli) | other | 181 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1576 | [jmap-mcp](https://github.com/wyattjoh/jmap-mcp) | comms | 180 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1577 | [computer-control-mcp](https://github.com/AB498/computer-control-mcp) | other | 179 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1578 | [mcp_server_exe](https://github.com/shadowcz007/mcp_server_exe) | filesystem | 179 | 0 | 1 | 1 | 4 | 5 | 4 | 15 | below cutoff |
| 1579 | [swarmcns](https://github.com/swarmcns/swarmcns) | memory | 179 | 0 | 5 | 1 | 5 | 0 | 4 | 15 | below cutoff |
| 1580 | [joplin-mcp](https://github.com/alondmnt/joplin-mcp) | other | 178 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1581 | [mcp-musescore](https://github.com/ghchen99/mcp-musescore) | other | 177 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1582 | [paiml-mcp-agent-toolkit](https://github.com/paiml/paiml-mcp-agent-toolkit) | other | 176 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1583 | [ynab-mcp-server](https://github.com/calebl/ynab-mcp-server) | cloud | 176 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1584 | [ZhiMing](https://github.com/stanGSA/ZhiMing) | other | 175 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1585 | [toolhive-studio](https://github.com/stacklok/toolhive-studio) | other | 174 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1586 | [forgejo-mcp](https://github.com/goern/forgejo-mcp) | other | 173 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1587 | [gum](https://github.com/ehmo/gum) | other | 173 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1588 | [opencode-morph-fast-apply](https://github.com/JRedeker/opencode-morph-fast-apply) | other | 173 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1589 | [logic-pro-mcp](https://github.com/koltyj/logic-pro-mcp) | other | 172 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1590 | [mockd](https://github.com/getmockd/mockd) | other | 172 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1591 | [Audacity-MCP](https://github.com/xDarkzx/Audacity-MCP) | other | 171 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1592 | [caido-mcp-server](https://github.com/c0tton-fluff/caido-mcp-server) | other | 171 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1593 | [codesys-mcp-toolkit](https://github.com/johannesPettersson80/codesys-mcp-toolkit) | other | 170 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1594 | [plex-mcp-server](https://github.com/vladimir-tutin/plex-mcp-server) | other | 170 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1595 | [mcp](https://github.com/nitrosend/mcp) | other | 169 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1596 | [mcp-server-salesforce](https://github.com/tsmztech/mcp-server-salesforce) | other | 168 | 0 | 5 | 3 | 1 | 5 | 1 | 15 | other |
| 1597 | [reddit-mcp-server](https://github.com/eliasbiondo/reddit-mcp-server) | comms | 168 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1598 | [proxmox-mcp-server](https://github.com/ry-ops/proxmox-mcp-server) | other | 167 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1599 | [roblox-dev-skill](https://github.com/MSayib/roblox-dev-skill) | other | 167 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1600 | [solana-mcp](https://github.com/sendaifun/solana-mcp) | devtools | 167 | 0 | 1 | 1 | 3 | 5 | 5 | 15 | below cutoff |
| 1601 | [SwiftMCP](https://github.com/Cocoanetics/SwiftMCP) | other | 167 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1602 | [tia-portal-mcp](https://github.com/Czarnak/tia-portal-mcp) | other | 167 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1603 | [KingdeeMCP](https://github.com/WaHaiLong/KingdeeMCP) | other | 166 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1604 | [spotinfo](https://github.com/alexei-led/spotinfo) | cloud | 166 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1605 | [china-travel-kit](https://github.com/tczyliu/china-travel-kit) | other | 165 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1606 | [sample-aws-pricing-calculator-mcp](https://github.com/aws-samples/sample-aws-pricing-calculator-mcp) | cloud | 165 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1607 | [tiaportal-mcp](https://github.com/heilingbrunner/tiaportal-mcp) | other | 164 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1608 | [halfsize](https://github.com/YKLovePython/halfsize) | comms | 162 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1609 | [mcp.science](https://github.com/pathintegral-institute/mcp.science) | search | 162 | 0 | 3 | 1 | 2 | 5 | 4 | 15 | below cutoff |
| 1610 | [blender-mcp-bridge](https://github.com/seehiong/blender-mcp-bridge) | other | 161 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1611 | [fusion360-mcp-server](https://github.com/faust-machines/fusion360-mcp-server) | other | 161 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1612 | [logfire-mcp](https://github.com/pydantic/logfire-mcp) | other | 161 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1613 | [mcp-server-calculator](https://github.com/githejie/mcp-server-calculator) | other | 161 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1614 | [tailscale-mcp](https://github.com/HexSleeves/tailscale-mcp) | other | 161 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1615 | [eion](https://github.com/eiondb/eion) | memory | 160 | 0 | 1 | 1 | 4 | 5 | 4 | 15 | below cutoff |
| 1616 | [mazzap](https://github.com/zymazza/mazzap) | other | 160 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1617 | [AdobePremiereProMCP](https://github.com/ayushozha/AdobePremiereProMCP) | other | 158 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1618 | [claudit](https://github.com/marchev/claudit) | search | 158 | 0 | 3 | 1 | 2 | 5 | 4 | 15 | below cutoff |
| 1619 | [pocketbase-mcp](https://github.com/mrwyndham/pocketbase-mcp) | other | 158 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1620 | [Reaper-MCP](https://github.com/xDarkzx/Reaper-MCP) | other | 158 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1621 | [MediaWiki-MCP-Server](https://github.com/ProfessionalWiki/MediaWiki-MCP-Server) | other | 156 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1622 | [pipecat-mcp-server](https://github.com/pipecat-ai/pipecat-mcp-server) | other | 156 | 0 | 3 | 3 | 3 | 5 | 1 | 15 | other |
| 1623 | [antigravity-mcp](https://github.com/PyModel/antigravity-mcp) | other | 155 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1624 | [aws-lambda-mcp-cookbook](https://github.com/ran-isenberg/aws-lambda-mcp-cookbook) | cloud | 155 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1625 | [editor-mcp-server](https://github.com/playcanvas/editor-mcp-server) | other | 154 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1626 | [purffle-shorts](https://github.com/Chamanrajragu/purffle-shorts) | comms | 154 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1627 | [teams-mcp](https://github.com/floriscornel/teams-mcp) | comms | 154 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1628 | [unreal-mcp](https://github.com/GenOrca/unreal-mcp) | other | 154 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1629 | [applemusic-mcp](https://github.com/epheterson/applemusic-mcp) | other | 153 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1630 | [bloodhound_mcp](https://github.com/mwnickerson/bloodhound_mcp) | other | 153 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1631 | [lanhu-mcp](https://github.com/MrDgbot/lanhu-mcp) | other | 153 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1632 | [mcp-sap-gui](https://github.com/mario-andreschak/mcp-sap-gui) | other | 153 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1633 | [threejs-devtools-mcp](https://github.com/DmitriyGolub/threejs-devtools-mcp) | other | 153 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1634 | [jmcomic-ai](https://github.com/hect0x7/jmcomic-ai) | other | 151 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1635 | [mcp-linear](https://github.com/tacticlaunch/mcp-linear) | comms | 151 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1636 | [tapir-archicad-MCP](https://github.com/SzamosiMate/tapir-archicad-MCP) | other | 151 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1637 | [Claireon](https://github.com/believer-oss/Claireon) | other | 150 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1638 | [Financial-Modeling-Prep-MCP-Server](https://github.com/imbenrabi/Financial-Modeling-Prep-MCP-Server) | other | 150 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1639 | [npmscan-mcp-plugin](https://github.com/salemalem/npmscan-mcp-plugin) | other | 150 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1640 | [ask-user-questions-mcp](https://github.com/paulp-o/ask-user-questions-mcp) | other | 149 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1641 | [Super-Productivity-MCP](https://github.com/b0x42/Super-Productivity-MCP) | other | 149 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1642 | [mitmproxy-mcp](https://github.com/snapspecter/mitmproxy-mcp) | other | 148 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1643 | [totem](https://github.com/thebriangao/totem) | other | 148 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1644 | [goku](https://github.com/jcaromiq/goku) | other | 146 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1645 | [mekiki](https://github.com/sahenjp/mekiki) | other | 145 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1646 | [powerpoint](https://github.com/supercurses/powerpoint) | docs | 145 | 0 | 1 | 1 | 3 | 5 | 5 | 15 | below cutoff |
| 1647 | [aec-model-bridge](https://github.com/Sam-AEC/aec-model-bridge) | other | 144 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1648 | [edgeCore](https://github.com/anviod/edgeCore) | other | 144 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1649 | [fhir-mcp-server](https://github.com/wso2/fhir-mcp-server) | other | 144 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1650 | [mcp-servers/AUTOTASK](https://github.com/kaseya/mcp-servers) | other | 144 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1651 | [mcp-servers/ITGLUE](https://github.com/kaseya/mcp-servers) | other | 144 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1652 | [mcp-servers/RMM](https://github.com/kaseya/mcp-servers) | other | 144 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1653 | [rail](https://github.com/vitosans/rail) | comms | 144 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1654 | [tally-mcp-server](https://github.com/dhananjay1405/tally-mcp-server) | other | 144 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1655 | [codex-castor](https://github.com/JAY201368/codex-castor) | other | 142 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1656 | [golemui](https://github.com/golemui/golemui) | other | 142 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1657 | [mcp-server-datadog](https://github.com/winor30/mcp-server-datadog) | cloud | 142 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1658 | [reaper-mcp](https://github.com/TwelveTake-Studios/reaper-mcp) | other | 142 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1659 | [remnux-mcp-server](https://github.com/REMnux/remnux-mcp-server) | other | 142 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1660 | [second-brain-mcp](https://github.com/YudiG12/second-brain-mcp) | cloud | 142 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1661 | [shellward](https://github.com/jnMetaCode/shellward) | other | 142 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1662 | [SolidworksMCP-python](https://github.com/andrewbartels1/SolidworksMCP-python) | other | 142 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1663 | [cli-microsoft365-mcp-server](https://github.com/pnp/cli-microsoft365-mcp-server) | other | 141 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1664 | [graphiti-mcp-server](https://github.com/gifflet/graphiti-mcp-server) | memory | 141 | 0 | 1 | 1 | 4 | 5 | 4 | 15 | below cutoff |
| 1665 | [Hirepanel](https://github.com/punit2911/Hirepanel) | comms | 141 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1666 | [mcp-watch](https://github.com/kapilduraphe/mcp-watch) | other | 140 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1667 | [radar-cnpj-mcp](https://github.com/wendersoon/radar-cnpj-mcp) | other | 140 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1668 | [sparql-llm](https://github.com/sib-swiss/sparql-llm) | other | 140 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1669 | [llm-router](https://github.com/ypollak2/llm-router) | other | 139 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1670 | [reaper-mcp-server](https://github.com/dschuler36/reaper-mcp-server) | other | 139 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1671 | [amap-mcp-server](https://github.com/sugarforever/amap-mcp-server) | other | 138 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1672 | [discogs-mcp-server](https://github.com/cswkim/discogs-mcp-server) | other | 138 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1673 | [whatsapp-claude-plugin](https://github.com/Rich627/whatsapp-claude-plugin) | comms | 137 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1674 | [atomic-red-team-mcp](https://github.com/cyberbuff/atomic-red-team-mcp) | other | 136 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1675 | [fred-mcp-server](https://github.com/stefanoamorelli/fred-mcp-server) | other | 136 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1676 | [luxalgo-mcp-server](https://github.com/LuxAlgo/luxalgo-mcp-server) | other | 136 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1677 | [signoz-mcp-server](https://github.com/SigNoz/signoz-mcp-server) | other | 136 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1678 | [sysplant](https://github.com/x42en/sysplant) | other | 136 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1679 | [blockbench-mcp](https://github.com/sosadly/blockbench-mcp) | other | 135 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1680 | [mcp-evals](https://github.com/mclenhard/mcp-evals) | devtools | 135 | 0 | 1 | 1 | 3 | 5 | 5 | 15 | below cutoff |
| 1681 | [Seeder](https://github.com/danielsyauqi/Seeder) | cloud | 135 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1682 | [vibes-plug](https://github.com/roedyrustam/vibes-plug) | other | 135 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1683 | [mcp-explorer](https://github.com/simonw/mcp-explorer) | other | 134 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1684 | [capcut-ai-editor](https://github.com/mrbuslov/capcut-ai-editor) | other | 133 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1685 | [fitter](https://github.com/PxyUp/fitter) | other | 133 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1686 | [mail-mcp](https://github.com/tecnologicachile/mail-mcp) | comms | 131 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1687 | [MCP-searxng](https://github.com/SecretiveShell/MCP-searxng) | search | 131 | 0 | 3 | 1 | 2 | 5 | 4 | 15 | below cutoff |
| 1688 | [p4mcp-server](https://github.com/perforce/p4mcp-server) | other | 131 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1689 | [rust-analyzer-mcp](https://github.com/zeenix/rust-analyzer-mcp) | other | 131 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1690 | [z-image-studio](https://github.com/iconben/z-image-studio) | other | 131 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1691 | [emacs-mcp-server](https://github.com/rhblind/emacs-mcp-server) | other | 130 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1692 | [dart-mcp-server](https://github.com/its-dart/dart-mcp-server) | other | 129 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1693 | [powerbi-mcp](https://github.com/sulaiman013/powerbi-mcp) | other | 129 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1694 | [summer](https://github.com/SummerEngine/summer) | other | 129 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1695 | [coros-mcp](https://github.com/cygnusb/coros-mcp) | other | 128 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1696 | [kodit](https://github.com/helixml/kodit) | other | 128 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1697 | [mcp-picnic](https://github.com/ivo-toby/mcp-picnic) | other | 128 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1698 | [mcp-server](https://github.com/InterviewReady/mcp-server) | other | 128 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1699 | [sunnymcptool](https://github.com/a121400/sunnymcptool) | other | 127 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1700 | [yandex-tracker-mcp](https://github.com/aikts/yandex-tracker-mcp) | other | 127 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1701 | [a-share-mcp](https://github.com/kevinke1203/a-share-mcp) | other | 126 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1702 | [blender-open-mcp](https://github.com/dhakalnirajan/blender-open-mcp) | other | 126 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1703 | [action_mcp](https://github.com/seuros/action_mcp) | other | 125 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1704 | [cybersec-toolkit](https://github.com/26zl/cybersec-toolkit) | comms | 125 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1705 | [deepl-mcp-server](https://github.com/DeepL/deepl-mcp-server) | other | 125 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1706 | [livetennisapi-mcp](https://github.com/livetennisapi/livetennisapi-mcp) | other | 125 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1707 | [medical-mcp](https://github.com/JamesANZ/medical-mcp) | other | 125 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1708 | [prop-firm-sim](https://github.com/LuxAlgo/prop-firm-sim) | other | 125 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1709 | [schedcp](https://github.com/eunomia-bpf/schedcp) | other | 125 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1710 | [microsoft-todo-mcp-server](https://github.com/jordanburke/microsoft-todo-mcp-server) | other | 123 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1711 | [PowerShell.MCP](https://github.com/yotsuda/PowerShell.MCP) | other | 123 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1712 | [tutor-mcp](https://github.com/ArnaudGuiovanna/tutor-mcp) | other | 123 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1713 | [mcp-server-plugin](https://github.com/jenkinsci/mcp-server-plugin) | other | 122 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1714 | [alibabacloud-ack-mcp-server](https://github.com/aliyun/alibabacloud-ack-mcp-server) | comms | 121 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1715 | [hwp-mcp](https://github.com/treesoop/hwp-mcp) | other | 121 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1716 | [mcp-server](https://github.com/cap-js/mcp-server) | other | 121 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1717 | [autodev-codebase](https://github.com/anrgct/autodev-codebase) | search | 120 | 0 | 5 | 1 | 5 | 0 | 4 | 15 | below cutoff |
| 1718 | [canvas-mcp](https://github.com/boyuchengz/canvas-mcp) | other | 120 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1719 | [nutrition-mcp](https://github.com/akutishevsky/nutrition-mcp) | other | 120 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1720 | [rustchain-mcp](https://github.com/Scottcjn/rustchain-mcp) | comms | 120 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1721 | [mcd-mcp-kit](https://github.com/CRFXN5C/mcd-mcp-kit) | other | 119 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1722 | [1c-mcp-metacode](https://github.com/ROCTUP/1c-mcp-metacode) | other | 118 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1723 | [caldav-mcp](https://github.com/langmail/caldav-mcp) | other | 118 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1724 | [excalimate](https://github.com/excalimate/excalimate) | other | 118 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1725 | [heypcb-mcp](https://github.com/HeyPCB/heypcb-mcp) | other | 118 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1726 | [lunchmoney-mcp](https://github.com/akutishevsky/lunchmoney-mcp) | other | 118 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1727 | [mcp-jfrog](https://github.com/jfrog/mcp-jfrog) | other | 118 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1728 | [zed-mcp-server-context7](https://github.com/akbxr/zed-mcp-server-context7) | docs | 118 | 0 | 1 | 1 | 3 | 5 | 5 | 15 | below cutoff |
| 1729 | [ArcGIS-Pro-Bridge-MCP-Server](https://github.com/Sangwxx/ArcGIS-Pro-Bridge-MCP-Server) | other | 117 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1730 | [cad-operations-skill](https://github.com/XiaoGuai23/cad-operations-skill) | other | 117 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1731 | [gguf-neuron-explorer](https://github.com/balaena01/gguf-neuron-explorer) | other | 117 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1732 | [iki](https://github.com/zeikar/iki) | other | 117 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1733 | [mcp-discord](https://github.com/barryyip0625/mcp-discord) | comms | 117 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1734 | [MikroMCP](https://github.com/AliKarami/MikroMCP) | other | 117 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1735 | [tau-linkedin-job-research-mcp](https://github.com/ArsenOria/tau-linkedin-job-research-mcp) | comms | 117 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1736 | [after-effects-mcp](https://github.com/JUNKDOGE-JOE/after-effects-mcp) | other | 116 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1737 | [Aletheia](https://github.com/appleweiping/Aletheia) | other | 116 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1738 | [mcp](https://github.com/vuetifyjs/mcp) | other | 116 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1739 | [mcp-victorialogs](https://github.com/VictoriaMetrics/mcp-victorialogs) | other | 116 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1740 | [socialclaw](https://github.com/ndesv21/socialclaw) | comms | 116 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1741 | [Wazuh-MCP-Server](https://github.com/INFOKOM-KI/Wazuh-MCP-Server) | other | 116 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1742 | [alchemylake-databricks](https://github.com/zorost/alchemylake-databricks) | other | 115 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1743 | [api2mcp4j](https://github.com/TheEterna/api2mcp4j) | other | 115 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1744 | [Aria-Icons](https://github.com/LeulAria/Aria-Icons) | other | 115 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1745 | [free-proxy-list](https://github.com/hproxy-com/free-proxy-list) | other | 115 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1746 | [ihale-mcp](https://github.com/saidsurucu/ihale-mcp) | other | 115 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1747 | [luma-mcp](https://github.com/JochenYang/luma-mcp) | other | 115 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1748 | [magaza-mcp](https://github.com/tunaarikaya/magaza-mcp) | other | 115 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1749 | [mcp-cn-commerce](https://github.com/TonyWang-hub/mcp-cn-commerce) | other | 115 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1750 | [xiaozhi-mcp-ha](https://github.com/mac8005/xiaozhi-mcp-ha) | other | 115 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1751 | [sweethome3d-mcp-server](https://github.com/grimashevich/sweethome3d-mcp-server) | other | 114 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1752 | [CheatEngine.Mcp](https://github.com/CheatEngineNet/CheatEngine.Mcp) | other | 113 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1753 | [godot-mcp-runtime](https://github.com/Erodenn/godot-mcp-runtime) | other | 113 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1754 | [pyfluent-mcp](https://github.com/ansys/pyfluent-mcp) | other | 113 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1755 | [mcp-screenshot-website-fast](https://github.com/just-every/mcp-screenshot-website-fast) | other | 112 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1756 | [order-flow-mcp](https://github.com/zadescoxp/order-flow-mcp) | other | 112 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1757 | [uml-mcp](https://github.com/antoinebou12/uml-mcp) | cloud | 112 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1758 | [ads-mcp](https://github.com/amekala/ads-mcp) | comms | 111 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1759 | [blendrelay-mcp](https://github.com/shefq/blendrelay-mcp) | other | 111 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1760 | [cad-cae-copilot](https://github.com/armpro24-blip/cad-cae-copilot) | other | 111 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1761 | [data-gov-il-mcp](https://github.com/DavidOsherdiagnostica/data-gov-il-mcp) | other | 111 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1762 | [fieldflow](https://github.com/guillaumegay13/fieldflow) | other | 111 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1763 | [gdharness](https://github.com/Aureliolo/gdharness) | other | 111 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1764 | [ltspice-mcp](https://github.com/Cognitohazard/ltspice-mcp) | other | 111 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1765 | [modsdk_mcp_server](https://github.com/MCNeteaseDevs/modsdk_mcp_server) | other | 111 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1766 | [tmux-bridge-mcp](https://github.com/howardpen9/tmux-bridge-mcp) | other | 111 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1767 | [typo3-mcp-server](https://github.com/hauptsacheNet/typo3-mcp-server) | other | 111 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1768 | [AutopilotMonitor](https://github.com/okieselbach/AutopilotMonitor) | other | 110 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1769 | [markdy-com](https://github.com/HoangYell/markdy-com) | other | 110 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1770 | [mcp-dap-server](https://github.com/go-delve/mcp-dap-server) | other | 110 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1771 | [MCP2Lambda](https://github.com/danilop/MCP2Lambda) | cloud | 110 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1772 | [slack-mcp-server](https://github.com/ubie-oss/slack-mcp-server) | comms | 110 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1773 | [ArcGIS-Pro-MCP](https://github.com/Knight60/ArcGIS-Pro-MCP) | other | 109 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1774 | [dicom-mcp](https://github.com/ChristianHinge/dicom-mcp) | other | 109 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1775 | [fush-vue-mcp](https://github.com/fush520/fush-vue-mcp) | browser | 109 | 0 | 5 | 1 | 4 | 0 | 5 | 15 | below cutoff |
| 1776 | [OpenInsider-MCP](https://github.com/btopn/OpenInsider-MCP) | other | 109 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1777 | [treasure-map](https://github.com/JoeyZzZzZz/treasure-map) | other | 109 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1778 | [godot-mcp-enhanced](https://github.com/wgt19861219/godot-mcp-enhanced) | other | 108 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1779 | [originlab-mcp](https://github.com/garethbeaumo/originlab-mcp) | other | 108 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1780 | [orionbelt-semantic-layer](https://github.com/ralforion/orionbelt-semantic-layer) | database | 107 | 0 | 5 | 1 | 3 | 2 | 4 | 15 | below cutoff |
| 1781 | [whatsapp-mcp](https://github.com/felipeadeildo/whatsapp-mcp) | comms | 107 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1782 | [bookstack-mcp-server](https://github.com/pnocera/bookstack-mcp-server) | other | 106 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1783 | [gxworks-agent](https://github.com/Arienax/gxworks-agent) | other | 106 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1784 | [mcp-ssh](https://github.com/AiondaDotCom/mcp-ssh) | other | 106 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1785 | [SOP.md](https://github.com/hooosberg/SOP.md) | other | 106 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1786 | [tradingview-chart-mcp](https://github.com/ertugrul59/tradingview-chart-mcp) | browser | 106 | 0 | 3 | 1 | 1 | 5 | 5 | 15 | below cutoff |
| 1787 | [wecom-bot-mcp-server](https://github.com/loonghao/wecom-bot-mcp-server) | comms | 106 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1788 | [altium-designer-mcp](https://github.com/embedded-society/altium-designer-mcp) | other | 105 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1789 | [Codesys-MCP](https://github.com/luke-harriman/Codesys-MCP) | other | 105 | 0 | 3 | 1 | 5 | 5 | 1 | 15 | other |
| 1790 | [cutlass](https://github.com/1mrnewton/cutlass) | other | 105 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1791 | [mcp-server-devonthink](https://github.com/dvcrn/mcp-server-devonthink) | other | 105 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1792 | [aftereffects-mcp](https://github.com/solomondivyananth/aftereffects-mcp) | other | 104 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1793 | [FreeCAD-MCP](https://github.com/ATOI-Ming/FreeCAD-MCP) | other | 104 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1794 | [icloud-mcp](https://github.com/MrGo2/icloud-mcp) | comms | 104 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1795 | [mcd-experience-atlas](https://github.com/johnny37/mcd-experience-atlas) | other | 104 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1796 | [mcd-nutrition-expert](https://github.com/clawgeek/mcd-nutrition-expert) | other | 104 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1797 | [nothumanallowed](https://github.com/adoslabsproject-gif/nothumanallowed) | other | 104 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1798 | [omniseek](https://github.com/Battam1111/omniseek) | comms | 104 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1799 | [AI-Agents-Orchestrator](https://github.com/hoangsonww/AI-Agents-Orchestrator) | other | 103 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1800 | [Hx0-HawkEye](https://github.com/asaotomo/Hx0-HawkEye) | browser | 103 | 0 | 5 | 1 | 4 | 0 | 5 | 15 | below cutoff |
| 1801 | [mcp-server-idapro](https://github.com/fdrechsler/mcp-server-idapro) | devtools | 103 | 0 | 1 | 1 | 3 | 5 | 5 | 15 | below cutoff |
| 1802 | [pluggedin-app](https://github.com/VeriTeknik/pluggedin-app) | other | 103 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1803 | [abap-mcp-server](https://github.com/marianfoo/abap-mcp-server) | other | 102 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1804 | [mcpick](https://github.com/spences10/mcpick) | other | 102 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1805 | [openecon-data](https://github.com/hanlulong/openecon-data) | other | 102 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1806 | [revit-mcp-server](https://github.com/LuDattilo/revit-mcp-server) | other | 102 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1807 | [Basecamp-MCP-Server](https://github.com/georgeantonopoulos/Basecamp-MCP-Server) | comms | 101 | 0 | 5 | 1 | 1 | 5 | 3 | 15 | below cutoff |
| 1808 | [ChemDraft](https://github.com/jgassens/ChemDraft) | other | 101 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1809 | [meta-ads-mcp](https://github.com/mikusnuz/meta-ads-mcp) | other | 101 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1810 | [OPNSenseMCP](https://github.com/vespo92/OPNSenseMCP) | other | 101 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1811 | [podcli](https://github.com/nmbrthirteen/podcli) | other | 101 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1812 | [ros2_mcp](https://github.com/wise-vision/ros2_mcp) | other | 101 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1813 | [wazuh-mcp-server](https://github.com/socfortress/wazuh-mcp-server) | other | 101 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1814 | [ynab-mcp-server](https://github.com/rgarcia/ynab-mcp-server) | other | 101 | 0 | 5 | 1 | 3 | 5 | 1 | 15 | other |
| 1815 | [whatsapp-mcp](https://github.com/lharries/whatsapp-mcp) | comms | 7,076 | 3 | 1 | 1 | 1 | 5 | 3 | 14 | below cutoff |
| 1816 | [httprunner](https://github.com/httprunner/httprunner) | other | 4,304 | 3 | 1 | 1 | 3 | 5 | 1 | 14 | other |
| 1817 | [web-search-mcp](https://github.com/mrkrsl/web-search-mcp) | search | 1,224 | 2 | 1 | 1 | 1 | 5 | 4 | 14 | below cutoff |
| 1818 | [MetasploitMCP](https://github.com/GH05TCREW/MetasploitMCP) | other | 790 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1819 | [formae](https://github.com/platform-engineering-labs/formae) | cloud | 784 | 1 | 5 | 3 | 2 | 0 | 3 | 14 | below cutoff |
| 1820 | [maverick-mcp](https://github.com/wshobson/maverick-mcp) | other | 745 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1821 | [mcp-google-ads](https://github.com/cohnen/mcp-google-ads) | docs | 730 | 1 | 1 | 1 | 1 | 5 | 5 | 14 | below cutoff |
| 1822 | [kept](https://github.com/keptinventory/kept) | other | 724 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1823 | [rustunnel](https://github.com/joaoh82/rustunnel) | other | 693 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1824 | [UnrealGenAISupport](https://github.com/prajwalshettydev/UnrealGenAISupport) | other | 690 | 1 | 3 | 3 | 1 | 5 | 1 | 14 | other |
| 1825 | [clihub](https://github.com/thellimist/clihub) | other | 671 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1826 | [mcp-mermaid](https://github.com/hustcc/mcp-mermaid) | other | 657 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1827 | [sigmap](https://github.com/manojmallick/sigmap) | other | 653 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1828 | [coolify-mcp](https://github.com/StuMason/coolify-mcp) | other | 630 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1829 | [youtube-mcp-server](https://github.com/ZubeidHendricks/youtube-mcp-server) | other | 625 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1830 | [mcp-server-youtube-transcript](https://github.com/kimtaeyoon83/mcp-server-youtube-transcript) | other | 616 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1831 | [hotclip](https://github.com/xixihhhh/hotclip) | other | 585 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1832 | [homeassistant-mcp](https://github.com/tevonsb/homeassistant-mcp) | other | 573 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1833 | [mcp-youtube](https://github.com/anaisbetts/mcp-youtube) | other | 555 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1834 | [mcp-server-data-exploration](https://github.com/reading-plus-ai/mcp-server-data-exploration) | other | 544 | 1 | 1 | 3 | 3 | 5 | 1 | 14 | other |
| 1835 | [spotify-mcp-server](https://github.com/marcelmarais/spotify-mcp-server) | other | 540 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1836 | [claude-debugs-for-you](https://github.com/jasonjmcghee/claude-debugs-for-you) | other | 517 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1837 | [mcp-youtube-transcript](https://github.com/jkawamoto/mcp-youtube-transcript) | other | 508 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1838 | [facebook-marketplace-mcp](https://github.com/jdcodes1/facebook-marketplace-mcp) | browser | 505 | 1 | 3 | 1 | 4 | 0 | 5 | 14 | below cutoff |
| 1839 | [meta-ads-analyzer](https://github.com/mathiaschu/meta-ads-analyzer) | other | 484 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1840 | [applescript-mcp](https://github.com/peakmojo/applescript-mcp) | other | 467 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1841 | [airtable-mcp-server](https://github.com/domdomegg/airtable-mcp-server) | other | 456 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1842 | [mcptoon](https://github.com/activeing123/mcptoon) | other | 454 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1843 | [mcp-server-trello](https://github.com/delorenj/mcp-server-trello) | other | 448 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1844 | [bazi-mcp](https://github.com/cantian-ai/bazi-mcp) | other | 437 | 1 | 1 | 3 | 3 | 5 | 1 | 14 | other |
| 1845 | [erickwendel-contributions-mcp](https://github.com/ErickWendel/erickwendel-contributions-mcp) | other | 416 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1846 | [f2c-mcp](https://github.com/f2c-ai/f2c-mcp) | other | 414 | 1 | 1 | 3 | 3 | 5 | 1 | 14 | other |
| 1847 | [skillz](https://github.com/intellectronica/skillz) | other | 409 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1848 | [renderdoc-mcp](https://github.com/JiaboLi-GitHub/renderdoc-mcp) | other | 401 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1849 | [vscode-mcp-server](https://github.com/juehang/vscode-mcp-server) | other | 397 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1850 | [django-mcp-server](https://github.com/gts360/django-mcp-server) | other | 393 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1851 | [mcp-aktools](https://github.com/aahl/mcp-aktools) | other | 392 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1852 | [mcp-hfspace](https://github.com/evalstate/mcp-hfspace) | other | 387 | 1 | 1 | 1 | 5 | 5 | 1 | 14 | other |
| 1853 | [azan-mcp](https://github.com/ahmedeltaher/azan-mcp) | other | 384 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1854 | [gptr-mcp](https://github.com/assafelovic/gptr-mcp) | search | 381 | 1 | 1 | 1 | 2 | 5 | 4 | 14 | below cutoff |
| 1855 | [graphlit-mcp-server](https://github.com/graphlit/graphlit-mcp-server) | other | 378 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1856 | [telegram-mcp](https://github.com/chaindead/telegram-mcp) | comms | 356 | 1 | 3 | 1 | 1 | 5 | 3 | 14 | below cutoff |
| 1857 | [dexsql-release](https://github.com/LSPosed/dexsql-release) | database | 354 | 1 | 5 | 1 | 3 | 0 | 4 | 14 | below cutoff |
| 1858 | [interactive-mcp](https://github.com/ttommyth/interactive-mcp) | other | 351 | 1 | 1 | 1 | 5 | 5 | 1 | 14 | other |
| 1859 | [bankmcp](https://github.com/noskillish/bankmcp) | other | 349 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1860 | [linear-mcp-server](https://github.com/jerhadf/linear-mcp-server) | devtools | 347 | 1 | 1 | 1 | 1 | 5 | 5 | 14 | below cutoff |
| 1861 | [imagesorcery-mcp](https://github.com/sunriseapps/imagesorcery-mcp) | other | 340 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1862 | [moneymatter](https://github.com/letehaha/moneymatter) | other | 320 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1863 | [wikipedia-mcp](https://github.com/Rudra-ravi/wikipedia-mcp) | other | 316 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1864 | [automcp](https://github.com/NapthaAI/automcp) | other | 305 | 1 | 1 | 3 | 3 | 5 | 1 | 14 | other |
| 1865 | [reddit-mcp](https://github.com/Arindam200/reddit-mcp) | comms | 301 | 1 | 3 | 1 | 1 | 5 | 3 | 14 | below cutoff |
| 1866 | [FileScopeMCP](https://github.com/admica/FileScopeMCP) | filesystem | 300 | 1 | 3 | 1 | 5 | 0 | 4 | 14 | below cutoff |
| 1867 | [ableton-mcp-extended](https://github.com/uisato/ableton-mcp-extended) | other | 293 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1868 | [pctx](https://github.com/portofcontext/pctx) | other | 293 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1869 | [human-mcp](https://github.com/mrgoonie/human-mcp) | other | 292 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1870 | [MaxMSP-MCP-Server](https://github.com/tiianhk/MaxMSP-MCP-Server) | other | 291 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1871 | [mcp-gdrive](https://github.com/isaacphi/mcp-gdrive) | docs | 283 | 1 | 1 | 1 | 1 | 5 | 5 | 14 | below cutoff |
| 1872 | [g-search-mcp](https://github.com/jae-jae/g-search-mcp) | search | 274 | 1 | 1 | 1 | 2 | 5 | 4 | 14 | below cutoff |
| 1873 | [jinni](https://github.com/smat-dev/jinni) | other | 271 | 1 | 1 | 3 | 3 | 5 | 1 | 14 | other |
| 1874 | [squeez](https://github.com/claudioemmanuel/squeez) | other | 266 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1875 | [flights-mcp](https://github.com/ravinahp/flights-mcp) | search | 262 | 1 | 1 | 1 | 2 | 5 | 4 | 14 | below cutoff |
| 1876 | [autopentest-ai](https://github.com/bhavsec/autopentest-ai) | other | 261 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1877 | [mcp-compass](https://github.com/liuyoshio/mcp-compass) | other | 259 | 1 | 1 | 3 | 3 | 5 | 1 | 14 | other |
| 1878 | [aci-mcp](https://github.com/aipotheosis-labs/aci-mcp) | other | 258 | 1 | 1 | 3 | 3 | 5 | 1 | 14 | other |
| 1879 | [foundry-mcp-server](https://github.com/PraneshASP/foundry-mcp-server) | other | 255 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1880 | [Solidworks-MCP](https://github.com/alisamsam/Solidworks-MCP) | other | 254 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1881 | [agent-call](https://github.com/XiyaoWang0519/agent-call) | other | 249 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1882 | [weather-mcp-server](https://github.com/ezh0v/weather-mcp-server) | other | 247 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1883 | [mcp-todoist](https://github.com/greirson/mcp-todoist) | other | 245 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1884 | [google-analytics-mcp](https://github.com/surendranb/google-analytics-mcp) | other | 242 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1885 | [mcp-server-code-runner](https://github.com/formulahendry/mcp-server-code-runner) | other | 240 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1886 | [ViralMint](https://github.com/openclaw-easy/ViralMint) | other | 235 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1887 | [SharpToolsMCP](https://github.com/kooshi/SharpToolsMCP) | other | 230 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1888 | [glif-mcp-server](https://github.com/glifxyz/glif-mcp-server) | other | 226 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1889 | [BifrostMCP](https://github.com/biegehydra/BifrostMCP) | other | 225 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1890 | [perfetto-mcp](https://github.com/antarikshc/perfetto-mcp) | other | 225 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1891 | [mcp-bsl-platform-context](https://github.com/alkoleft/mcp-bsl-platform-context) | other | 220 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1892 | [secops-mcp](https://github.com/securityfortech/secops-mcp) | other | 220 | 1 | 1 | 3 | 3 | 5 | 1 | 14 | other |
| 1893 | [mcp-image](https://github.com/shinpr/mcp-image) | other | 213 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1894 | [notion_mcp](https://github.com/danhilse/notion_mcp) | docs | 211 | 1 | 1 | 1 | 1 | 5 | 5 | 14 | below cutoff |
| 1895 | [bilibili-mcp](https://github.com/adoresever/bilibili-mcp) | other | 209 | 1 | 3 | 1 | 3 | 5 | 1 | 14 | other |
| 1896 | [calends](https://github.com/imetn/calends) | other | 204 | 1 | 5 | 1 | 1 | 5 | 1 | 14 | other |
| 1897 | [Zhihu-Collections-MCP](https://github.com/JasonJarvan/Zhihu-Collections-MCP) | docs | 193 | 0 | 5 | 1 | 3 | 0 | 5 | 14 | below cutoff |
| 1898 | [design-os-studio](https://github.com/jangtrinh/design-os-studio) | filesystem | 179 | 0 | 5 | 1 | 4 | 0 | 4 | 14 | below cutoff |
| 1899 | [mcp-mysql-server](https://github.com/f4ww4z/mcp-mysql-server) | database | 171 | 0 | 1 | 1 | 3 | 5 | 4 | 14 | below cutoff |
| 1900 | [bitbucket-mcp](https://github.com/MatanYemini/bitbucket-mcp) | cloud | 169 | 0 | 3 | 1 | 2 | 5 | 3 | 14 | below cutoff |
| 1901 | [TDMCP](https://github.com/TouchDesigner/TDMCP) | devtools | 163 | 0 | 5 | 1 | 3 | 0 | 5 | 14 | below cutoff |
| 1902 | [alibabacloud-tablestore-mcp-server](https://github.com/aliyun/alibabacloud-tablestore-mcp-server) | cloud | 157 | 0 | 3 | 1 | 2 | 5 | 3 | 14 | below cutoff |
| 1903 | [crawl4ai-mcp-server](https://github.com/weidwonder/crawl4ai-mcp-server) | search | 157 | 0 | 3 | 1 | 1 | 5 | 4 | 14 | below cutoff |
| 1904 | [mcp-bigquery-server](https://github.com/ergut/mcp-bigquery-server) | database | 148 | 0 | 3 | 1 | 1 | 5 | 4 | 14 | below cutoff |
| 1905 | [btp-sap-odata-to-mcp-server](https://github.com/lemaiwo/btp-sap-odata-to-mcp-server) | cloud | 145 | 0 | 3 | 1 | 2 | 5 | 3 | 14 | below cutoff |
| 1906 | [kahlo-mcp](https://github.com/FuzzySecurity/kahlo-mcp) | devtools | 142 | 0 | 3 | 1 | 3 | 2 | 5 | 14 | below cutoff |
| 1907 | [oracle-mcp-server](https://github.com/danielmeppiel/oracle-mcp-server) | database | 135 | 0 | 1 | 1 | 3 | 5 | 4 | 14 | below cutoff |
| 1908 | [openlark](https://github.com/ZSeven-W/openlark) | comms | 124 | 0 | 5 | 1 | 5 | 0 | 3 | 14 | below cutoff |
| 1909 | [ckb](https://github.com/SimplyLiz/ckb) | devtools | 116 | 0 | 5 | 1 | 3 | 0 | 5 | 14 | below cutoff |
| 1910 | [im-mcp](https://github.com/stkoecn/im-mcp) | comms | 116 | 0 | 5 | 1 | 5 | 0 | 3 | 14 | below cutoff |
| 1911 | [seo-audit](https://github.com/houtini-ai/seo-audit) | search | 111 | 0 | 5 | 3 | 2 | 0 | 4 | 14 | below cutoff |
| 1912 | [powerplatform-mcp-docs](https://github.com/rcb0727/powerplatform-mcp-docs) | docs | 110 | 0 | 5 | 1 | 3 | 0 | 5 | 14 | below cutoff |
| 1913 | [mysql-mcp-server-sse](https://github.com/mangooer/mysql-mcp-server-sse) | database | 105 | 0 | 1 | 1 | 3 | 5 | 4 | 14 | below cutoff |
| 1914 | [COROS-MCP](https://github.com/coroslab/COROS-MCP) | other | 103 | 0 | 5 | 5 | 3 | 0 | 1 | 14 | other |
| 1915 | [mcp-wp](https://github.com/InstaWP/mcp-wp) | docs | 101 | 0 | 5 | 1 | 3 | 0 | 5 | 14 | below cutoff |
| 1916 | [solana-mcp-vybe](https://github.com/vybenetwork/solana-mcp-vybe) | other | 3,556 | 3 | 5 | 1 | 3 | 0 | 1 | 13 | other |
| 1917 | [mcp-server](https://github.com/financial-datasets/mcp-server) | other | 2,340 | 2 | 1 | 1 | 3 | 5 | 1 | 13 | other |
| 1918 | [gemini-mcp-tool](https://github.com/jamubc/gemini-mcp-tool) | filesystem | 2,334 | 2 | 5 | 1 | 1 | 0 | 4 | 13 | below cutoff |
| 1919 | [mcp-shrimp-task-manager](https://github.com/cjo4m06/mcp-shrimp-task-manager) | other | 2,157 | 2 | 1 | 1 | 3 | 5 | 1 | 13 | other |
| 1920 | [anyquery](https://github.com/julien040/anyquery) | database | 1,796 | 2 | 5 | 1 | 1 | 0 | 4 | 13 | below cutoff |
| 1921 | [n8n-mcp-server](https://github.com/leonardsellem/n8n-mcp-server) | other | 1,628 | 2 | 1 | 1 | 3 | 5 | 1 | 13 | other |
| 1922 | [mcp-installer](https://github.com/anaisbetts/mcp-installer) | other | 1,546 | 2 | 1 | 1 | 3 | 5 | 1 | 13 | other |
| 1923 | [Proxima](https://github.com/Zen4-bit/Proxima) | search | 1,229 | 2 | 5 | 1 | 1 | 0 | 4 | 13 | below cutoff |
| 1924 | [fast-mcp](https://github.com/yjacquin/fast-mcp) | other | 1,194 | 2 | 1 | 1 | 3 | 5 | 1 | 13 | other |
| 1925 | [RedNote-MCP](https://github.com/iFurySt/RedNote-MCP) | other | 1,137 | 2 | 1 | 1 | 3 | 5 | 1 | 13 | other |
| 1926 | [WebMCP](https://github.com/MiguelsPizza/WebMCP) | other | 1,104 | 2 | 1 | 1 | 3 | 5 | 1 | 13 | other |
| 1927 | [buoy](https://github.com/Buoy-gg/buoy) | other | 696 | 1 | 5 | 1 | 5 | 0 | 1 | 13 | other |
| 1928 | [tw-legal-rag](https://github.com/aa0101181514/tw-legal-rag) | other | 397 | 1 | 5 | 1 | 3 | 2 | 1 | 13 | other |
| 1929 | [mcsmcp](https://github.com/microsoft/mcsmcp) | other | 342 | 1 | 3 | 5 | 3 | 0 | 1 | 13 | other |
| 1930 | [cryptocurrency.cv](https://github.com/nirholas/cryptocurrency.cv) | search | 341 | 1 | 5 | 1 | 2 | 0 | 4 | 13 | below cutoff |
| 1931 | [servicenow-mcp](https://github.com/aartiq/servicenow-mcp) | other | 341 | 1 | 5 | 1 | 3 | 2 | 1 | 13 | other |
| 1932 | [readwise-skills](https://github.com/readwiseio/readwise-skills) | other | 335 | 1 | 5 | 3 | 3 | 0 | 1 | 13 | other |
| 1933 | [iran-mcp](https://github.com/sepehr071/iran-mcp) | search | 330 | 1 | 5 | 1 | 2 | 0 | 4 | 13 | below cutoff |
| 1934 | [perplexity-mcp](https://github.com/jsonallen/perplexity-mcp) | search | 312 | 1 | 1 | 1 | 1 | 5 | 4 | 13 | below cutoff |
| 1935 | [perplexity-mcp](https://github.com/DaInfernalCoder/perplexity-mcp) | search | 297 | 1 | 1 | 1 | 1 | 5 | 4 | 13 | below cutoff |
| 1936 | [Konnect-EDA](https://github.com/Orchis-ai-LLC/Konnect-EDA) | other | 296 | 1 | 5 | 3 | 3 | 0 | 1 | 13 | other |
| 1937 | [kicad-mcp-server](https://github.com/Seeed-Studio/kicad-mcp-server) | other | 252 | 1 | 5 | 3 | 3 | 0 | 1 | 13 | other |
| 1938 | [football-docs](https://github.com/withqwerty/football-docs) | search | 250 | 1 | 5 | 1 | 2 | 0 | 4 | 13 | below cutoff |
| 1939 | [ebay-mcp](https://github.com/YosefHayim/ebay-mcp) | other | 231 | 1 | 5 | 1 | 5 | 0 | 1 | 13 | other |
| 1940 | [AutomatedEmulation](https://github.com/iknowjason/AutomatedEmulation) | cloud | 224 | 1 | 1 | 1 | 2 | 5 | 3 | 13 | below cutoff |
| 1941 | [mcp-launchpad](https://github.com/kenneth-liao/mcp-launchpad) | search | 208 | 1 | 5 | 1 | 2 | 0 | 4 | 13 | below cutoff |
| 1942 | [mcptools](https://github.com/posit-dev/mcptools) | other | 208 | 1 | 5 | 3 | 3 | 0 | 1 | 13 | other |
| 1943 | [openapi-mcp](https://github.com/ckanthony/openapi-mcp) | docs | 200 | 1 | 3 | 1 | 3 | 0 | 5 | 13 | below cutoff |
| 1944 | [typst-mcp](https://github.com/johannesbrandenburger/typst-mcp) | other | 188 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1945 | [mcp-server-reddit](https://github.com/Hawstein/mcp-server-reddit) | comms | 187 | 0 | 3 | 1 | 1 | 5 | 3 | 13 | below cutoff |
| 1946 | [openclaw-mcp](https://github.com/freema/openclaw-mcp) | other | 187 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 1947 | [MCP-Salesforce](https://github.com/smn2gnt/MCP-Salesforce) | other | 180 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 1948 | [arr-mcp](https://github.com/bardesss/arr-mcp) | other | 177 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 1949 | [codex-mcp-server](https://github.com/cexll/codex-mcp-server) | other | 177 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1950 | [In-Memoria](https://github.com/pi22by7/In-Memoria) | other | 177 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1951 | [groovesheet-plugins](https://github.com/groovesheet/groovesheet-plugins) | other | 174 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 1952 | [game-asset-mcp](https://github.com/sato942/game-asset-mcp) | other | 169 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1953 | [gentleman-book-mcp](https://github.com/Alan-TheGentleman/gentleman-book-mcp) | other | 168 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1954 | [antigravity-codex-mcp](https://github.com/poliucode/antigravity-codex-mcp) | other | 167 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 1955 | [ksail](https://github.com/devantler-tech/ksail) | cloud | 166 | 0 | 5 | 3 | 2 | 0 | 3 | 13 | below cutoff |
| 1956 | [mssql-mcp](https://github.com/Aaronontheweb/mssql-mcp) | other | 160 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1957 | [flompt](https://github.com/Nyrok/flompt) | other | 158 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1958 | [bibigpt-skill](https://github.com/JimmyLv/bibigpt-skill) | other | 157 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 1959 | [mcp-server-metamcp](https://github.com/metatool-ai/mcp-server-metamcp) | other | 154 | 0 | 1 | 3 | 3 | 5 | 1 | 13 | other |
| 1960 | [cinema4d-mcp](https://github.com/ttiimmaacc/cinema4d-mcp) | other | 153 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1961 | [UnityMCPIntegration](https://github.com/quazaai/UnityMCPIntegration) | other | 153 | 0 | 1 | 3 | 3 | 5 | 1 | 13 | other |
| 1962 | [diagram-mcp-server](https://github.com/andrewmoshu/diagram-mcp-server) | cloud | 150 | 0 | 3 | 1 | 1 | 5 | 3 | 13 | below cutoff |
| 1963 | [vfs](https://github.com/TrNgTien/vfs) | other | 145 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 1964 | [datagov-mcp](https://github.com/aviveldan/datagov-mcp) | other | 144 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1965 | [openshorts-plugin](https://github.com/mutonby/openshorts-plugin) | other | 142 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 1966 | [ComfyUI-AnimaTool](https://github.com/Moeblack/ComfyUI-AnimaTool) | other | 141 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1967 | [Gemini-mcp](https://github.com/LKbaba/Gemini-mcp) | other | 141 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 1968 | [google-flow-browser-mcp](https://github.com/TMSSS05/google-flow-browser-mcp) | browser | 138 | 0 | 3 | 1 | 4 | 0 | 5 | 13 | below cutoff |
| 1969 | [google-sheets-mcp](https://github.com/mkummer225/google-sheets-mcp) | docs | 138 | 0 | 1 | 1 | 1 | 5 | 5 | 13 | below cutoff |
| 1970 | [lifeos](https://github.com/edrisranjbar/lifeos) | other | 138 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 1971 | [mcp-hosted](https://github.com/forcedotcom/mcp-hosted) | other | 137 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 1972 | [spine2d-animation-mcp](https://github.com/ampersante/spine2d-animation-mcp) | other | 137 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1973 | [openfoam-mcp-server](https://github.com/webworn/openfoam-mcp-server) | other | 132 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1974 | [PubMed-MCP-Server](https://github.com/JackKuo666/PubMed-MCP-Server) | search | 132 | 0 | 1 | 1 | 2 | 5 | 4 | 13 | below cutoff |
| 1975 | [Mureka-mcp](https://github.com/SkyworkAI/Mureka-mcp) | other | 131 | 0 | 1 | 3 | 3 | 5 | 1 | 13 | other |
| 1976 | [laravel-loop](https://github.com/kirschbaum-development/laravel-loop) | other | 130 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1977 | [Claude-OS](https://github.com/rohanmistry231/Claude-OS) | other | 129 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1978 | [mint-threejs-skills](https://github.com/mintdotgg/mint-threejs-skills) | other | 128 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 1979 | [zendesk-mcp-server](https://github.com/reminia/zendesk-mcp-server) | other | 126 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 1980 | [stitch-mcp](https://github.com/Kargatharaakash/stitch-mcp) | other | 124 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1981 | [dexpaprika-mcp](https://github.com/coinpaprika/dexpaprika-mcp) | other | 122 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 1982 | [MCP-Image-Generator-Uncensored](https://github.com/hypersniper05/MCP-Image-Generator-Uncensored) | other | 122 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 1983 | [rohlik-mcp](https://github.com/tomaspavlin/rohlik-mcp) | other | 121 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1984 | [elevenlabs-mcp-server](https://github.com/mamertofabian/elevenlabs-mcp-server) | other | 119 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 1985 | [claude-swarm](https://github.com/cj-vana/claude-swarm) | other | 117 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1986 | [MCP-oura](https://github.com/YuzeHao2023/MCP-oura) | other | 117 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1987 | [chronulus-mcp](https://github.com/ChronulusAI/chronulus-mcp) | other | 113 | 0 | 1 | 3 | 3 | 5 | 1 | 13 | other |
| 1988 | [vikunja-mcp](https://github.com/democratize-technology/vikunja-mcp) | other | 113 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1989 | [cve-search_mcp](https://github.com/roadwy/cve-search_mcp) | search | 111 | 0 | 1 | 1 | 2 | 5 | 4 | 13 | below cutoff |
| 1990 | [Fabric-Analytics-MCP](https://github.com/santhoshravindran7/Fabric-Analytics-MCP) | other | 111 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1991 | [http-oauth-mcp-server](https://github.com/NapthaAI/http-oauth-mcp-server) | other | 111 | 0 | 1 | 3 | 3 | 5 | 1 | 13 | other |
| 1992 | [OffensiveSET](https://github.com/PentesterFlow/OffensiveSET) | other | 111 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1993 | [notion-mcp](https://github.com/ccabanillas/notion-mcp) | docs | 109 | 0 | 1 | 1 | 1 | 5 | 5 | 13 | below cutoff |
| 1994 | [ToolsForMCPServer](https://github.com/tanaikech/ToolsForMCPServer) | other | 109 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1995 | [think-mcp](https://github.com/Rai220/think-mcp) | other | 108 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1996 | [replicate-flux-mcp](https://github.com/awkoy/replicate-flux-mcp) | other | 107 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 1997 | [homeassistant-mcp](https://github.com/robbrad/homeassistant-mcp) | other | 106 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1998 | [mcp-rest-api](https://github.com/dkmaker/mcp-rest-api) | other | 104 | 0 | 3 | 1 | 3 | 5 | 1 | 13 | other |
| 1999 | [muse-api](https://github.com/useapi/muse-api) | other | 101 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 2000 | [sublinear-time-solver](https://github.com/ruvnet/sublinear-time-solver) | other | 101 | 0 | 5 | 1 | 1 | 5 | 1 | 13 | other |
| 2001 | [cocos-mcp-server](https://github.com/DaxianLee/cocos-mcp-server) | other | 1,543 | 2 | 5 | 1 | 3 | 0 | 1 | 12 | other |
| 2002 | [damn-vulnerable-MCP-server](https://github.com/harishsg993010/damn-vulnerable-MCP-server) | other | 1,393 | 2 | 5 | 1 | 3 | 0 | 1 | 12 | other |
| 2003 | [MODULAR-RAG-MCP-SERVER](https://github.com/jerry-ai-dev/MODULAR-RAG-MCP-SERVER) | other | 1,225 | 2 | 3 | 3 | 3 | 0 | 1 | 12 | other |
| 2004 | [HowToCook-mcp](https://github.com/worryzyy/HowToCook-mcp) | other | 817 | 2 | 5 | 1 | 3 | 0 | 1 | 12 | other |
| 2005 | [manim-mcp-server](https://github.com/abhiemj/manim-mcp-server) | other | 672 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2006 | [mem-agent-mcp](https://github.com/andthattoo/mem-agent-mcp) | other | 628 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2007 | [Godot-MCP](https://github.com/ee0pdt/Godot-MCP) | other | 626 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2008 | [WireMCP](https://github.com/0xKoda/WireMCP) | other | 612 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2009 | [mcp-server-weread](https://github.com/freestylefly/mcp-server-weread) | other | 584 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2010 | [vite-plugin-vue-mcp](https://github.com/webfansplz/vite-plugin-vue-mcp) | other | 580 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2011 | [iterm-mcp](https://github.com/ferrislucas/iterm-mcp) | other | 574 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2012 | [kicad-mcp](https://github.com/lamaalrajih/kicad-mcp) | other | 544 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2013 | [pg-mcp-server](https://github.com/stuzero/pg-mcp-server) | other | 543 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2014 | [mcp-gsuite](https://github.com/MarkusPfundstein/mcp-gsuite) | other | 490 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2015 | [mcp](https://github.com/baidu-maps/mcp) | other | 452 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2016 | [mcp-reddit](https://github.com/adhikasp/mcp-reddit) | comms | 449 | 1 | 1 | 1 | 1 | 5 | 3 | 12 | below cutoff |
| 2017 | [mcp-server-spec-driven-development](https://github.com/formulahendry/mcp-server-spec-driven-development) | other | 439 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2018 | [UE5-MCP](https://github.com/VedantRGosavi/UE5-MCP) | other | 438 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2019 | [automation-mcp](https://github.com/ashwwwin/automation-mcp) | other | 420 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2020 | [mcp-graphql](https://github.com/blurrah/mcp-graphql) | other | 408 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2021 | [data-go-mcp-servers/fsc-financial-info](https://github.com/Koomook/data-go-mcp-servers) | other | 407 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2022 | [data-go-mcp-servers/msds-chemical-info](https://github.com/Koomook/data-go-mcp-servers) | other | 407 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2023 | [data-go-mcp-servers/nps-business-enrollment](https://github.com/Koomook/data-go-mcp-servers) | other | 407 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2024 | [data-go-mcp-servers/nts-business-verification](https://github.com/Koomook/data-go-mcp-servers) | other | 407 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2025 | [data-go-mcp-servers/pps-narajangteo](https://github.com/Koomook/data-go-mcp-servers) | other | 407 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2026 | [data-go-mcp-servers/presidential-speeches](https://github.com/Koomook/data-go-mcp-servers) | other | 407 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2027 | [ableton-live-mcp-server](https://github.com/Simon-Kansara/ableton-live-mcp-server) | other | 398 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2028 | [todoist-mcp-server](https://github.com/abhiz123/todoist-mcp-server) | other | 392 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2029 | [visionclaude](https://github.com/mrdulasolutions/visionclaude) | other | 381 | 1 | 3 | 1 | 1 | 5 | 1 | 12 | other |
| 2030 | [MCPSharp](https://github.com/afrise/MCPSharp) | other | 378 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2031 | [mcp-server-apple-shortcuts](https://github.com/recursechat/mcp-server-apple-shortcuts) | other | 360 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2032 | [mcp-server-code-execution-mode](https://github.com/elusznik/mcp-server-code-execution-mode) | cloud | 346 | 1 | 1 | 1 | 1 | 5 | 3 | 12 | below cutoff |
| 2033 | [mcp-ical](https://github.com/Omar-V2/mcp-ical) | other | 338 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2034 | [mcp-claude-code](https://github.com/SDGLBL/mcp-claude-code) | other | 303 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2035 | [pasal](https://github.com/ilhamfp/pasal) | other | 295 | 1 | 3 | 1 | 1 | 5 | 1 | 12 | other |
| 2036 | [osint-tools-mcp-server](https://github.com/frishtik/osint-tools-mcp-server) | other | 256 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2037 | [mcp-telegram](https://github.com/dryeab/mcp-telegram) | comms | 255 | 1 | 1 | 1 | 1 | 5 | 3 | 12 | below cutoff |
| 2038 | [mcp2py](https://github.com/MaximeRivest/mcp2py) | other | 254 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2039 | [shopify-mcp](https://github.com/GeLi2001/shopify-mcp) | other | 253 | 1 | 3 | 1 | 1 | 5 | 1 | 12 | other |
| 2040 | [claude_code-gemini-mcp](https://github.com/RaiAnsar/claude_code-gemini-mcp) | other | 251 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2041 | [MCPBench](https://github.com/modelscope/MCPBench) | other | 251 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2042 | [firebase-mcp](https://github.com/gannonh/firebase-mcp) | other | 247 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2043 | [mcp-server-wazuh](https://github.com/gbrigandi/mcp-server-wazuh) | other | 242 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2044 | [mindmap-mcp-server](https://github.com/YuChenSSR/mindmap-mcp-server) | other | 240 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2045 | [open-streetmap-mcp](https://github.com/jagan-shanmugam/open-streetmap-mcp) | other | 238 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2046 | [mcp-twikit](https://github.com/adhikasp/mcp-twikit) | comms | 237 | 1 | 1 | 1 | 1 | 5 | 3 | 12 | below cutoff |
| 2047 | [Lambda-MCP-Server](https://github.com/mikegc-aws/Lambda-MCP-Server) | other | 236 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2048 | [image-gen-server](https://github.com/fengin/image-gen-server) | other | 227 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2049 | [mcp_code_executor](https://github.com/bazinga012/mcp_code_executor) | other | 211 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2050 | [sora-mcp](https://github.com/Doriandarko/sora-mcp) | other | 208 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2051 | [Remote-MCP](https://github.com/ssut/Remote-MCP) | other | 207 | 1 | 1 | 1 | 3 | 5 | 1 | 12 | other |
| 2052 | [supabase-mcp](https://github.com/coleam00/supabase-mcp) | database | 196 | 0 | 1 | 1 | 1 | 5 | 4 | 12 | below cutoff |
| 2053 | [mcp-snowflake-server](https://github.com/isaacwasserman/mcp-snowflake-server) | database | 186 | 0 | 1 | 1 | 1 | 5 | 4 | 12 | below cutoff |
| 2054 | [game-release-guard](https://github.com/huangzhuzhu75-bit/game-release-guard) | other | 183 | 0 | 5 | 1 | 3 | 2 | 1 | 12 | other |
| 2055 | [elysium-chain-mcp](https://github.com/ElysiumForge-Labs/elysium-chain-mcp) | other | 177 | 0 | 5 | 3 | 3 | 0 | 1 | 12 | other |
| 2056 | [mcp-hetzner](https://github.com/dkruyt/mcp-hetzner) | cloud | 162 | 0 | 1 | 1 | 2 | 5 | 3 | 12 | below cutoff |
| 2057 | [agentic-toolkit-installer](https://github.com/matlab/agentic-toolkit-installer) | other | 145 | 0 | 5 | 3 | 3 | 0 | 1 | 12 | other |
| 2058 | [ai-resources](https://github.com/Drix10/ai-resources) | search | 139 | 0 | 5 | 1 | 2 | 0 | 4 | 12 | below cutoff |
| 2059 | [adai-sketchup-skill-mcp](https://github.com/laowang-wy/adai-sketchup-skill-mcp) | other | 137 | 0 | 5 | 1 | 5 | 0 | 1 | 12 | other |
| 2060 | [linear-mcp](https://github.com/cline/linear-mcp) | devtools | 135 | 0 | 1 | 5 | 1 | 0 | 5 | 12 | below cutoff |
| 2061 | [powerpoint-mcp](https://github.com/Ayushmaniar/powerpoint-mcp) | docs | 133 | 0 | 3 | 1 | 3 | 0 | 5 | 12 | below cutoff |
| 2062 | [sandbox-mcp](https://github.com/pottekkat/sandbox-mcp) | cloud | 128 | 0 | 1 | 1 | 2 | 5 | 3 | 12 | below cutoff |
| 2063 | [SourceLoom](https://github.com/JunyangLian/SourceLoom) | other | 122 | 0 | 5 | 1 | 5 | 0 | 1 | 12 | other |
| 2064 | [sourcerer-mcp](https://github.com/st3v3nmw/sourcerer-mcp) | search | 121 | 0 | 1 | 1 | 1 | 5 | 4 | 12 | below cutoff |
| 2065 | [dcent-os](https://github.com/Mut9u/dcent-os) | other | 110 | 0 | 5 | 1 | 5 | 0 | 1 | 12 | other |
| 2066 | [needle-mcp](https://github.com/needle-ai/needle-mcp) | comms | 110 | 0 | 5 | 3 | 1 | 0 | 3 | 12 | below cutoff |
| 2067 | [shopper-mcp](https://github.com/eduard256/shopper-mcp) | search | 109 | 0 | 5 | 1 | 2 | 0 | 4 | 12 | below cutoff |
| 2068 | [LivePilot](https://github.com/dreamrec/LivePilot) | other | 108 | 0 | 5 | 1 | 3 | 2 | 1 | 12 | other |
| 2069 | [us-census-bureau-data-api-mcp](https://github.com/uscensusbureau/us-census-bureau-data-api-mcp) | other | 108 | 0 | 3 | 5 | 3 | 0 | 1 | 12 | other |
| 2070 | [xc-mcp](https://github.com/conorluddy/xc-mcp) | devtools | 104 | 0 | 5 | 1 | 1 | 0 | 5 | 12 | below cutoff |
| 2071 | [mcp-graphiti](https://github.com/rawr-ai/mcp-graphiti) | memory | 103 | 0 | 1 | 3 | 4 | 0 | 4 | 12 | below cutoff |
| 2072 | [MCP-Bridge](https://github.com/SecretiveShell/MCP-Bridge) | other | 922 | 2 | 1 | 1 | 1 | 5 | 1 | 11 | other |
| 2073 | [mcpcan](https://github.com/Kymo-MCP/mcpcan) | other | 730 | 1 | 3 | 3 | 1 | 2 | 1 | 11 | other |
| 2074 | [xhs-mcp](https://github.com/jobsonlook/xhs-mcp) | other | 527 | 1 | 5 | 1 | 3 | 0 | 1 | 11 | other |
| 2075 | [BloodHound-MCP-AI](https://github.com/MorDavid/BloodHound-MCP-AI) | filesystem | 386 | 1 | 1 | 1 | 4 | 0 | 4 | 11 | below cutoff |
| 2076 | [boltmcp](https://github.com/boltmcp/boltmcp) | other | 374 | 1 | 5 | 1 | 3 | 0 | 1 | 11 | other |
| 2077 | [MifBlender](https://github.com/mifsopo1/MifBlender) | other | 373 | 1 | 5 | 1 | 3 | 0 | 1 | 11 | other |
| 2078 | [pwno-mcp](https://github.com/pwno-io/pwno-mcp) | other | 284 | 1 | 3 | 3 | 3 | 0 | 1 | 11 | other |
| 2079 | [paperless-mcp](https://github.com/nloui/paperless-mcp) | docs | 262 | 1 | 1 | 1 | 3 | 0 | 5 | 11 | below cutoff |
| 2080 | [anki-mcp-server](https://github.com/nailuoGG/anki-mcp-server) | other | 259 | 1 | 5 | 1 | 3 | 0 | 1 | 11 | other |
| 2081 | [mcp-engine-public](https://github.com/maxanatsko/mcp-engine-public) | other | 257 | 1 | 5 | 1 | 3 | 0 | 1 | 11 | other |
| 2082 | [mcp-metatrader5-server](https://github.com/Qoyyuum/mcp-metatrader5-server) | other | 253 | 1 | 5 | 1 | 3 | 0 | 1 | 11 | other |
| 2083 | [mcd-mcp-server](https://github.com/M-China/mcd-mcp-server) | other | 252 | 1 | 5 | 1 | 3 | 0 | 1 | 11 | other |
| 2084 | [yuque-ecosystem](https://github.com/yuque/yuque-ecosystem) | other | 252 | 1 | 5 | 1 | 3 | 0 | 1 | 11 | other |
| 2085 | [open-sunsama](https://github.com/kaijiabo/open-sunsama) | cloud | 229 | 1 | 5 | 1 | 1 | 0 | 3 | 11 | below cutoff |
| 2086 | [utcp-mcp](https://github.com/universal-tool-calling-protocol/utcp-mcp) | other | 224 | 1 | 3 | 3 | 3 | 0 | 1 | 11 | other |
| 2087 | [aloc-endpoints](https://github.com/Seunope/aloc-endpoints) | other | 223 | 1 | 5 | 1 | 3 | 0 | 1 | 11 | other |
| 2088 | [gcp-mcp](https://github.com/eniayomi/gcp-mcp) | cloud | 199 | 0 | 1 | 1 | 1 | 5 | 3 | 11 | below cutoff |
| 2089 | [mcp](https://github.com/baidu-netdisk/mcp) | other | 198 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2090 | [easy-mcp](https://github.com/zcaceres/easy-mcp) | other | 197 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2091 | [gemini-search-mcp](https://github.com/Sophomoresty/gemini-search-mcp) | search | 194 | 0 | 5 | 1 | 1 | 0 | 4 | 11 | below cutoff |
| 2092 | [instagram_dm_mcp](https://github.com/trypeggy/instagram_dm_mcp) | comms | 194 | 0 | 1 | 1 | 1 | 5 | 3 | 11 | below cutoff |
| 2093 | [bilibili-mcp-server](https://github.com/huccihuang/bilibili-mcp-server) | other | 192 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2094 | [mcp-telegram](https://github.com/sparfenyuk/mcp-telegram) | comms | 192 | 0 | 1 | 1 | 1 | 5 | 3 | 11 | below cutoff |
| 2095 | [obs-mcp](https://github.com/royshil/obs-mcp) | other | 189 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2096 | [anki-mcp-server](https://github.com/scorzeth/anki-mcp-server) | other | 186 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2097 | [aws-finops-mcp-server](https://github.com/ravikiranvm/aws-finops-mcp-server) | cloud | 184 | 0 | 1 | 1 | 1 | 5 | 3 | 11 | below cutoff |
| 2098 | [armor-crypto-mcp](https://github.com/armorwallet/armor-crypto-mcp) | other | 178 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2099 | [cli-mcp-server](https://github.com/MladenSU/cli-mcp-server) | other | 176 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2100 | [alibabacloud-observability-mcp-server](https://github.com/aliyun/alibabacloud-observability-mcp-server) | cloud | 175 | 0 | 5 | 1 | 2 | 0 | 3 | 11 | below cutoff |
| 2101 | [mcp-discord](https://github.com/hanweg/mcp-discord) | comms | 169 | 0 | 1 | 1 | 1 | 5 | 3 | 11 | below cutoff |
| 2102 | [zettelkasten-mcp](https://github.com/entanglr/zettelkasten-mcp) | other | 168 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2103 | [any-chat-completions-mcp](https://github.com/pyroprompts/any-chat-completions-mcp) | other | 166 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2104 | [pixel-mcp](https://github.com/willibrandon/pixel-mcp) | other | 166 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2105 | [unreal-analyzer-mcp](https://github.com/ayeletstudioindia/unreal-analyzer-mcp) | other | 161 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2106 | [tinymcp](https://github.com/golioth/tinymcp) | other | 158 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2107 | [OpenDataMCP](https://github.com/OpenDataMCP/OpenDataMCP) | other | 156 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2108 | [freqtrade-mcp](https://github.com/kukapay/freqtrade-mcp) | other | 153 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2109 | [Matryoshka](https://github.com/yogthos/Matryoshka) | other | 150 | 0 | 3 | 1 | 1 | 5 | 1 | 11 | other |
| 2110 | [pubmearch](https://github.com/Darkroaster/pubmearch) | other | 150 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2111 | [mcp-server-asana](https://github.com/roychri/mcp-server-asana) | other | 149 | 0 | 3 | 1 | 1 | 5 | 1 | 11 | other |
| 2112 | [mcp-server-ccxt](https://github.com/doggybee/mcp-server-ccxt) | other | 145 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2113 | [file-system-brain-mcp](https://github.com/andylow92/file-system-brain-mcp) | search | 143 | 0 | 5 | 1 | 1 | 0 | 4 | 11 | below cutoff |
| 2114 | [polymarket-mcp](https://github.com/berlinbra/polymarket-mcp) | other | 143 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2115 | [IB_MCP](https://github.com/rcontesti/IB_MCP) | other | 141 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2116 | [mcp-mianshiya-server](https://github.com/yuyuanweb/mcp-mianshiya-server) | other | 141 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2117 | [buttplug-mcp](https://github.com/ConAcademy/buttplug-mcp) | other | 140 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2118 | [iphone-mcp](https://github.com/Lakr233/iphone-mcp) | other | 140 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2119 | [Gitingest-MCP](https://github.com/puravparab/Gitingest-MCP) | other | 139 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2120 | [healthcare-mcp-public](https://github.com/Cicatriiz/healthcare-mcp-public) | other | 135 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2121 | [SoSearch](https://github.com/NetLops/SoSearch) | search | 135 | 0 | 5 | 1 | 1 | 0 | 4 | 11 | below cutoff |
| 2122 | [SP-MCP](https://github.com/organicmoron/SP-MCP) | other | 135 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2123 | [claude-ipc-mcp](https://github.com/jdez427/claude-ipc-mcp) | other | 133 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2124 | [N8N2MCP](https://github.com/Super-Chain/N8N2MCP) | other | 133 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2125 | [crypto-indicators-mcp](https://github.com/kukapay/crypto-indicators-mcp) | other | 131 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2126 | [mcp-think-tool](https://github.com/DannyMac180/mcp-think-tool) | other | 130 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2127 | [MayaMCP](https://github.com/PatrickPalmer/MayaMCP) | other | 129 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2128 | [jupyter-notebook-mcp](https://github.com/jjsantos01/jupyter-notebook-mcp) | other | 128 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2129 | [mcp-server-aws](https://github.com/rishikavikondala/mcp-server-aws) | cloud | 128 | 0 | 1 | 1 | 1 | 5 | 3 | 11 | below cutoff |
| 2130 | [aws-cost-explorer-mcp-server](https://github.com/aarora79/aws-cost-explorer-mcp-server) | cloud | 127 | 0 | 1 | 1 | 1 | 5 | 3 | 11 | below cutoff |
| 2131 | [gimp-mcp](https://github.com/libreearth/gimp-mcp) | other | 126 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2132 | [specs-workflow-mcp](https://github.com/kingkongshot/specs-workflow-mcp) | other | 126 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2133 | [vscode-as-mcp-server](https://github.com/acomagu/vscode-as-mcp-server) | filesystem | 126 | 0 | 1 | 1 | 5 | 0 | 4 | 11 | below cutoff |
| 2134 | [claude-code-mcp-enhanced](https://github.com/grahama1970/claude-code-mcp-enhanced) | other | 125 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2135 | [payloadcmsmcp](https://github.com/disruption-hub/payloadcmsmcp) | other | 125 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2136 | [VisionCraft-MCP-Server](https://github.com/augmentedstartups/VisionCraft-MCP-Server) | other | 125 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2137 | [Yapi-MCP](https://github.com/lzsheng/Yapi-MCP) | other | 125 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2138 | [pubmedmcp](https://github.com/grll/pubmedmcp) | other | 123 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2139 | [unreal-mcp](https://github.com/runreal/unreal-mcp) | other | 122 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2140 | [mcp_server_wechat](https://github.com/panxingfeng/mcp_server_wechat) | comms | 120 | 0 | 1 | 1 | 1 | 5 | 3 | 11 | below cutoff |
| 2141 | [yingdao_mcp_server](https://github.com/ying-dao/yingdao_mcp_server) | other | 119 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2142 | [n8n-mcp-server](https://github.com/illuminaresolutions/n8n-mcp-server) | other | 118 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2143 | [cli](https://github.com/mcpgod/cli) | other | 115 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2144 | [Deepseek-Thinking-Claude-3.5-Sonnet-CLINE-MCP](https://github.com/newideas99/Deepseek-Thinking-Claude-3.5-Sonnet-CLINE-MCP) | other | 115 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2145 | [lldb-mcp](https://github.com/stass/lldb-mcp) | other | 114 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2146 | [divar-mcp](https://github.com/mmdju/divar-mcp) | search | 112 | 0 | 5 | 1 | 1 | 0 | 4 | 11 | below cutoff |
| 2147 | [mcp-miro](https://github.com/evalstate/mcp-miro) | other | 112 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2148 | [linkedin-mcpserver](https://github.com/felipfr/linkedin-mcpserver) | comms | 107 | 0 | 1 | 1 | 1 | 5 | 3 | 11 | below cutoff |
| 2149 | [mcpm](https://github.com/MCP-Club/mcpm) | other | 106 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2150 | [opnsense-mcp-server](https://github.com/Pixelworlds/opnsense-mcp-server) | other | 106 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2151 | [sqlite-explorer-fastmcp-mcp-server](https://github.com/hannesrudolph/sqlite-explorer-fastmcp-mcp-server) | database | 106 | 0 | 1 | 1 | 5 | 0 | 4 | 11 | below cutoff |
| 2152 | [woocommerce-mcp-server](https://github.com/techspawn/woocommerce-mcp-server) | other | 106 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2153 | [abaqus-mcp-server](https://github.com/jianzhichun/abaqus-mcp-server) | comms | 104 | 0 | 1 | 1 | 1 | 5 | 3 | 11 | below cutoff |
| 2154 | [alpha-vantage-mcp](https://github.com/berlinbra/alpha-vantage-mcp) | other | 104 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2155 | [fhir-mcp-server](https://github.com/the-momentum/fhir-mcp-server) | other | 102 | 0 | 1 | 1 | 3 | 5 | 1 | 11 | other |
| 2156 | [unreal-mcp](https://github.com/chongdashu/unreal-mcp) | other | 2,165 | 2 | 1 | 1 | 5 | 0 | 1 | 10 | other |
| 2157 | [arkon](https://github.com/nduckmink/arkon) | comms | 1,542 | 2 | 3 | 1 | 1 | 0 | 3 | 10 | below cutoff |
| 2158 | [qgis_mcp](https://github.com/jjsantos01/qgis_mcp) | other | 1,187 | 2 | 1 | 1 | 5 | 0 | 1 | 10 | other |
| 2159 | [xmcp](https://github.com/xdevplatform/xmcp) | other | 877 | 2 | 3 | 1 | 3 | 0 | 1 | 10 | other |
| 2160 | [mcp-remote-macos-use](https://github.com/baryhuang/mcp-remote-macos-use) | other | 493 | 1 | 1 | 1 | 1 | 5 | 1 | 10 | other |
| 2161 | [claude-modular](https://github.com/oxygen-fragment/claude-modular) | other | 286 | 1 | 1 | 1 | 1 | 5 | 1 | 10 | other |
| 2162 | [mcp-server-gemini](https://github.com/aliargun/mcp-server-gemini) | other | 267 | 1 | 1 | 1 | 1 | 5 | 1 | 10 | other |
| 2163 | [mcp-chat](https://github.com/PipedreamHQ/mcp-chat) | other | 197 | 0 | 3 | 3 | 3 | 0 | 1 | 10 | other |
| 2164 | [garmin-connect-mcp](https://github.com/Nicolasvegam/garmin-connect-mcp) | other | 195 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2165 | [mcp-server-manifest](https://github.com/Zomato/mcp-server-manifest) | other | 193 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2166 | [goshen-email](https://github.com/boringcomputers/goshen-email) | comms | 191 | 0 | 5 | 1 | 1 | 0 | 3 | 10 | below cutoff |
| 2167 | [serein-flow](https://github.com/fhhyyp/serein-flow) | other | 189 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2168 | [bocha-search-mcp](https://github.com/BochaAI/bocha-search-mcp) | search | 187 | 0 | 1 | 3 | 2 | 0 | 4 | 10 | below cutoff |
| 2169 | [boss-zhipin-mcp](https://github.com/Snseam/boss-zhipin-mcp) | other | 182 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2170 | [onshape-mcp](https://github.com/hedless/onshape-mcp) | other | 181 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2171 | [command](https://github.com/scopecraft/command) | docs | 173 | 0 | 1 | 1 | 3 | 0 | 5 | 10 | below cutoff |
| 2172 | [mcp-memory](https://github.com/Puliczek/mcp-memory) | memory | 170 | 0 | 1 | 1 | 4 | 0 | 4 | 10 | below cutoff |
| 2173 | [swiggy-mcp-server-manifest](https://github.com/Swiggy/swiggy-mcp-server-manifest) | other | 167 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2174 | [cursor-notebook-mcp](https://github.com/jbeno/cursor-notebook-mcp) | filesystem | 162 | 0 | 1 | 1 | 4 | 0 | 4 | 10 | below cutoff |
| 2175 | [mcp-jobs](https://github.com/mergedao/mcp-jobs) | other | 161 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2176 | [uwas](https://github.com/uwaserver/uwas) | other | 147 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2177 | [ai-video-pricing-index](https://github.com/watchingyourback1/ai-video-pricing-index) | other | 136 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2178 | [EnergyPlus-MCP](https://github.com/LBNL-ETA/EnergyPlus-MCP) | other | 136 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2179 | [jobspy-mcp-server](https://github.com/borgius/jobspy-mcp-server) | search | 136 | 0 | 3 | 1 | 2 | 0 | 4 | 10 | below cutoff |
| 2180 | [quran-mcp](https://github.com/quran/quran-mcp) | other | 135 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2181 | [mcp-voice-hooks](https://github.com/johnmatthewtennant/mcp-voice-hooks) | other | 131 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2182 | [familywell](https://github.com/bvdr/familywell) | other | 130 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2183 | [pentestMCP](https://github.com/RamKansal/pentestMCP) | other | 125 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2184 | [anki-mcp-server-addon](https://github.com/ankimcp/anki-mcp-server-addon) | other | 119 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2185 | [virtual-card-usdt-mcp-tool-use-ecosystem-billing-vcc](https://github.com/MelissiaCervone94583/virtual-card-usdt-mcp-tool-use-ecosystem-billing-vcc) | other | 119 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2186 | [maitaiyi](https://github.com/XRayLau1/maitaiyi) | other | 118 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2187 | [tauri-plugin-mcp](https://github.com/P3GLEG/tauri-plugin-mcp) | other | 117 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2188 | [mcp-edd-analytics-vantage](https://github.com/dhapat3927/mcp-edd-analytics-vantage) | other | 116 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2189 | [MCP4EDA](https://github.com/NellyW8/MCP4EDA) | docs | 116 | 0 | 1 | 1 | 3 | 0 | 5 | 10 | below cutoff |
| 2190 | [opentofu-mcp-server](https://github.com/opentofu/opentofu-mcp-server) | other | 116 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2191 | [tabby-vscode-agent](https://github.com/SteffMet/tabby-vscode-agent) | devtools | 112 | 0 | 1 | 1 | 3 | 0 | 5 | 10 | below cutoff |
| 2192 | [claude-code-handbook-ru](https://github.com/sfrangulov/claude-code-handbook-ru) | other | 110 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2193 | [reqable-mcp-server](https://github.com/reqable/reqable-mcp-server) | other | 110 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2194 | [MCPify](https://github.com/amarnath3003/MCPify) | other | 108 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2195 | [heimdall-mcp-server](https://github.com/lcbcFoo/heimdall-mcp-server) | memory | 105 | 0 | 1 | 1 | 4 | 0 | 4 | 10 | below cutoff |
| 2196 | [gdai-mcp-plugin-godot](https://github.com/3ddelano/gdai-mcp-plugin-godot) | other | 104 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2197 | [mcp-python-interpreter](https://github.com/yzfly/mcp-python-interpreter) | other | 104 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2198 | [memory-mcp-server](https://github.com/okooo5km/memory-mcp-server) | memory | 104 | 0 | 1 | 1 | 4 | 0 | 4 | 10 | below cutoff |
| 2199 | [gpt-image-2-6-mcp-server](https://github.com/fujc683/gpt-image-2-6-mcp-server) | other | 101 | 0 | 5 | 1 | 3 | 0 | 1 | 10 | other |
| 2200 | [MCP-Chinese-Getting-Started-Guide](https://github.com/liaokongVFX/MCP-Chinese-Getting-Started-Guide) | other | 3,589 | 3 | 1 | 1 | 3 | 0 | 1 | 9 | other |
| 2201 | [outlook-mcp](https://github.com/ryaker/outlook-mcp) | comms | 468 | 1 | 3 | 1 | 1 | 0 | 3 | 9 | below cutoff |
| 2202 | [Google-Scholar-MCP-Server](https://github.com/JackKuo666/Google-Scholar-MCP-Server) | search | 441 | 1 | 1 | 1 | 2 | 0 | 4 | 9 | below cutoff |
| 2203 | [lsbot](https://github.com/ruilisi/lsbot) | other | 403 | 1 | 3 | 1 | 3 | 0 | 1 | 9 | other |
| 2204 | [Ace-Mcp-Node](https://github.com/yeuxuan/Ace-Mcp-Node) | other | 360 | 1 | 3 | 1 | 3 | 0 | 1 | 9 | other |
| 2205 | [toleno-mcp](https://github.com/tolenonetwork/toleno-mcp) | other | 309 | 1 | 3 | 1 | 3 | 0 | 1 | 9 | other |
| 2206 | [geminimcp](https://github.com/GuDaStudio/geminimcp) | other | 289 | 1 | 1 | 3 | 3 | 0 | 1 | 9 | other |
| 2207 | [osp_marketing_tools](https://github.com/open-strategy-partners/osp_marketing_tools) | other | 271 | 1 | 1 | 3 | 3 | 0 | 1 | 9 | other |
| 2208 | [jebmcp](https://github.com/flankerhqd/jebmcp) | other | 263 | 1 | 3 | 1 | 3 | 0 | 1 | 9 | other |
| 2209 | [DrissionPageMCP](https://github.com/wxhzhwxhzh/DrissionPageMCP) | other | 241 | 1 | 3 | 1 | 3 | 0 | 1 | 9 | other |
| 2210 | [Sci-Hub-MCP-Server](https://github.com/JackKuo666/Sci-Hub-MCP-Server) | search | 204 | 1 | 1 | 1 | 2 | 0 | 4 | 9 | below cutoff |
| 2211 | [meta-mcp](https://github.com/brijr/meta-mcp) | other | 202 | 1 | 3 | 1 | 3 | 0 | 1 | 9 | other |
| 2212 | [mcptube](https://github.com/0xchamin/mcptube) | search | 170 | 0 | 3 | 1 | 1 | 0 | 4 | 9 | below cutoff |
| 2213 | [mcp-server-atlassian-bitbucket](https://github.com/aashari/mcp-server-atlassian-bitbucket) | search | 163 | 0 | 3 | 1 | 1 | 0 | 4 | 9 | below cutoff |
| 2214 | [selfhosted-supabase-mcp](https://github.com/HenkDz/selfhosted-supabase-mcp) | database | 138 | 0 | 3 | 1 | 1 | 0 | 4 | 9 | below cutoff |
| 2215 | [ZotLink](https://github.com/TonybotNi/ZotLink) | database | 137 | 0 | 1 | 1 | 3 | 0 | 4 | 9 | below cutoff |
| 2216 | [mcp-hubspot](https://github.com/baryhuang/mcp-hubspot) | other | 129 | 0 | 1 | 1 | 1 | 5 | 1 | 9 | other |
| 2217 | [awsome_kali_MCPServers](https://github.com/ccq1/awsome_kali_MCPServers) | other | 111 | 0 | 1 | 1 | 1 | 5 | 1 | 9 | other |
| 2218 | [mcp-server-chatsum](https://github.com/chatmcp/mcp-server-chatsum) | comms | 1,027 | 2 | 1 | 1 | 1 | 0 | 3 | 8 | below cutoff |
| 2219 | [web-search](https://github.com/pskill9/web-search) | search | 471 | 1 | 1 | 1 | 1 | 0 | 4 | 8 | below cutoff |
| 2220 | [renderdoc-mcp](https://github.com/Linkingooo/renderdoc-mcp) | other | 189 | 0 | 3 | 1 | 3 | 0 | 1 | 8 | other |
| 2221 | [quantdash-ai-stock](https://github.com/rancy777/quantdash-ai-stock) | other | 183 | 0 | 3 | 1 | 3 | 0 | 1 | 8 | other |
| 2222 | [xhs-mcp-server](https://github.com/aicu-icu/xhs-mcp-server) | other | 183 | 0 | 3 | 1 | 3 | 0 | 1 | 8 | other |
| 2223 | [stock-mcp](https://github.com/huweihua123/stock-mcp) | other | 178 | 0 | 3 | 1 | 3 | 0 | 1 | 8 | other |
| 2224 | [mcp-codex-dev](https://github.com/FYZAFH/mcp-codex-dev) | other | 167 | 0 | 3 | 1 | 3 | 0 | 1 | 8 | other |
| 2225 | [esp-mcp](https://github.com/horw/esp-mcp) | other | 163 | 0 | 3 | 1 | 3 | 0 | 1 | 8 | other |
| 2226 | [mcp-server-weaviate](https://github.com/weaviate/mcp-server-weaviate) | other | 162 | 0 | 3 | 1 | 3 | 0 | 1 | 8 | other |
| 2227 | [payram-mcp](https://github.com/PayRam/payram-mcp) | other | 157 | 0 | 5 | 1 | 1 | 0 | 1 | 8 | other |
| 2228 | [hypertool-mcp](https://github.com/toolprint/hypertool-mcp) | other | 156 | 0 | 1 | 1 | 3 | 2 | 1 | 8 | other |
| 2229 | [figma-mcp-server](https://github.com/TimHolden/figma-mcp-server) | devtools | 149 | 0 | 1 | 1 | 1 | 0 | 5 | 8 | below cutoff |
| 2230 | [proxypin-mcp-server](https://github.com/LunFengChen/proxypin-mcp-server) | other | 145 | 0 | 3 | 1 | 3 | 0 | 1 | 8 | other |
| 2231 | [dev-manager-mcp](https://github.com/BloopAI/dev-manager-mcp) | other | 140 | 0 | 1 | 3 | 3 | 0 | 1 | 8 | other |
| 2232 | [dify-plugin-agent-mcp_sse](https://github.com/junjiem/dify-plugin-agent-mcp_sse) | other | 139 | 0 | 3 | 1 | 3 | 0 | 1 | 8 | other |
| 2233 | [apple-mcp](https://github.com/griches/apple-mcp) | other | 136 | 0 | 3 | 1 | 3 | 0 | 1 | 8 | other |
| 2234 | [Fusion-360-MCP-Server](https://github.com/AuraFriday/Fusion-360-MCP-Server) | other | 132 | 0 | 3 | 1 | 3 | 0 | 1 | 8 | other |
| 2235 | [roundtable](https://github.com/yylo-dev/roundtable) | other | 129 | 0 | 1 | 3 | 3 | 0 | 1 | 8 | other |
| 2236 | [capcut-mcp-server](https://github.com/Atx-Guy/capcut-mcp-server) | other | 122 | 0 | 3 | 1 | 3 | 0 | 1 | 8 | other |
| 2237 | [mcp-baostock-server](https://github.com/HuggingAGI/mcp-baostock-server) | other | 118 | 0 | 3 | 1 | 3 | 0 | 1 | 8 | other |
| 2238 | [pinescript-mcp-server](https://github.com/cklose2000/pinescript-mcp-server) | other | 105 | 0 | 5 | 1 | 1 | 0 | 1 | 8 | other |
| 2239 | [searxng-mul-mcp](https://github.com/jae-jae/searxng-mul-mcp) | search | 104 | 0 | 1 | 1 | 2 | 0 | 4 | 8 | below cutoff |
| 2240 | [wechat-article-for-ai](https://github.com/bzd6661/wechat-article-for-ai) | comms | 104 | 0 | 3 | 1 | 1 | 0 | 3 | 8 | below cutoff |
| 2241 | [vnstock-agent](https://github.com/mrgoonie/vnstock-agent) | other | 103 | 0 | 3 | 1 | 3 | 0 | 1 | 8 | other |
| 2242 | [trvl](https://github.com/MikkoParkkola/trvl) | other | 102 | 0 | 5 | 1 | 1 | 0 | 1 | 8 | other |
| 2243 | [Vibe-Coder-MCP](https://github.com/freshtechbro/Vibe-Coder-MCP) | other | 102 | 0 | 1 | 1 | 3 | 2 | 1 | 8 | other |
| 2244 | [mcp-bench](https://github.com/Accenture/mcp-bench) | other | 520 | 1 | 1 | 1 | 3 | 0 | 1 | 7 | other |
| 2245 | [mcp-apple-notes](https://github.com/RafalWilinski/mcp-apple-notes) | other | 418 | 1 | 1 | 1 | 3 | 0 | 1 | 7 | other |
| 2246 | [Anemoi](https://github.com/Coral-Protocol/Anemoi) | other | 368 | 1 | 1 | 1 | 3 | 0 | 1 | 7 | other |
| 2247 | [TradingAgents-MCPmode](https://github.com/guangxiangdebizi/TradingAgents-MCPmode) | other | 344 | 1 | 1 | 1 | 3 | 0 | 1 | 7 | other |
| 2248 | [aider-mcp-server](https://github.com/disler/aider-mcp-server) | other | 311 | 1 | 1 | 1 | 3 | 0 | 1 | 7 | other |
| 2249 | [ticktick-mcp](https://github.com/jacepark12/ticktick-mcp) | other | 301 | 1 | 1 | 1 | 3 | 0 | 1 | 7 | other |
| 2250 | [video-editing-mcp](https://github.com/burningion/video-editing-mcp) | other | 297 | 1 | 1 | 1 | 3 | 0 | 1 | 7 | other |
| 2251 | [aws-mcp](https://github.com/RafalWilinski/aws-mcp) | cloud | 296 | 1 | 1 | 1 | 1 | 0 | 3 | 7 | below cutoff |
| 2252 | [dify-mcp-server](https://github.com/YanxingLiu/dify-mcp-server) | other | 278 | 1 | 1 | 1 | 3 | 0 | 1 | 7 | other |
| 2253 | [QMT-MCP](https://github.com/guangxiangdebizi/QMT-MCP) | other | 260 | 1 | 1 | 1 | 3 | 0 | 1 | 7 | other |
| 2254 | [discordmcp](https://github.com/v-3/discordmcp) | comms | 250 | 1 | 1 | 1 | 1 | 0 | 3 | 7 | below cutoff |
| 2255 | [penpot-mcp](https://github.com/montevive/penpot-mcp) | other | 243 | 1 | 1 | 1 | 3 | 0 | 1 | 7 | other |
| 2256 | [uber-eats-mcp-server](https://github.com/ericzakariasson/uber-eats-mcp-server) | other | 243 | 1 | 1 | 1 | 3 | 0 | 1 | 7 | other |
| 2257 | [gibber-mcp](https://github.com/antonpk1/gibber-mcp) | other | 216 | 1 | 1 | 1 | 3 | 0 | 1 | 7 | other |
| 2258 | [nano-agent](https://github.com/disler/nano-agent) | other | 205 | 1 | 1 | 1 | 3 | 0 | 1 | 7 | other |
| 2259 | [fetch-mcp](https://github.com/egoist/fetch-mcp) | search | 157 | 0 | 1 | 1 | 1 | 0 | 4 | 7 | below cutoff |
| 2260 | [node-code-sandbox-mcp](https://github.com/alfonsograziano/node-code-sandbox-mcp) | cloud | 155 | 0 | 1 | 1 | 2 | 0 | 3 | 7 | below cutoff |
| 2261 | [all-in-one-model-context-protocol](https://github.com/nguyenvanduocit/all-in-one-model-context-protocol) | search | 105 | 0 | 1 | 1 | 1 | 0 | 4 | 7 | below cutoff |
| 2262 | [cognition-wheel](https://github.com/Hormold/cognition-wheel) | other | 193 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2263 | [dify-plugin-tools-mcp_sse](https://github.com/junjiem/dify-plugin-tools-mcp_sse) | other | 186 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2264 | [MCP_CLI](https://github.com/romeoscript/MCP_CLI) | other | 181 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2265 | [mcp-server-weread](https://github.com/ChenyqThu/mcp-server-weread) | other | 169 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2266 | [mcp-summarizer](https://github.com/0xshellming/mcp-summarizer) | other | 166 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2267 | [-mcp-to-skill-converter](https://github.com/GBSOSS/-mcp-to-skill-converter) | other | 163 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2268 | [website-downloader](https://github.com/pskill9/website-downloader) | other | 158 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2269 | [quick-data-mcp](https://github.com/disler/quick-data-mcp) | other | 149 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2270 | [codeql-mcp](https://github.com/JordyZomer/codeql-mcp) | other | 148 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2271 | [freecad-mcp](https://github.com/contextform/freecad-mcp) | other | 145 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2272 | [gemini-cli-mcp-server](https://github.com/centminmod/gemini-cli-mcp-server) | other | 141 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2273 | [onenote-mcp](https://github.com/danosb/onenote-mcp) | other | 139 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2274 | [OfficeMCP](https://github.com/OfficeMCP/OfficeMCP) | comms | 137 | 0 | 1 | 1 | 1 | 0 | 3 | 6 | below cutoff |
| 2275 | [mcp-montano-server](https://github.com/lucasmontano/mcp-montano-server) | other | 133 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2276 | [beyond-mcp](https://github.com/disler/beyond-mcp) | other | 132 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2277 | [mcp-in-action](https://github.com/huangjia2019/mcp-in-action) | other | 131 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2278 | [mcp-client-server](https://github.com/willccbb/mcp-client-server) | other | 128 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2279 | [gsap-master-mcp-server](https://github.com/bruzethegreat/gsap-master-mcp-server) | other | 125 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2280 | [think-mcp-server](https://github.com/PhillipRt/think-mcp-server) | other | 125 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2281 | [modex](https://github.com/theronic/modex) | other | 123 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2282 | [ffmpeg-mcp](https://github.com/egoist/ffmpeg-mcp) | other | 122 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2283 | [minesweeper-mcp-server](https://github.com/tonypan2/minesweeper-mcp-server) | other | 106 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2284 | [mcp-hono-stateless](https://github.com/mhart/mcp-hono-stateless) | other | 102 | 0 | 1 | 1 | 3 | 0 | 1 | 6 | other |
| 2285 | [just-prompt](https://github.com/disler/just-prompt) | other | 735 | 1 | 1 | 1 | 1 | 0 | 1 | 5 | other |
| 2286 | [paws-on-mcp](https://github.com/hemanth/paws-on-mcp) | other | 327 | 1 | 1 | 1 | 1 | 0 | 1 | 5 | other |

## Decisions for Rahul

- Confirm the equal weights, the cap of 4 and the per-category floor (MCP-07).
- Confirm that shelf servers stay out of the shortlist rather than taking slots.
- The evaluate set for catalog work: git, chrome-devtools-mcp, playwright-mcp (#112), context7 (#115), codebase-memory-mcp, mcp-toolbox, mongodb-mcp-server, mcp-grafana and engram.
