import { useState } from 'react'
import { positions } from './chordDiagrams'

export default function ChordDiagram({chord, shape, capo, clear}) {
  const [index, select] = useState(0)
  const options = positions(shape, capo)
  const {frets, fingers} = options[index]
  return <div className="diagram">
    <section className="tones" aria-live="polite">
      <h3>{chord.note} {chord.quality === 'dim' ? 'diminished' : chord.quality ? 'minor' : 'major'} · Sounding notes</h3>
      <dl>{['Root', chord.quality ? 'Minor third' : 'Major third', chord.quality === 'dim' ? 'Diminished fifth' : 'Perfect fifth'].map((label,i) =>
        <div key={label}><dt>{label}</dt><dd>{chord.tones[i]}</dd></div>)}</dl>
    </section>
    <Fretboard shape={shape} frets={frets} fingers={fingers}/>
    <div><h3>Play {shape.name}</h3><p>Sounds {chord.name} · {capo ? 'Capo '+capo : 'No capo'}</p>
      <p>Position {index+1} of {options.length}</p>
      {options.length>1 && <button onClick={()=>select((index+1)%options.length)}>Next position</button>}
      <button onClick={clear}>Clear</button>
      <p>X mute · O open<br/>1 index · 2 middle · 3 ring · 4 pinky</p>
      <p>Repeated numbers indicate a barre. Frets count from the {capo?'capo':'nut'}.</p>
    </div>
  </div>
}

export function Fretboard({shape, frets, fingers}) {
  const start = Math.max(...frets) <= 5 ? 1 : Math.min(...frets.filter(f => f>0))
  const labels = frets.map(f => f<0 ? 'X' : f || 'O')
  return <svg viewBox="0 0 210 220" role="img" aria-label={shape.name+' low E to high E: '+labels.join(' ')}>
      {[0,1,2,3,4,5].map(i => <g key={i}>
        <path d={`M42 ${32+i*32}h140 M${42+i*28} 32v160`} stroke="currentColor" fill="none"/>
        {i<5 && <text x="17" y={53+i*32}>{start+i}</text>}
        <text x={42+i*28} y="211">{'EADGBe'[i]}</text>
      </g>)}
      {[1,2,3,4].map(n => {
        const left = fingers.indexOf(n), right = fingers.lastIndexOf(n)
        if (left === right) return null
        const y = 48+(frets[left]-start)*32
        return <line key={n} x1={42+left*28} x2={42+right*28} y1={y} y2={y} stroke="#00685e" strokeWidth="16" strokeLinecap="round"/>
      })}
      {frets.map((_,i) => <g key={i}>
        {frets[i]<=0 ? <text x={42+i*28} y="21">{labels[i]}</text> :
          <g transform={`translate(${42+i*28} ${48+(frets[i]-start)*32})`}>
            <circle r="12" fill="#00685e"/><text y="5" fill="white">{fingers[i]}</text>
          </g>}
      </g>)}
    </svg>
}
