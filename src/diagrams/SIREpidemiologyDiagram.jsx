import React from 'react'

export function SIREpidemiologyDiagram() {
  const W = 600, H = 400
  const t = Array.from({ length: 81 }, (_, i) => i)
  const S = t.map(i => 1000 * Math.max(0, 1 / (1 + Math.exp((i - 35) * 0.14))))
  const I = t.map(i => Math.max(0, 220 * Math.exp(-0.5 * ((i - 30) / 10) ** 2)))
  const R = t.map(i => Math.max(0, 1000 - S[i] - I[i]))
  const scaleX = i => 48 + (i / 80) * 504
  const scaleY = v => 320 - (v / 1000) * 270
  const pathFor = vals => vals.map((v, i) => `${i === 0 ? 'M' : 'L'}${scaleX(i).toFixed(1)},${scaleY(v).toFixed(1)}`).join(' ')
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full">
      <rect width={W} height={H} fill="#eef2ff" />
      {[0, 250, 500, 750, 1000].map(v => <line key={v} x1={48} y1={scaleY(v)} x2={552} y2={scaleY(v)} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4,4" />)}
      {[0, 20, 40, 60, 80].map(i => <line key={i} x1={scaleX(i)} y1={50} x2={scaleX(i)} y2={320} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4,4" />)}
      <line x1={48} y1={50} x2={48} y2={322} stroke="#94a3b8" strokeWidth="1.5" />
      <line x1={46} y1={320} x2={554} y2={320} stroke="#94a3b8" strokeWidth="1.5" />
      <path d={pathFor(S) + ` L${scaleX(80)},320 L${scaleX(0)},320 Z`} fill="#6366f1" fillOpacity="0.08" />
      <path d={pathFor(I) + ` L${scaleX(80)},320 L${scaleX(0)},320 Z`} fill="#ef4444" fillOpacity="0.08" />
      <path d={pathFor(R) + ` L${scaleX(80)},320 L${scaleX(0)},320 Z`} fill="#10b981" fillOpacity="0.08" />
      <path d={pathFor(S)} fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinejoin="round" />
      <path d={pathFor(I)} fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinejoin="round" />
      <path d={pathFor(R)} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round" />
      <defs>
        <marker id="arrowSIR1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" /></marker>
        <marker id="arrowSIR2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" /></marker>
      </defs>
      {[{ label: 'S', x: 70, color: '#6366f1', bg: '#eef2ff' }, { label: 'I', x: 270, color: '#ef4444', bg: '#fef2f2' }, { label: 'R', x: 470, color: '#10b981', bg: '#ecfdf5' }].map(({ label, x, color, bg }) => (
        <g key={label}><rect x={x} y={340} width={64} height={32} rx={6} fill={bg} stroke={color} strokeWidth="1.5" /><text x={x + 32} y={361} textAnchor="middle" fontSize="14" fontWeight="700" fill={color} fontFamily="system-ui">{label}</text></g>
      ))}
      <line x1={134} y1={356} x2={270} y2={356} stroke="#6366f1" strokeWidth="1.5" markerEnd="url(#arrowSIR1)" />
      <text x={202} y={348} textAnchor="middle" fontSize="11" fill="#4338ca" fontFamily="system-ui">β</text>
      <line x1={334} y1={356} x2={470} y2={356} stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowSIR2)" />
      <text x={402} y={348} textAnchor="middle" fontSize="11" fill="#047857" fontFamily="system-ui">γ</text>
      {[{ color: '#6366f1', label: 'Susceptible' }, { color: '#ef4444', label: 'Infected' }, { color: '#10b981', label: 'Recovered' }].map(({ color, label }, i) => (
        <g key={label}><line x1={60} y1={64 + i * 22} x2={80} y2={64 + i * 22} stroke={color} strokeWidth="2.5" /><text x={86} y={68 + i * 22} fontSize="11" fill="#475569" fontFamily="system-ui">{label}</text></g>
      ))}
      <text x={300} y={H - 4} textAnchor="middle" fontSize="11" fill="#64748b" fontFamily="system-ui">Time</text>
      <text x={W - 12} y={22} textAnchor="end" fontSize="12" fontWeight="600" fill="#4338ca" fontFamily="system-ui">SIR Compartmental Model</text>
    </svg>
  )
}
