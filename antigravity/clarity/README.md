# Clarity — Google Antigravity Plugin

Native Antigravity plugin bundle for **Clarity** ([align.heyclarity.dev](https://align.heyclarity.dev)).

Keep your agents aligned by compounding your context and judgment so every agent run makes the next one better toward your goals. Baseline and improve with subjective benchmarks tailored to your AI workflows.

## Install

Copy this directory (`antigravity/clarity/`) into your Antigravity plugins folder:

```sh
mkdir -p ~/.gemini/config/plugins
cp -R antigravity/clarity ~/.gemini/config/plugins/clarity
```

Then connect the `clarity` MCP server (`https://align.heyclarity.dev/mcp`) via OAuth sign-in when prompted, and run any starter prompt or invoke the `clarity` skill.

## Included components

- `plugin.json` — Antigravity manifest (`displayName: "Clarity"`, `logo: "assets/logo.svg"`, starter prompts)
- `assets/logo.svg` — square Clarity star mark (`#5b785e`, transparent background, 10% margin)
- `mcp_config.json` — remote Streamable HTTP MCP connection to `https://align.heyclarity.dev/mcp`
- `skills/clarity/SKILL.md` — Clarity workflow skill
- `skills/interview/SKILL.md` — `/cl:interview` self-model gap interview skill (max 5 goal/risk-named questions per run, proposed beliefs only)
- `rules/AGENTS.md` — approval-first publishing and secret-hygiene rules
