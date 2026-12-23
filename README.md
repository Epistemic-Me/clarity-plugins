# Clarity Plugins

Official public plugins for **Clarity** ([align.heyclarity.dev](https://align.heyclarity.dev)) across **Claude Code**, **Cursor**, **OpenAI Codex**, **VS Code / GitHub Copilot**, **Google Antigravity**, and **Grok CLI**.

Keep your agents aligned by compounding your context and judgment so every agent run makes the next one better toward your goals. Baseline and improve with subjective benchmarks tailored to your AI workflows.

All clients connect directly to the hosted Streamable HTTP MCP server (`https://align.heyclarity.dev/mcp`) using OAuth 2.1 with PKCE S256. No local Python, `uvx`, Node runtime, or static token is required on macOS, Windows (PowerShell / WSL), or Linux.

## Direct Installation

### Claude Code

Choose **one** option below (running both creates duplicate `clarity` MCP entries):

- **Option 1 — Plugin marketplace (recommended):**

```sh
/plugin marketplace add Epistemic-Me/clarity-plugins
/plugin install clarity@heyclarity
```

Then run `/mcp` (or `claude mcp login plugin:clarity:clarity`) to complete browser OAuth sign-in.

- **Option 2 — Direct remote MCP:**

```sh
claude mcp add --transport http --scope user clarity https://align.heyclarity.dev/mcp
```

Then run `/mcp` (or `claude mcp login clarity`) to complete browser OAuth sign-in.

### Google Antigravity

Copy `antigravity/clarity/` into your Antigravity plugins directory (`plugin.json`, `assets/logo.svg`, `mcp_config.json`, `skills/clarity/SKILL.md`, `rules/AGENTS.md`):

```sh
git clone https://github.com/Epistemic-Me/clarity-plugins /tmp/clarity-plugins
mkdir -p ~/.gemini/config/plugins
cp -R /tmp/clarity-plugins/antigravity/clarity ~/.gemini/config/plugins/clarity
rm -rf /tmp/clarity-plugins
```

### Cursor / Grok Build

- **One-click deeplink:** `cursor://anysphere.cursor-deeplink/mcp/install?name=clarity&config=eyJ1cmwiOiJodHRwczovL2FsaWduLmhleWNsYXJpdHkuZGV2L21jcCJ9`
- **Plugin catalog:** `.cursor-plugin/marketplace.json` -> `./plugins/clarity`

*(As of Dec 2026, Homebrew's `cursor` cask installs `Grok Build.app` (`grok-build-app`), which registers the `cursor://` scheme.)*

### OpenAI Codex

```sh
codex mcp add clarity --url https://align.heyclarity.dev/mcp
```

On macOS Codex CLI `>= 0.179`, `codex mcp add` starts browser OAuth automatically. Run `codex mcp login clarity` on older versions, headless/Linux environments, or to re-authenticate.

Or install from the repository plugin catalog at `.agents/plugins/marketplace.json` (`./plugins/clarity`).

### VS Code / GitHub Copilot

- **One-click install:** `https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522clarity%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Falign.heyclarity.dev%252Fmcp%2522%257D`

### Grok CLI

- **Grok CLI:** `grok mcp add --transport http clarity https://align.heyclarity.dev/mcp`

## Repository Contents

- `plugins/clarity/` — shared Clarity manifests, remote MCP configs, and `SKILL.md` ([plugin README](./plugins/clarity/README.md))
- `antigravity/clarity/` — Google Antigravity plugin bundle (`plugin.json`, `mcp_config.json`, `assets/logo.svg`, `skills/`, `rules/AGENTS.md`)
- `.claude-plugin/marketplace.json` — Claude Code marketplace catalog
- `.cursor-plugin/marketplace.json` — Cursor marketplace catalog
- `.agents/plugins/marketplace.json` — OpenAI Codex plugin catalog
- `server.json` — Official MCP Registry manifest (`dev.heyclarity/clarity`)

## License

Licensed under the [MIT License](./LICENSE).
