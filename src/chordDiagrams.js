import { noteIndex } from './musicTheory.js'

// Standard tuning, low E to high E. A dash is a muted string.
const open = {
  C:['-32010','032010'], D:['--0232','000132'], E:['022100','023100'],
  G:['320003','320004'], A:['-02220','001230'], Am:['-02210','002310'],
  Em:['022000','023000'], Dm:['--0231','000231']
}
// Root pitch, fret offsets and finger numbers. Repeated fingers indicate a barre.
const patterns = {
  '': [[4,'022100','134211'],[9,'-02220','013331']],
  m: [[4,'022000','134111'],[9,'-02210','013421']],
  dim: [[9,'-0121-','012430'],[2,'--0131','001242']]
}

export function positions(chord, capo) {
  const pitch = noteIndex(chord.note)
  const result = []
  const add = (digits, fingers, offset) => {
    const frets = [...digits].map(d => d === '-' ? -1 : Number(d) + offset)
    if (Math.max(...frets) + capo > 22 || result.some(r => String(r.frets) === String(frets))) return
    result.push({frets, fingers: [...fingers].map((n,i) => frets[i]>0 ? Number(n) : 0)})
  }
  if (open[chord.name]) add(...open[chord.name], 0)
  for (const [root, digits, fingers] of patterns[chord.quality]) {
    const offset = (pitch-root+12)%12
    add(digits, fingers, offset)
    add(digits, fingers, offset+12)
  }
  return result.sort((a,b) => Math.max(...a.frets)-Math.max(...b.frets))
}
