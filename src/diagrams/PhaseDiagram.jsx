import React from 'react'

export function PhaseDiagram() {
  const W = 600, H = 400
  const cx = W / 2, cy = H / 2, scale = 120
  const traj = []
  let r = 0.3, theta = 0
  for (let i = 0; i < 400; i++) {
    traj.push(`${i === 0 ? 'M' : 'L'}${(cx + r * scale * Math.cos(theta)).toFixed(1)},${(cy - r * scale * Math.sin(theta)).toFixed(1)}`)
    r += 0.006 * (1 - r); theta += 0.12
  }
  const lcPoints = Array.from({ length: 361 }, (_, i) => {
    const a = (i / 360) * 2 * Math.PI
    return `${i === 0 ? 'M' : 'L'}${(cx + scale * Math.cos(a)).toFixed(1)},${(cy - scale * Math.sin(a)).toFixed(1)}`
  })
  const arrows = []
  for (let gx = -2.2; gx <= 2.2; gx += 0.6) {
    for (let gy = -2.2; gy <= 2.2; gy += 0.6) {
      const r2 = gx * gx + gy * gy
      if (r2 < 0.04 || r2 > 5.5) continue
      const mu = 0.5, dx = mu * gx - gy - gx * r2, dy = gx + mu * gy - gy * r2
      const len = Math.sqrt(dx * dx + dy * dy) + 0.01
      const nx = (dx / len) * 14, ny = (dy / len) * 14
      arrows.push({ x1: cx + gx * scale - nx * 0.4, y1: cy - gy * scale + ny * 0.4, x2: cx + gx * scale + nx * 0.6, y2: cy - gy * scale - ny * 0.6 })
    }
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full">
      <rect width={W} height={H} fill="#f5f3ff" />
      <line x1={40} y1={cy} x2={W - 20} y2={cy} stroke="#c4b5fd" strokeWidth="1" />
      <line x1={cx} y1={20} x2={cx} y2={H - 20} stroke="#c4b5fd" strokeWidth="1" />
      <defs>
        <marker id="vf" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M1 1L5 3L1 5" fill="none" stroke="#a78bfa" strokeWidth="1.2" strokeLinecap="round" /></marker>
        <marker id="lcm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" stroke="#7c3aed" strokeWidth="1.5" strokeLinecap="round" /></marker>
      </defs>
      {arrows.map((a, i) => <line key={i} x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2} stroke="#a78bfa" strokeWidth="0.8" markerEnd="url(#vf)" opacity="0.5" />)}
      <path d={lcPoints.join(' ')} fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeDasharray="8,4" />
      <path d={traj.join(' ')} fill="none" stroke="#f59e0b" strokeWidth="2" />
      <circle cx={cx} cy={cy} r={5} fill="#ef4444" />
      <text x={cx + 8} y={cy - 6} fontSize="10" fill="#b91c1c" fontFamily="system-ui">unstable eq.</text>
      <text x={cx + scale + 6} y={cy - 10} fontSize="10" fill="#6d28d9" fontFamily="system-ui">limit cycle</text>
      <text x={cx - scale * 0.55} y={cy - scale * 0.6} fontSize="10" fill="#b45309" fontFamily="system-ui">trajectory</text>
      <text x={W - 12} y={22} textAnchor="end" fontSize="12" fontWeight="600" fill="#4c1d95" fontFamily="system-ui">Phase Portrait — Hopf Bifurcation</text>
    </svg>
  )
}
