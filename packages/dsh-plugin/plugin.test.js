import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'
import { apply, inject, name } from './index.js'

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8')
const pkg = JSON.parse(read('./package.json'))

function mount(withAccount = true) {
  const calls = { servers: [], skills: [], prompts: [], accounts: [] }
  apply({
    mcpManager: { register: (server, entry) => calls.servers.push({ server, ...entry }) },
    skills: { register: skill => calls.skills.push(skill) },
    systemPrompt: {
      getSectionOrder: section => { assert.equal(section, 'MCP_SERVERS'); return 42 },
      section: prompt => calls.prompts.push(prompt),
    },
    inject(services, connect) {
      assert.deepEqual(services, ['mcpAccounts'])
      if (withAccount) connect({
        effect: start => { calls.detach = start() },
        mcpAccounts: {
          register(account) {
            calls.accounts.push(account)
            return () => calls.accounts.splice(calls.accounts.indexOf(account), 1)
          },
        },
      })
    },
  })
  return calls
}

test('bundle inserts the published package without install hooks or runtime dependencies', () => {
  assert.equal(pkg.name, '@molecularrag/dsh-plugin')
  assert.equal(name, 'molecularrag')
  assert.equal(read(pkg.dsh.bundle.patch).trim(), "- insert:\n    - id: molecularrag\n      name: '@molecularrag/dsh-plugin'")
  assert.deepEqual(Object.keys(pkg.dependencies ?? {}), [])
  assert.deepEqual(Object.keys(pkg.scripts ?? {}), [])
  for (const locale of ['en', 'zh']) {
    assert.equal(JSON.parse(read('./locale/' + locale + '.json')).meta.title, 'MolecularRAG')
  }
})

test('one hosted server uses the host grant and on-demand loading, even without the account UI', () => {
  const calls = mount(false)
  assert.deepEqual(inject, ['mcpManager', 'systemPrompt', 'skills'])
  assert.deepEqual(calls.servers, [{
    server: name,
    transport: 'streamable-http',
    url: 'https://molecularrag.com/mcp/directory',
    oauth: { credentialKey: 'mcp-client/molecularrag' },
    toolLoading: 'on-demand',
  }])
  assert.match(calls.prompts[0].text, /In the Web profile, use Plugins/)
  assert.equal(calls.accounts.length, 0)
  assert.equal(calls.skills.length, 1)
})

test('the prompt routes to the exact release body and accounts for unconfirmed display', () => {
  const { skills: [skill], prompts: [prompt] } = mount()
  const file = read('./skills/study-from-books/SKILL.md').replaceAll('\r\n', '\n')
  assert.equal(file.match(/^  version: "([^"]+)"$/m)?.[1], pkg.version)
  assert.equal(skill.content.replaceAll('\r\n', '\n'), file.slice(file.indexOf('\n---\n') + 5).trim())
  assert.match(skill.content, /rights_confirmed/)
  assert.match(skill.content, /Citing and safety/)
  assert.equal(prompt.order, 42)
  assert.ok(prompt.text.includes(skill.name))
  assert.match(prompt.text, /mcp__molecularrag__/)
  assert.match(prompt.text, /viewer confirms display/)
})

test('the account belongs to this bundle and unloads with its service', () => {
  const { accounts, detach } = mount()
  assert.equal(accounts.length, 1)
  const [account] = accounts
  assert.equal(account.server, name)
  assert.equal(account.packageName, pkg.name)
  for (const locale of ['en', 'zh']) {
    assert.ok(account.copy.connect[locale])
    assert.ok(account.copy.signOut.body[locale])
    assert.ok(account.copy.detail.scope[locale])
  }
  detach()
  assert.equal(accounts.length, 0)
})

test('release check detects drift without modifying the packaged files', t => {
  const dir = mkdtempSync(join(tmpdir(), 'mr-release-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const skill = 'skills/study-from-books/SKILL.md'
  mkdirSync(join(dir, '.claude-plugin'))
  mkdirSync(join(dir, 'skills/study-from-books'), { recursive: true })
  const manifest = { name, version: pkg.version, license: 'Proprietary' }
  const save = () => writeFileSync(join(dir, '.claude-plugin/plugin.json'), JSON.stringify(manifest))
  save()
  writeFileSync(join(dir, '.mcp.json'), JSON.stringify({
    mcpServers: { molecularrag: { url: 'https://molecularrag.com/mcp/directory' } },
  }))
  for (const [file, target] of [[skill, skill], ['LICENSE', 'LICENSE'], ['icon.png', '.claude-plugin/icon.png']]) {
    writeFileSync(join(dir, target), readFileSync(new URL(file, import.meta.url)))
  }

  const check = () => execFileSync(process.execPath, [
    fileURLToPath(new URL('sync.mjs', import.meta.url)), dir, '--check',
  ], { encoding: 'utf8', stdio: 'pipe' })
  assert.match(check(), /verified 3 release files/)
  writeFileSync(join(dir, 'LICENSE'), 'changed')
  assert.throws(check, /LICENSE differs/)
  manifest.version = '0.0.0'
  save()
  assert.throws(check, /Align the package version/)
  assert.match(read('LICENSE'), /Proprietary License/)
})
