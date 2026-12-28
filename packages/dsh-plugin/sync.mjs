// Maintainer tool only. Consume the unpacked, validated Claude release.
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const [directory, flag, ...rest] = process.argv.slice(2)
if (!directory || (flag && flag !== '--check') || rest.length) {
  throw new Error('Usage: node sync.mjs <claude-plugin-directory> [--check]')
}
const source = resolve(directory)
const target = dirname(fileURLToPath(import.meta.url))
const read = file => readFileSync(join(source, file))
const manifest = JSON.parse(read('.claude-plugin/plugin.json'))
const pkg = JSON.parse(readFileSync(join(target, 'package.json')))
assert.equal(manifest.name, 'molecularrag')
assert.equal(manifest.license, 'Proprietary')
assert.equal(manifest.version, pkg.version, 'Align the package version with the reviewed release first')
assert.equal(JSON.parse(read('.mcp.json')).mcpServers.molecularrag.url, 'https://molecularrag.com/mcp/directory')
const path = 'skills/study-from-books/SKILL.md'
const skill = read(path)
assert.equal(skill.toString().match(/^  version: "([^"]+)"$/m)?.[1], pkg.version)
assert.match(skill.toString(), /^---\r?\nname: study-from-books\r?\n[\s\S]+?\r?\n---\r?\n/)
const files = [[path, skill], ['icon.png', read('.claude-plugin/icon.png')], ['LICENSE', read('LICENSE')]]
for (const [file, bytes] of files) {
  const out = join(target, file)
  if (flag === '--check') {
    assert.ok(readFileSync(out).equals(bytes), file + ' differs from the release')
  } else {
    mkdirSync(dirname(out), { recursive: true })
    writeFileSync(out, bytes)
  }
}
console.log(pkg.version, flag ? 'verified' : 'copied', files.length, 'release files')
