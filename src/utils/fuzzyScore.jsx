import React from 'react'

export function fuzzyScore(pattern, text) {
  if (!pattern) return { score: 1, positions: [] }
  const p = pattern.toLowerCase(), t = text.toLowerCase()
  const sub = t.indexOf(p)
  if (sub !== -1) return { score: 100 + (p.length / t.length) * 50, positions: Array.from({ length: p.length }, (_, i) => sub + i) }
  let pi = 0, score = 0
  const positions = []
  for (let ti = 0; ti < t.length && pi < p.length; ti++) {
    if (t[ti] === p[pi]) {
      positions.push(ti)
      const bonus = (ti === 0 || /[\s\-_.]/.test(t[ti - 1])) ? 8 : (positions.length > 1 && positions[positions.length - 2] === ti - 1) ? 4 : 1
      score += bonus; pi++
    }
  }
  if (pi < p.length) return null
  return { score, positions }
}

export function Highlighted({ text, positions = [] }) {
  if (!positions.length) return <span>{text}</span>
  const posSet = new Set(positions)
  return (
    <span>
      {text.split('').map((ch, i) =>
        posSet.has(i) ? <span key={i} style={{ fontWeight: 700, color: '#4f46e5' }}>{ch}</span> : <span key={i}>{ch}</span>
      )}
    </span>
  )
}
