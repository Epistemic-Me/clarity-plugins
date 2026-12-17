# Clarity Align — Google Antigravity Plugin

Native Antigravity plugin bundle for **Clarity Align** ([align.heyclarity.dev](https://align.heyclarity.dev)).

Keep your agents aligned by compounding your context and judgment so every agent run makes the next one better toward your goals. Baseline and improve with subjective benchmarks tailored to your AI workflows.

## Install

Copy this directory (`antigravity/clarity-align/`) into your Antigravity plugins folder:

```sh
mkdir -p ~/.gemini/config/plugins
cp -R antigravity/clarity-align ~/.gemini/config/plugins/clarity-align
```

Then connect the `clarity-align` MCP server (`https://align.heyclarity.dev/mcp`) via OAuth sign-in when prompted, and run any starter prompt or invoke the `clarity-align` skill.

## Included components

- `plugin.json` — Antigravity manifest (`displayName: "Clarity"`, `logo: "assets/logo.svg"`, starter prompts)
- `assets/logo.svg` — square Clarity star mark (`#5b785e`, transparent background, 10% margin)
- `mcp_config.json` — remote Streamable HTTP MCP connection to `https://align.heyclarity.dev/mcp`
- `skills/clarity-align/SKILL.md` — Clarity Align workflow skill
- `rules/AGENTS.md` — approval-first publishing and secret-hygiene rules
