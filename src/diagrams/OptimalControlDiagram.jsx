import React from 'react'

export function OptimalControlDiagram() {
  const W = 600, H = 400
  const points = Array.from({ length: 60 }, (_, i) => {
    const u = i / 59
    return { cost: 80 + 300 * u * u, burden: 340 * Math.exp(-3.5 * u) + 10 }
  })
  const px = b => 50 + (b / 360) * 460
  const py = c => 340 - (c / 420) * 290
  const paretoPath = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${px(p.burden).toFixed(1)},${py(p.cost).toFixed(1)}`).join(' ')
  const opt = points[22]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full">
      <rect width={W} height={H} fill="#ecfeff" />
      {[{ label: 'Vaccination', y: 40, color: '#06b6d4' }, { label: 'Quarantine', y: 90, color: '#8b5cf6' }, { label: 'Screening', y: 140, color: '#10b981' }, { label: 'Treatment', y: 190, color: '#f59e0b' }].map(({ label, y, color }) => (
        <g key={label}>
          <rect x={8} y={y} width={100} height={30} rx={5} fill="white" stroke={color} strokeWidth="1.5" />
          <text x={58} y={y + 19} textAnchor="middle" fontSize="11" fill={color} fontWeight="600" fontFamily="system-ui">{label}</text>
          <line x1={108} y1={y + 15} x2={128} y2={y + 15} stroke={color} strokeWidth="1.5" strokeDasharray="4,3" />
        </g>
      ))}
      <rect x={128} y={100} width={60} height={80} rx={8} fill="#ecfeff" stroke="#06b6d4" strokeWidth="1.5" />
      <text x={158} y={133} textAnchor="middle" fontSize="11" fontWeight="600" fill="#0e7490" fontFamily="system-ui">u(t)</text>
      <text x={158} y={148} textAnchor="middle" fontSize="10" fill="#0e7490" fontFamily="system-ui">control</text>
      <text x={158} y={163} textAnchor="middle" fontSize="10" fill="#0e7490" fontFamily="system-ui">0 ≤ u ≤ 1</text>
      <defs><marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round" /></marker></defs>
      <path d="M188,140 C220,130 230,120 240,120" fill="none" stroke="#06b6d4" strokeWidth="1.5" markerEnd="url(#arr2)" />
      {[0, 100, 200, 300, 400].map(v => <line key={v} x1={px(0)} y1={py(v)} x2={px(360)} y2={py(v)} stroke="#cffafe" strokeWidth="1" />)}
      <path d={paretoPath} fill="none" stroke="#0e7490" strokeWidth="2.5" />
      <circle cx={px(opt.burden)} cy={py(opt.cost)} r={7} fill="#ef4444" stroke="white" strokeWidth="2" />
      <text x={px(opt.burden) + 12} y={py(opt.cost) - 6} fontSize="11" fontWeight="600" fill="#dc2626" fontFamily="system-ui">Optimal u*</text>
      <line x1={px(0)} y1={50} x2={px(0)} y2={py(0) + 2} stroke="#94a3b8" strokeWidth="1.5" />
      <line x1={px(0) - 2} y1={py(0)} x2={px(360) + 4} y2={py(0)} stroke="#94a3b8" strokeWidth="1.5" />
      <text x={px(180)} y={H - 4} textAnchor="middle" fontSize="11" fill="#64748b" fontFamily="system-ui">Infection burden</text>
      <text x={W - 12} y={22} textAnchor="end" fontSize="12" fontWeight="600" fill="#0e7490" fontFamily="system-ui">Optimal Control — Cost–Efficacy Frontier</text>
    </svg>
  )
}
