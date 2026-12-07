import fs from 'node:fs'
import path from 'node:path'

const dir = path.resolve('src/simulations')
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.tsx'))

const emoji = /[\u{1F000}-\u{1FAFF}\u{2300}-\u{23FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE00}-\u{FE0F}\u{200D}\u{20E3}]/gu

function polish(source) {
  let s = source
  s = s.replace(/\bdone \? '✓'/g, "done ? 'OK'")
  s = s.replace(/\bisFilled \? '✓'/g, "isFilled ? 'OK'")
  s = s.replace(/[A-Za-z0-9_\[\]'.]+\.emoji\b/g, "''")
  s = s.replace(/\n\s*emoji:\s*string\n/g, '\n')
  s = s.replace(/emoji:\s*string;\s*/g, '')
  s = s.replace(/\s*emoji:\s*'[^']*',?\n/g, '\n')
  s = s.replace(/\{''\}/g, '')
  s = s.replace(emoji, '')
  s = s.replace(/[↺✕✖★⭐✔✓▸▹▶]/g, '')
  s = s.replace(/' +/g, "'")
  s = s.replace(/ +'/g, "'")
  s = s.replace(/style=\{\{[^}]*dashed #6366f1[^}]*\}\}/g, 'className="sim-add-btn"')
  s = s.replace(
    /<button\b([^>]*?)style=\{\{[^}]*#(?:dc2626|9ca3af)[^}]*\}\}([^>]*)>/g,
    '<button$1 className="sim-icon-btn" aria-label="Supprimer"$2>',
  )
  s = s.replace(
    /(<button\b[^>]*className="sim-icon-btn"[^>]*>)\s*<\/button>/g,
    '$1Suppr.</button>',
  )
  s = s.replace(/,?\s*borderLeft:\s*(?:`[^`]*`|'[^']*')/g, '')
  s = s.replace(/,?\s*borderTop:\s*`4px solid [^`]*`/g, '')
  s = s.replace(/,?\s*borderTop:\s*'4px solid [^']*'/g, '')
  s = s.replace(/\s*sim-card--accent/g, '')
  s = s.replaceAll('#6366f1', '#1d4ed8')
  s = s.replaceAll('#4f46e5', '#1e40af')
  s = s.replaceAll('#8b5cf6', '#334155')
  s = s.replaceAll('#ede9fe', '#e8eef8')
  s = s.replaceAll('#f5f3ff', '#f4f7fb')
  s = s.replaceAll('#e0e7ff', '#e6eefc')
  s = s.replaceAll('#c7d2fe', '#d5deea')
  s = s.replaceAll('#f8faff', '#f7f9fc')
  s = s.replace(/en violet/g, 'en bleu')
  s = s.replace(/>\s*Réinitialiser/g, '>\n        Réinitialiser')
  s = s.replace(/[ \t]+\n/g, '\n')
  return s
}

for (const file of files) {
  if (file === 'SimulationPanel.tsx') continue
  const full = path.join(dir, file)
  const next = polish(fs.readFileSync(full, 'utf8'))
  fs.writeFileSync(full, next)
  console.log(file)
}
