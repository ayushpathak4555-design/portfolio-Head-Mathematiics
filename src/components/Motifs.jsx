import React from 'react'

/* ── IIT Patna emblem (Mathematics dept) ── */
/* ── IIT Patna emblem (Mathematics dept) ── */
export function IITPEmblem({ size = 40, className = '' }) {
  return (
    <img
      src="/iitp-logo.png"
      alt="IIT Patna Logo"
      width={size}
      height={size}
      className={`rounded-full object-cover ${className}`}
    />
  );
}

/* ── Admin building line illustration ── */
export function AdminBuilding({ className = '' }) {
  return (
    <img
      src="/admin-block.svg"
      alt="Admin Building"
      className={className}
    />
  );
}

/* ── Network / grid backdrop ── */
export function NetworkGrid({ className = '' }) {
  return (
    <svg viewBox="0 0 640 120" className={className} xmlns="http://www.w3.org/2000/svg" fill="none">
      {[0, 80, 160, 240, 320, 400, 480, 560].map((x) => (
        <g key={x}>
          <line x1={x + 40} y1="20" x2={x + 40} y2="100" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
          <circle cx={x + 40} cy="20" r="3" fill="currentColor" />
          <circle cx={x + 40} cy="100" r="3" fill="currentColor" />
        </g>
      ))}
      {[20, 40, 60, 80, 100].map((y) => (
        <line key={y} x1="0" y1={y} x2="640" y2={y} stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
      ))}
    </svg>
  )
}

/* ── Pillar motif ── */
export function PillarMotif({ className = '' }) {
  return (
    <svg viewBox="0 0 120 160" className={className} xmlns="http://www.w3.org/2000/svg" fill="none">
      <rect x="20" y="10" width="80" height="140" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <line x1="20" y1="30" x2="100" y2="30" stroke="currentColor" strokeWidth="1" />
      <line x1="20" y1="130" x2="100" y2="130" stroke="currentColor" strokeWidth="1" />
      <line x1="60" y1="10" x2="60" y2="150" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
    </svg>
  )
}

/* ── Lighthouse with rotating beam ── */
export function LighthouseMotif({ className = '' }) {
  return (
    <svg viewBox="0 0 160 220" className={className} xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="lh-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g style={{ transformOrigin: '80px 60px' }}>
        <polygon points="80,60 200,30 200,90" fill="url(#lh-beam)">
          <animateTransform attributeName="transform" type="rotate" dur="3s" repeatCount="indefinite" values="-30 80 60;30 80 60;-30 80 60" keyTimes="0;0.5;1" />
        </polygon>
        <polygon points="80,60 -40,30 -40,90" fill="url(#lh-beam)">
          <animateTransform attributeName="transform" type="rotate" dur="3s" repeatCount="indefinite" values="150 80 60;210 80 60;150 80 60" keyTimes="0;0.5;1" />
        </polygon>
      </g>
      <rect x="68" y="60" width="24" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="80" cy="60" r="5" fill="#fde68a" stroke="currentColor" strokeWidth="1">
        <animate attributeName="opacity" values="1;0.5;1" dur="1.5s" repeatCount="indefinite" />
      </circle>
      <path d="M70 72 L65 180 L95 180 L90 72 Z" stroke="currentColor" strokeWidth="1.5" />
      <line x1="68" y1="100" x2="92" y2="100" stroke="currentColor" strokeWidth="1" />
      <line x1="67" y1="130" x2="93" y2="130" stroke="currentColor" strokeWidth="1" />
      <line x1="66" y1="160" x2="94" y2="160" stroke="currentColor" strokeWidth="1" />
      <rect x="58" y="180" width="44" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M40 200 Q80 192 120 200" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
    </svg>
  )
}

/* ===== MATH-THEMED MOTIFS ===== */

