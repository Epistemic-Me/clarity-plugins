# Clarity Plugins

Official public plugins for **Clarity Align** ([align.heyclarity.dev](https://align.heyclarity.dev)) across **Claude Code**, **Cursor**, **OpenAI Codex**, **VS Code / GitHub Copilot**, and **Grok CLI**.

Keep your agents aligned by compounding your context and judgment so every agent run makes the next one better toward your goals. Baseline and improve with subjective benchmarks tailored to your AI workflows.

All clients connect directly to the hosted Streamable HTTP MCP server (`https://align.heyclarity.dev/mcp`) using OAuth 2.1 with PKCE S256. No local Python, `uvx`, Node runtime, or static token is required on macOS, Windows (PowerShell / WSL), or Linux.

## Direct Installation

### Claude Code

Add the plugin marketplace and install `clarity-align`:

```sh
/plugin marketplace add Epistemic-Me/clarity-plugins
/plugin install clarity-align@heyclarity
```

Or register the remote MCP server directly:

```sh
claude mcp add --transport http --scope user clarity-align https://align.heyclarity.dev/mcp
```

Then run `/mcp` in Claude Code to complete browser OAuth sign-in.

### Google Antigravity

Copy `antigravity/clarity-align/` into your Antigravity plugins directory (`plugin.json`, `assets/logo.svg`, `mcp_config.json`, `skills/clarity-align/SKILL.md`, `rules/AGENTS.md`):

```sh
git clone https://github.com/Epistemic-Me/clarity-plugins /tmp/clarity-plugins
mkdir -p ~/.gemini/config/plugins
cp -R /tmp/clarity-plugins/antigravity/clarity-align ~/.gemini/config/plugins/clarity-align
rm -rf /tmp/clarity-plugins
```

### Cursor

- **One-click deeplink:** `cursor://anysphere.cursor-deeplink/mcp/install?name=clarity-align&config=eyJ1cmwiOiJodHRwczovL2FsaWduLmhleWNsYXJpdHkuZGV2L21jcCJ9`
- **Plugin catalog:** `.cursor-plugin/marketplace.json` -> `./plugins/clarity-align`

### OpenAI Codex

```sh
codex mcp add clarity-align --url https://align.heyclarity.dev/mcp
codex mcp login clarity-align
```

Or install from the repository plugin catalog at `.agents/plugins/marketplace.json` (`./plugins/clarity-align`).

### VS Code / GitHub Copilot

- **One-click install:** `https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522clarity-align%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Falign.heyclarity.dev%252Fmcp%2522%257D`

### Grok CLI

- **Grok CLI:** `grok mcp add --transport http clarity-align https://align.heyclarity.dev/mcp`

## Repository Contents

- `plugins/clarity-align/` — shared Clarity Align manifests, remote MCP configs, and `SKILL.md` ([plugin README](./plugins/clarity-align/README.md))
- `antigravity/clarity-align/` — Google Antigravity plugin bundle (`plugin.json`, `mcp_config.json`, `assets/logo.svg`, `skills/`, `rules/AGENTS.md`)
- `.claude-plugin/marketplace.json` — Claude Code marketplace catalog
- `.cursor-plugin/marketplace.json` — Cursor marketplace catalog
- `.agents/plugins/marketplace.json` — OpenAI Codex plugin catalog
- `server.json` — Official MCP Registry manifest (`dev.heyclarity/align`)

## License

Licensed under the [MIT License](./LICENSE).
