import React from 'react'

export function PredatorPreyDiagram() {
  const W = 600, H = 400
  const t = Array.from({ length: 200 }, (_, i) => i)
  const prey = t.map(i => 0.5 + 0.3 * Math.sin(i * 0.13))
  const pred = t.map(i => 0.5 + 0.25 * Math.sin(i * 0.13 - 1.2))
  const mx = 500, my = 360, x0 = 50, y0 = 30, ht = my - y0
  const pathPrey = prey.map((v, i) => `${i === 0 ? 'M' : 'L'}${(x0 + (i / 199) * mx).toFixed(1)},${(my - v * ht).toFixed(1)}`).join(' ')
  const pathPred = pred.map((v, i) => `${i === 0 ? 'M' : 'L'}${(x0 + (i / 199) * mx).toFixed(1)},${(my - v * ht).toFixed(1)}`).join(' ')
  const ppPoints = Array.from({ length: 361 }, (_, i) => {
    const a = (i / 360) * 2 * Math.PI
    return `${i === 0 ? 'M' : 'L'}${(544 + 36 * Math.cos(a) * 0.8).toFixed(1)},${(120 - 32 * Math.sin(a)).toFixed(1)}`
  })
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full">
      <rect width={W} height={H} fill="#ecfdf5" />
      {[0.2, 0.4, 0.6, 0.8].map(v => <line key={v} x1={x0} y1={my - v * ht} x2={x0 + mx} y2={my - v * ht} stroke="#bbf7d0" strokeWidth="1" />)}
      <path d={pathPrey + ` L${x0 + mx},${my} L${x0},${my} Z`} fill="#10b981" fillOpacity="0.1" />
      <path d={pathPred + ` L${x0 + mx},${my} L${x0},${my} Z`} fill="#6366f1" fillOpacity="0.1" />
      <path d={pathPrey} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round" />
      <path d={pathPred} fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinejoin="round" />
      <line x1={x0} y1={y0} x2={x0} y2={my + 2} stroke="#6b7280" strokeWidth="1.5" />
      <line x1={x0 - 2} y1={my} x2={x0 + mx + 4} y2={my} stroke="#6b7280" strokeWidth="1.5" />
      <text x={300} y={H - 4} textAnchor="middle" fontSize="11" fill="#64748b" fontFamily="system-ui">Time</text>
      <rect x={165} y={40} width={130} height={36} rx={6} fill="white" fillOpacity="0.9" stroke="#fbbf24" strokeWidth="1.5" />
      <text x={230} y={55} textAnchor="middle" fontSize="10" fontWeight="600" fill="#b45309" fontFamily="system-ui">Fear effect</text>
      <text x={230} y={69} textAnchor="middle" fontSize="10" fill="#78716c" fontFamily="system-ui">damps prey activity</text>
      <line x1={230} y1={76} x2={218} y2={105} stroke="#fbbf24" strokeWidth="1" strokeDasharray="3,3" />
      <rect x={506} y={78} width={80} height={84} rx={6} fill="white" fillOpacity="0.85" stroke="#d1fae5" strokeWidth="1" />
      <path d={ppPoints.join(' ')} fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,2" />
      <circle cx={544} cy={120} r={3} fill="#6366f1" />
      <text x={546} y={92} fontSize="9" fill="#047857" fontFamily="system-ui">phase plane</text>
      {[{ color: '#10b981', label: 'Prey (x)' }, { color: '#6366f1', label: 'Predator (y)' }].map(({ color, label }, i) => (
        <g key={label}><line x1={58} y1={48 + i * 18} x2={78} y2={48 + i * 18} stroke={color} strokeWidth="2.5" /><text x={84} y={52 + i * 18} fontSize="11" fill="#374151" fontFamily="system-ui">{label}</text></g>
      ))}
      <text x={W - 12} y={22} textAnchor="end" fontSize="12" fontWeight="600" fill="#065f46" fontFamily="system-ui">Predator–Prey Oscillations</text>
    </svg>
  )
}