/* Floating equations (chalkboard style) */
export function MathEquations({ className = '' }) {
  const equations = [
    { text: 'dy/dx = ky', x: 40, y: 50 },
    { text: '∫ e^x dx', x: 250, y: 70 },
    { text: '∑ aₙ rⁿ', x: 470, y: 50 },
    { text: 'λ₁,₂ = α±βi', x: 80, y: 150 },
    { text: 'dS/dt = -βSI', x: 320, y: 140 },
    { text: 'R₀ > 1', x: 520, y: 160 },
    { text: '∂u/∂t = D∇²u', x: 120, y: 245 },
    { text: 'f(x) = sin(x)', x: 400, y: 240 },
  ]

  return (
    <svg
      viewBox="0 0 600 300"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {equations.map((eq, i) => (
        <text
          key={i}
          x={eq.x}
          y={eq.y}
          fill="currentColor"
          fontSize="18"
          fontFamily="Cambria, Georgia, serif"
          fontStyle="italic"
          opacity="0.12"
        >
          {eq.text}

          <animate
            attributeName="opacity"
            values="0.08;0.88;0.08"
            dur={`${6 + i}s`}
            repeatCount="indefinite"
          />
        </text>
      ))}
    </svg>
  )
}

/* Sine wave */
export function SineWave({ className = '', stroke = '#6366f1' }) {
  return (
    <svg viewBox="0 0 400 80" className={className} xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true">
      <path d="M0 40 Q 25 0 50 40 T 100 40 T 150 40 T 200 40 T 250 40 T 300 40 T 350 40 T 400 40" stroke={stroke} strokeWidth="1.6" strokeDasharray="600" strokeDashoffset="0">
        <animate attributeName="stroke-dashoffset" from="0" to="-200" dur="6s" repeatCount="indefinite" />
      </path>
    </svg>
  )
}

export function ResearchNetwork({ className = '' }) {
  const nodes = [
    { x: 50, y: 50 },
    { x: 140, y: 30 },
    { x: 240, y: 60 },
    { x: 340, y: 40 },
    { x: 100, y: 130 },
    { x: 220, y: 150 },
    { x: 320, y: 120 },
    { x: 180, y: 95 },
  ]

  const links = [
    [0, 1],
    [0, 4],
    [1, 2],
    [1, 7],
    [2, 3],
    [2, 7],
    [3, 6],
    [4, 7],
    [4, 5],
    [5, 6],
    [5, 7],
  ]

  return (
    <svg
      viewBox="0 0 400 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="networkLine" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="50%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#7dd3fc" />
        </linearGradient>

        <filter id="glow">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Connections */}
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="url(#networkLine)"
          strokeWidth="1.2"
          opacity="0.25"
        />
      ))}

      {/* Moving particles */}
      {links.map(([a, b], i) => (
        <circle
          key={`particle-${i}`}
          r="2"
          fill="#93c5fd"
          opacity="0.7"
        >
          <animateMotion
            dur={`${4 + (i % 4)}s`}
            repeatCount="indefinite"
            path={`M ${nodes[a].x} ${nodes[a].y} L ${nodes[b].x} ${nodes[b].y}`}
          />
        </circle>
      ))}

      {/* Nodes */}
      {nodes.map((node, i) => (
        <g key={i}>
          <circle
            cx={node.x}
            cy={node.y}
            r="4"
            fill="#60a5fa"
            filter="url(#glow)"
          >
            <animate
              attributeName="r"
              values="4;5.5;4"
              dur={`${2 + (i % 3)}s`}
              repeatCount="indefinite"
            />
          </circle>

          <circle
            cx={node.x}
            cy={node.y}
            r="10"
            fill="none"
            stroke="#93c5fd"
            opacity="0.15"
          >
            <animate
              attributeName="r"
              values="10;14;10"
              dur={`${3 + (i % 4)}s`}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      ))}
    </svg>
  )
}

