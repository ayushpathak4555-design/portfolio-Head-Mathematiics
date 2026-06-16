import React from 'react'

export function HIVDiagram() {
  const W = 600, H = 400
  const t = Array.from({ length: 160 }, (_, i) => i)
  const cd4 = t.map(i => i < 20 ? 0.9 - 0.02 * i : i < 120 ? 0.5 - 0.003 * (i - 20) : Math.max(0.05, 0.2 - 0.015 * (i - 120)))
  const vl = t.map(i => i < 8 ? 0.05 + 0.08 * i : i < 25 ? 0.7 - 0.04 * (i - 8) : i < 120 ? 0.02 + 0.003 * (i - 25) : Math.min(0.95, 0.3 + 0.06 * (i - 120)))
  const x0 = 50, y0 = 30, mx = 500, ht = 300
  const pathCD4 = cd4.map((v, i) => `${i === 0 ? 'M' : 'L'}${(x0 + (i / 159) * mx).toFixed(1)},${(y0 + (1 - v) * ht).toFixed(1)}`).join(' ')
  const pathVL = vl.map((v, i) => `${i === 0 ? 'M' : 'L'}${(x0 + (i / 159) * mx).toFixed(1)},${(y0 + (1 - v) * ht).toFixed(1)}`).join(' ')
  const tx1 = x0 + (60 / 159) * mx, tx2 = x0 + (100 / 159) * mx
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full">
      <rect width={W} height={H} fill="#f5f3ff" />
      <rect x={tx1} y={y0} width={tx2 - tx1} height={ht} fill="#dbeafe" fillOpacity="0.4" />
      <text x={(tx1 + tx2) / 2} y={y0 + 16} textAnchor="middle" fontSize="10" fill="#1d4ed8" fontFamily="system-ui">ART window</text>
      {[{ x: x0 + 30, label: 'Acute' }, { x: x0 + 160, label: 'Chronic' }, { x: x0 + 430, label: 'AIDS' }].map(({ x, label }) => (
        <text key={label} x={x} y={H - 8} fontSize="10" fill="#64748b" textAnchor="middle" fontFamily="system-ui">{label}</text>
      ))}
      <line x1={x0} y1={y0 + (1 - 0.2) * ht} x2={x0 + mx} y2={y0 + (1 - 0.2) * ht} stroke="#f87171" strokeWidth="1" strokeDasharray="5,3" />
      <text x={x0 + mx + 4} y={y0 + (1 - 0.2) * ht + 4} fontSize="10" fill="#dc2626" fontFamily="system-ui">CD4=200</text>
      <path d={pathVL} fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinejoin="round" />
      <path d={pathCD4} fill="none" stroke="#8b5cf6" strokeWidth="2.5" strokeLinejoin="round" />
      <line x1={x0} y1={y0} x2={x0} y2={y0 + ht + 2} stroke="#94a3b8" strokeWidth="1.5" />
      <line x1={x0 - 2} y1={y0 + ht} x2={x0 + mx + 4} y2={y0 + ht} stroke="#94a3b8" strokeWidth="1.5" />
      <text x={300} y={H - 4} textAnchor="middle" fontSize="11" fill="#64748b" fontFamily="system-ui">Years post-infection</text>
      {[{ color: '#8b5cf6', label: 'CD4+ T-cells' }, { color: '#ef4444', label: 'Viral load' }].map(({ color, label }, i) => (
        <g key={label}><line x1={58} y1={50 + i * 18} x2={78} y2={50 + i * 18} stroke={color} strokeWidth="2.5" /><text x={84} y={54 + i * 18} fontSize="11" fill="#374151" fontFamily="system-ui">{label}</text></g>
      ))}
      <rect x={180} y={60} width={100} height={30} rx={5} fill="white" fillOpacity="0.9" stroke="#c4b5fd" strokeWidth="1" />
      <text x={230} y={79} textAnchor="middle" fontSize="10" fill="#6d28d9" fontFamily="system-ui">τ: intracellular delay</text>
      <line x1={231} y1={90} x2={231} y2={112} stroke="#c4b5fd" strokeWidth="1" strokeDasharray="3,3" />
      <text x={W - 12} y={22} textAnchor="end" fontSize="12" fontWeight="600" fill="#4c1d95" fontFamily="system-ui">HIV Within-Host Dynamics</text>
    </svg>
  )
}
