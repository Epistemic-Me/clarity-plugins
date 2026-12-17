# Clarity Align Plugin

Single-source plugin bundle for Clarity Align across **OpenAI Codex**, **Claude Code**, **Cursor**, **VS Code / GitHub Copilot**, and **Grok CLI**.

Keep your agents aligned by compounding your context and judgment so every agent run makes the next one better toward your goals. Baseline and improve with subjective benchmarks tailored to your AI workflows.

All manifests point to the same remote Streamable HTTP MCP server (`https://align.heyclarity.dev/mcp`) with OAuth 2.1 + PKCE S256. No local Python, `uvx`, or static token is required on macOS, Windows (PowerShell / WSL), or Linux.

## Quick install

- **Claude Code (plugin marketplace):** `/plugin marketplace add Epistemic-Me/clarity-plugins` then `/plugin install clarity-align@heyclarity`
- **Claude Code (direct MCP):** `claude mcp add --transport http --scope user clarity-align https://align.heyclarity.dev/mcp` (then run `/mcp` to sign in)
- **OpenAI Codex:** `codex mcp add clarity-align --url https://align.heyclarity.dev/mcp` then `codex mcp login clarity-align`
- **Google Antigravity:** Copy `antigravity/clarity-align/` from `Epistemic-Me/clarity-plugins` into `~/.gemini/config/plugins/clarity-align` (`plugin.json`, `mcp_config.json`, `assets/logo.svg`, `skills/clarity-align/SKILL.md`, `rules/AGENTS.md`)
- **Cursor (one-click deeplink):** `cursor://anysphere.cursor-deeplink/mcp/install?name=clarity-align&config=eyJ1cmwiOiJodHRwczovL2FsaWduLmhleWNsYXJpdHkuZGV2L21jcCJ9`
- **VS Code / GitHub Copilot (one-click link):** `https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522clarity-align%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Falign.heyclarity.dev%252Fmcp%2522%257D`
- **Grok CLI:** `grok mcp add --transport http clarity-align https://align.heyclarity.dev/mcp`

## Files

- `mcp.json` — Agent Plugins 1.0 / Codex Streamable HTTP MCP configuration (`type: streamable-http`)
- `.mcp.json` — Claude Code & Cursor Streamable HTTP MCP configuration (`type: http`)
- `plugin.json` — Agent Plugins 1.0 + OpenAI Codex manifest
- `.claude-plugin/plugin.json` — Claude Code plugin manifest
- `.cursor-plugin/plugin.json` — Cursor Plugin Marketplace manifest
- `skills/clarity-align/SKILL.md` — shared cross-agent skill
