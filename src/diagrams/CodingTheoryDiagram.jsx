import React from 'react'

export function CodingTheoryDiagram() {
  const W = 600, H = 400
  const nodes = [
    { id: 0, x: 100, y: 60,  label: 'f₀(x)', sub: 'Boolean fn',  color: '#8b5cf6' },
    { id: 1, x: 250, y: 60,  label: 'f₁(x)', sub: 'Boolean fn',  color: '#8b5cf6' },
    { id: 2, x: 400, y: 60,  label: 'f₂(x)', sub: 'Boolean fn',  color: '#8b5cf6' },
    { id: 3, x: 500, y: 60,  label: 'fₖ(x)', sub: 'Boolean fn',  color: '#8b5cf6' },
    { id: 4, x: 100, y: 155, label: 'a₀',    sub: 'Golay pair', color: '#06b6d4' },
    { id: 5, x: 300, y: 155, label: 'a₁',    sub: 'Golay pair', color: '#06b6d4' },
    { id: 6, x: 500, y: 155, label: 'aₖ',    sub: 'Golay pair', color: '#06b6d4' },
    { id: 7, x: 200, y: 245, label: 'ZCP',   sub: 'Zero corr.', color: '#10b981' },
    { id: 8, x: 400, y: 245, label: 'ZCP',   sub: 'pair',       color: '#10b981' },
    { id: 9, x: 300, y: 335, label: 'ZCCS',  sub: 'Type-II',    color: '#f59e0b' },
  ]
  const edges = [[0,4],[1,4],[1,5],[2,5],[2,6],[3,6],[4,7],[5,7],[5,8],[6,8],[7,9],[8,9]]
  const getNode = id => nodes.find(n => n.id === id)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full">
      <rect width={W} height={H} fill="#faf5ff" />
      {[{ y: 78, label: 'Boolean functions' }, { y: 173, label: 'Golay pairs' }, { y: 263, label: 'ZCZ pairs' }, { y: 353, label: 'ZCCS (MC-CDMA)' }].map(({ y, label }) => (
        <text key={y} x={W - 8} y={y} textAnchor="end" fontSize="10" fill="#a78bfa" fontFamily="system-ui" fontStyle="italic">{label}</text>
      ))}
      {[108, 200, 290].map(y => <line key={y} x1={30} y1={y} x2={W - 170} y2={y} stroke="#e9d5ff" strokeWidth="1" strokeDasharray="4,4" />)}
      <defs><marker id="la" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" stroke="#c4b5fd" strokeWidth="1.5" strokeLinecap="round" /></marker></defs>
      {edges.map(([a, b], i) => {
        const n1 = getNode(a), n2 = getNode(b)
        return <line key={i} x1={n1.x} y1={n1.y + 18} x2={n2.x} y2={n2.y - 18} stroke="#c4b5fd" strokeWidth="1.5" markerEnd="url(#la)" />
      })}
      {[340, 355, 370].map(x => <circle key={x} cx={x} cy={60} r={3} fill="#c4b5fd" />)}
      {nodes.map(({ id, x, y, label, sub, color }) => (
        <g key={id}>
          <rect x={x - 38} y={y - 18} width={76} height={36} rx={7} fill="white" stroke={color} strokeWidth="1.8" />
          <text x={x} y={y - 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={color} fontFamily="system-ui">{label}</text>
          <text x={x} y={y + 11} textAnchor="middle" fontSize="9" fill="#64748b" fontFamily="system-ui">{sub}</text>
        </g>
      ))}
      <text x={300} y={H - 8} textAnchor="middle" fontSize="10" fill="#7c3aed" fontFamily="system-ui">Low PMEPR → MC-CDMA efficiency ↑</text>
      <text x={W - 12} y={22} textAnchor="end" fontSize="12" fontWeight="600" fill="#4c1d95" fontFamily="system-ui">ZCCS Construction Lattice</text>
    </svg>
  )
}
