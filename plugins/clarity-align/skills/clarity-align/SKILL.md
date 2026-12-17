---
name: clarity-align
description: Connect to Clarity Align over remote Streamable HTTP MCP, review artifacts, draft comments in chat, and publish only approved edits.
---

# Clarity Align

Keep your agents aligned by compounding your context and judgment so every agent run makes the next one better toward your goals. Baseline and improve with subjective benchmarks tailored to your AI workflows.

## Remote MCP connection

- Endpoint: `https://align.heyclarity.dev/mcp` (Streamable HTTP)
- Authentication: OAuth 2.1 with PKCE S256 (no local Python/`uvx`, no Node runtime, and no static token required)
- Supported OSes: macOS, Windows (PowerShell / WSL), and Linux

## First-time verification

1. Confirm the remote MCP server `clarity-align` points to `https://align.heyclarity.dev/mcp`.
2. Complete the browser OAuth sign-in prompt if your coding tool asks you to sign in.
3. Call `align_whoami` and confirm the signed-in account before reading or editing artifacts.

## Review and publish workflow

1. Read artifacts with `align_read_artifact`, or list and search with `align_list_artifacts`, `align_search_artifacts`, and `align_read_inbox`.
2. Draft comments or edits in chat first so the person can review them.
3. Post comments or update artifacts (`align_create_artifact`, `align_replace_artifact`, `align_edit_block`, `align_append_section`) only after explicit approval.
4. Never paste secrets, credentials, or private tokens into artifacts or comments.
