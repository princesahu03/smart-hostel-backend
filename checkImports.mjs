import { execSync } from 'child_process'
import fs from 'fs'
import path from 'path'

const tracked = new Set(
  execSync('git ls-files', { encoding: 'utf8' })
    .split('\n').map((s) => s.trim()).filter(Boolean)
)
const root = process.cwd()
let bad = 0

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? e.name === 'node_modules' ? [] : walk(path.join(dir, e.name))
      : [path.join(dir, e.name)]
  )

for (const file of walk(path.join(root, 'src')).filter((f) => f.endsWith('.js'))) {
  const text = fs.readFileSync(file, 'utf8')
  for (const m of text.matchAll(/from\s+['"](\.[^'"]+)['"]/g)) {
    const target = path
      .relative(root, path.resolve(path.dirname(file), m[1]))
      .split(path.sep).join('/')
    if (!tracked.has(target)) {
      bad++
      console.log(`${path.relative(root, file)} imports ${m[1]} -> git mein "${target}" nahi mila`)
    }
  }
}
console.log(bad ? `${bad} problem(s) mili` : 'Saare imports git ki files se match karte hain')