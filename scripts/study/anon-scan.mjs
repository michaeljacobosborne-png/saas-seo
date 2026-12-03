// Scan files for the name of any site in the study, or any company or agency the method records
// discuss. Used before anything about the study is made public.
//   node scripts/study/anon-scan.mjs <sites.jsonl> <extra-names.txt> <file> [<file> ...]
// Exits 1 if any name is found. Also lists domain-like strings so they can be read by eye.
import { readFileSync } from 'node:fs'

const [sitesPath, extraPath, ...files] = process.argv.slice(2)
const EXTRA = readFileSync(extraPath, 'utf8').split(/\r?\n/).map((x) => x.trim()).filter(Boolean)
const S = readFileSync(sitesPath, 'utf8').trim().split('\n').map(JSON.parse)

// Names that appear in the original method records and are not in sites.jsonl (excluded candidates, flagged rows) live in a
// file kept with the private study data, never in this repository: pass it as the second argument.
// Ordinary words and phrases that happen to be a site's name or domain root, matched by reading the hit.
const BENIGN = new Set(['position', 'geo agency uk'])
const names = new Set(EXTRA)
for (const s of S) {
  names.add(s.name)
  names.add(s.domain)
  names.add(s.domain.replace(/^www\./, '').split('.')[0])
}
const esc = (n) => n.replace(/[.*+?^${}()|[\]\\]/g, (c) => '\\' + c)

let hits = 0
for (const f of files) {
  const t = readFileSync(f, 'utf8')
  for (const n of names) {
    if (!n || n.length < 4 || BENIGN.has(n.toLowerCase())) continue
    const re = new RegExp('(^|[^A-Za-z0-9])' + esc(n) + '([^A-Za-z0-9]|$)', 'i')
    if (re.test(t)) {
      console.log(`${f.split(/[\\/]/).pop()}: contains ${JSON.stringify(n)}`)
      hits++
    }
  }
  const doms = [...new Set(t.match(/\b[a-z0-9-]+\.(?:com|io|co\.uk|co|uk|de|ai|net|org|agency|marketing|digital|nl|es)\b/gi) ?? [])]
  console.log(`${f.split(/[\\/]/).pop()}: domain-like strings: ${doms.join(', ') || 'none'}`)
}
console.log(`name hits: ${hits}`)
process.exit(hits ? 1 : 0)
