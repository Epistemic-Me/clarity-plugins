import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..')
const pluginRoot = join(repoRoot, 'plugins', 'clarity')
const ALIGN_MCP_URL = 'https://align.heyclarity.dev/mcp'

function readJson(filePath) {
  assert.ok(existsSync(filePath), `Missing file: ${filePath}`)
  return JSON.parse(readFileSync(filePath, 'utf8'))
}

test('mcp.json (Agent Plugins 1.0) and .mcp.json (Claude/Cursor) share the Clarity URL with zero uvx or tokens', () => {
  const agentMcpRaw = readFileSync(join(pluginRoot, 'mcp.json'), 'utf8')
  const agentMcp = JSON.parse(agentMcpRaw)
  assert.equal(agentMcp.$schema, 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json')
  assert.deepEqual(agentMcp.mcpServers['clarity'], {
    type: 'streamable-http',
    url: ALIGN_MCP_URL,
  })
  assert.doesNotMatch(agentMcpRaw, /uvx|token|bearer|command/i)

  const claudeMcpRaw = readFileSync(join(pluginRoot, '.mcp.json'), 'utf8')
  const claudeMcp = JSON.parse(claudeMcpRaw)
  assert.deepEqual(claudeMcp.mcpServers['clarity'], {
    type: 'http',
    url: ALIGN_MCP_URL,
  })
  assert.doesNotMatch(claudeMcpRaw, /uvx|token|bearer|command/i)
})

test('Codex, Claude Code, and Cursor manifests conform to schema and share version, URL, and skills', () => {
  const codex = readJson(join(pluginRoot, 'plugin.json'))
  const claude = readJson(join(pluginRoot, '.claude-plugin', 'plugin.json'))
  const cursor = readJson(join(pluginRoot, '.cursor-plugin', 'plugin.json'))

  for (const manifest of [codex, claude, cursor]) {
    assert.equal(manifest.name, 'clarity')
    assert.equal(manifest.version, codex.version)
    assert.match(manifest.version, /^\d+\.\d+\.\d+$/)
    assert.equal(manifest.homepage, 'https://align.heyclarity.dev')
    assert.equal(manifest.description, codex.description)
  }

  // Agent Plugins 1.0 schema sets additionalProperties: false (no top-level skills or mcpServers).
  assert.equal(codex.$schema, 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json')
  assert.equal('skills' in codex, false)
  assert.equal('mcpServers' in codex, false)
  assert.equal(codex.extensions['com.openai'].mcp, './mcp.json')
  assert.equal(codex.extensions['com.openai'].requires_local_executor, false)
  assert.equal(codex.extensions['com.openai'].interface.displayName, 'Clarity')

  for (const manifest of [claude, cursor]) {
    assert.equal(manifest.mcpServers, './.mcp.json')
    assert.equal(manifest.skills, './skills/')
  }
  assert.equal(cursor.displayName, 'Clarity')
  assert.equal('$schema' in cursor, false)
})

test('all three root marketplace catalogs and server.json match version and resolve clarity', () => {
  const codex = readJson(join(pluginRoot, 'plugin.json'))

  const codexMarket = readJson(join(repoRoot, '.agents', 'plugins', 'marketplace.json'))
  const codexEntry = codexMarket.plugins.find((p) => p.name === 'clarity')
  assert.ok(codexEntry, 'clarity missing from .agents/plugins/marketplace.json')
  assert.equal(codexEntry.source.path, './plugins/clarity')

  const claudeMarket = readJson(join(repoRoot, '.claude-plugin', 'marketplace.json'))
  const claudeEntry = claudeMarket.plugins.find((p) => p.name === 'clarity')
  assert.ok(claudeEntry, 'clarity missing from .claude-plugin/marketplace.json')
  assert.equal(claudeEntry.source, './plugins/clarity')
  assert.equal(claudeEntry.version, codex.version)

  const cursorMarket = readJson(join(repoRoot, '.cursor-plugin', 'marketplace.json'))
  const cursorEntry = cursorMarket.plugins.find((p) => p.name === 'clarity')
  assert.ok(cursorEntry, 'clarity missing from .cursor-plugin/marketplace.json')
  assert.equal(cursorEntry.source, './plugins/clarity')
  assert.equal(cursorEntry.version, codex.version)

  const server = readJson(join(repoRoot, 'server.json'))
  assert.equal(server.$schema, 'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json')
  assert.equal(server.name, 'dev.heyclarity/clarity')
  assert.equal(server.title, 'Clarity')
  assert.equal(server.version, codex.version)
  assert.equal(server.websiteUrl, 'https://align.heyclarity.dev')
  assert.deepEqual(server.remotes, [
    {
      type: 'streamable-http',
      url: ALIGN_MCP_URL,
    },
  ])
})

test('portable SKILL.md and README use Streamable HTTP /mcp and valid encoded deeplinks', () => {
  const skill = readFileSync(join(pluginRoot, 'skills', 'clarity', 'SKILL.md'), 'utf8')
  assert.match(skill, /^---\r?\nname: clarity\r?\ndescription: .+\r?\n---/m)
  assert.ok(skill.includes(ALIGN_MCP_URL))
  assert.ok(skill.includes('align_whoami'))
  assert.doesNotMatch(skill, /--default-index|pip install/i)

  const readme = readFileSync(join(pluginRoot, 'README.md'), 'utf8')
  const expectedCursorB64 = Buffer.from(JSON.stringify({ url: ALIGN_MCP_URL }), 'utf8').toString('base64')
  assert.ok(readme.includes(`cursor://anysphere.cursor-deeplink/mcp/install?name=clarity&config=${expectedCursorB64}`))
  const vscodeDeeplink = `vscode:mcp/install?${encodeURIComponent(JSON.stringify({ name: 'clarity', type: 'http', url: ALIGN_MCP_URL }))}`
  const expectedRedirect = `https://vscode.dev/redirect?url=${encodeURIComponent(vscodeDeeplink)}`
  assert.ok(readme.includes(expectedRedirect), `README must contain properly encoded ${expectedRedirect}`)
})

test('root LICENSE and all 5 manifest/catalog license fields declare MIT', () => {
  const licensePath = join(repoRoot, 'LICENSE')
  assert.ok(existsSync(licensePath), `Missing root LICENSE: ${licensePath}`)
  const licenseText = readFileSync(licensePath, 'utf8')
  assert.ok(licenseText.includes('MIT License'))
  assert.ok(licenseText.includes('Copyright (c) 2026 Epistemic Me, Inc.'))
  assert.ok(licenseText.includes('Permission is hereby granted, free of charge'))

  const claudeMarket = readJson(join(repoRoot, '.claude-plugin', 'marketplace.json'))
  const cursorMarket = readJson(join(repoRoot, '.cursor-plugin', 'marketplace.json'))
  const codexPlugin = readJson(join(pluginRoot, 'plugin.json'))
  const claudePlugin = readJson(join(pluginRoot, '.claude-plugin', 'plugin.json'))
  const cursorPlugin = readJson(join(pluginRoot, '.cursor-plugin', 'plugin.json'))

  assert.equal(claudeMarket.plugins.find((p) => p.name === 'clarity')?.license, 'MIT')
  assert.equal(cursorMarket.plugins.find((p) => p.name === 'clarity')?.license, 'MIT')
  assert.equal(codexPlugin.license, 'MIT')
  assert.equal(claudePlugin.license, 'MIT')
  assert.equal(cursorPlugin.license, 'MIT')
})

test('Antigravity plugin bundle matches version, remote URL, transparent SVG logo, and skill parity', () => {
  const antigravityRoot = join(repoRoot, 'antigravity', 'clarity')
  const codexPlugin = readJson(join(pluginRoot, 'plugin.json'))
  const agManifest = readJson(join(antigravityRoot, 'plugin.json'))
  const agMcpRaw = readFileSync(join(antigravityRoot, 'mcp_config.json'), 'utf8')
  const agMcp = JSON.parse(agMcpRaw)

  assert.equal(agManifest.name, 'clarity')
  assert.equal(agManifest.displayName, 'Clarity')
  assert.equal(agManifest.version, codexPlugin.version)
  assert.equal(agManifest.logo, 'assets/logo.svg')
  assert.equal(agManifest.homepage, 'https://align.heyclarity.dev')
  assert.equal(agManifest.author?.url, 'https://heyclarity.dev')
  assert.ok(Array.isArray(agManifest.suggestedPrompts) && agManifest.suggestedPrompts.length === 3)
  assert.deepEqual(agMcp.mcpServers['clarity'], { serverUrl: ALIGN_MCP_URL })
  assert.doesNotMatch(agMcpRaw, /uvx|token|bearer|command/i)

  const logoSvg = readFileSync(join(antigravityRoot, 'assets', 'logo.svg'), 'utf8')
  assert.ok(logoSvg.includes('<svg') && logoSvg.toLowerCase().includes('#5b785e'))
  assert.equal(/<rect\b|<script\b/i.test(logoSvg), false)

  const agSkill = readFileSync(join(antigravityRoot, 'skills', 'clarity', 'SKILL.md'), 'utf8')
  const sharedSkill = readFileSync(join(pluginRoot, 'skills', 'clarity', 'SKILL.md'), 'utf8')
  assert.equal(agSkill, sharedSkill)

  const agInterviewSkill = readFileSync(join(antigravityRoot, 'skills', 'interview', 'SKILL.md'), 'utf8')
  const sharedInterviewSkill = readFileSync(join(pluginRoot, 'skills', 'interview', 'SKILL.md'), 'utf8')
  assert.equal(agInterviewSkill, sharedInterviewSkill)

  const agRules = readFileSync(join(antigravityRoot, 'rules', 'AGENTS.md'), 'utf8')
  assert.ok(agRules.trim().length > 0)
  assert.equal(/^---\r?\n/.test(agRules), false)
})

test('interview SKILL.md (CLA-3517) enforces ranked max-5 goal/risk flow, proposed-only writes, second-run skipping, and README coverage', () => {
  const interviewPath = join(pluginRoot, 'skills', 'interview', 'SKILL.md')
  assert.ok(existsSync(interviewPath), `Missing file: ${interviewPath}`)
  const skill = readFileSync(interviewPath, 'utf8')

  assert.match(skill, /^---\r?\nname: interview\r?\ndescription: .+\r?\n---/m)
  assert.ok(skill.includes('harness_get_interview_gaps'))
  assert.ok(skill.includes('harness_record_interview_answers'))
  assert.ok(skill.includes('clarity interview gaps'))
  assert.ok(skill.includes('clarity interview answer'))
  assert.match(skill, /at most 5 questions/i)
  assert.match(skill, /\bgoal\b/i)
  assert.match(skill, /\brisk\b/i)
  assert.ok(skill.includes('approval_state: "proposed"'))
  assert.ok(skill.includes('pending_approval'))
  assert.ok(skill.includes('clarity_index_measured'))
  assert.ok(skill.includes('submissions'))
  assert.match(skill, /never approve or activate/i)
  assert.match(skill, /second time|subsequent runs/i)
  assert.match(skill, /person_only/i)
  assert.ok(skill.includes('Kenji'))
  assert.ok(skill.includes('Mira'))
  assert.doesNotMatch(skill, /--default-index|pip install|\buvx\b/i)

  const pluginReadme = readFileSync(join(pluginRoot, 'README.md'), 'utf8')
  const agReadme = readFileSync(join(repoRoot, 'antigravity', 'clarity', 'README.md'), 'utf8')
  const rootReadme = readFileSync(join(repoRoot, 'README.md'), 'utf8')
  for (const [label, text] of [
    ['plugins/clarity/README.md', pluginReadme],
    ['antigravity/clarity/README.md', agReadme],
    ['README.md', rootReadme],
  ]) {
    assert.ok(text.includes('skills/interview/SKILL.md'), `${label} must document skills/interview/SKILL.md`)
  }
})