/* Integral symbol with orbiting dots */
export function IntegralOrbit({ className = '' }) {
  return (
    <svg viewBox="0 0 160 160" className={className} xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true">
      <circle cx="80" cy="80" r="60" stroke="#a78bfa" strokeWidth="1" strokeDasharray="3 5" opacity="0.6" />
      <text x="80" y="100" textAnchor="middle" fontSize="80" fill="#6366f1" fontFamily="Cambria, serif" fontStyle="italic">∫</text>
      <g>
        <circle cx="140" cy="80" r="4" fill="#22d3ee">
          <animateTransform attributeName="transform" type="rotate" from="0 80 80" to="360 80 80" dur="8s" repeatCount="indefinite" />
        </circle>
      </g>
      <g>
        <circle cx="80" cy="20" r="3" fill="#f0abfc">
          <animateTransform attributeName="transform" type="rotate" from="0 80 80" to="-360 80 80" dur="6s" repeatCount="indefinite" />
        </circle>
      </g>
    </svg>
  )
}

/* Pulse node — kept for compatibility */
export function PulseNode({ className = '' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="pn-g2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="50" fill="url(#pn-g2)">
        <animate attributeName="r" values="30;50;30" dur="3s" repeatCount="indefinite" />
      </circle>
      <text x="60" y="72" textAnchor="middle" fontSize="38" fill="#6366f1" fontFamily="serif" fontStyle="italic">π</text>
    </svg>
  )
}

/* Phase portrait (predator-prey limit cycle) */
export function PhasePortrait({ className = '' }) {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true">
      <ellipse cx="100" cy="100" rx="70" ry="40" stroke="#6366f1" strokeWidth="1.2" strokeDasharray="3 4" />
      <ellipse cx="100" cy="100" rx="55" ry="30" stroke="#22d3ee" strokeWidth="1.2" strokeDasharray="3 4" />
      <ellipse cx="100" cy="100" rx="40" ry="20" stroke="#a78bfa" strokeWidth="1.2" />
      <g>
        <circle cx="170" cy="100" r="4" fill="#ef4444">
          <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="7s" repeatCount="indefinite" />
        </circle>
      </g>
      <line x1="10" y1="100" x2="190" y2="100" stroke="#94a3b8" strokeWidth="0.5" />
      <line x1="100" y1="10" x2="100" y2="190" stroke="#94a3b8" strokeWidth="0.5" />
    </svg>
  )
}

/* Bell curve */
export function BellCurve({ className = '', stroke = '#22d3ee' }) {
  return (
    <svg viewBox="0 0 200 120" className={className} xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true">
      <path d="M0 110 Q 50 110 80 80 Q 100 30 120 80 Q 150 110 200 110" stroke={stroke} strokeWidth="1.6" fill="rgba(34,211,238,0.08)" />
      <line x1="0" y1="110" x2="200" y2="110" stroke="#94a3b8" strokeWidth="0.6" />
    </svg>
  )
}

export function ResearchConstellation({ className = '' }) {
  const nodes = [
    [60, 80], [180, 50], [320, 90],
    [500, 70], [130, 220], [310, 200],
    [520, 180], [680, 110]
  ]

  const links = [
    [0,1],[1,2],[2,3],
    [0,4],[1,5],[2,5],
    [3,6],[4,5],[5,6],[6,7]
  ]

  return (
    <svg
      viewBox="0 0 800 300"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="researchLine">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>

      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke="url(#researchLine)"
          strokeWidth="1"
          opacity="0.12"
        />
      ))}

      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="3" fill="#7dd3fc">
            <animate
              attributeName="r"
              values="2;4;2"
              dur={`${4 + i}s`}
              repeatCount="indefinite"
            />
          </circle>

          <circle
            cx={x}
            cy={y}
            r="10"
            fill="none"
            stroke="#7dd3fc"
            opacity="0.08"
          >
            <animate
              attributeName="r"
              values="8;16;8"
              dur={`${6 + i}s`}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      ))}
    </svg>
  )
}