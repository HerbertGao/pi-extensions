import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"

const skillRoot = join(
  fileURLToPath(new URL("..", import.meta.url)),
  "packages/pi-impeccable/skills/impeccable/reference",
)

function readRef(name) {
  return readFileSync(join(skillRoot, name), "utf8")
}

test("critique and audit references persist reports through --meta files", () => {
  const critique = readRef("critique.md")
  assert.match(
    critique,
    /--meta <meta-file>/,
    "critique must document a separate metadata file for critique-storage",
  )
  assert.match(
    critique,
    /never put page text in a shell command/,
    "critique must forbid shell-embedded page text",
  )

  const audit = readRef("audit.md")
  assert.match(
    audit,
    /--meta <meta-file>/,
    "audit must document a separate metadata file for audit-storage",
  )
  assert.match(
    audit,
    /Never put page text such as the title inside a shell command/,
    "audit must forbid shell-embedded page text",
  )

  const auditNative = readRef("audit.native.md")
  assert.match(auditNative, /--meta <meta-file>/)
  assert.match(auditNative, /<<'IMPECCABLE_META'/)
})
