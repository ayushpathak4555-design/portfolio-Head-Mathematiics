import React from 'react'

const AVATAR_PALETTES = [
  { bg: '#e0e7ff', circle: '#6366f1', body: '#818cf8', face: '#c7d2fe' },
  { bg: '#d1fae5', circle: '#059669', body: '#34d399', face: '#a7f3d0' },
  { bg: '#fef3c7', circle: '#d97706', body: '#fbbf24', face: '#fde68a' },
  { bg: '#ede9fe', circle: '#7c3aed', body: '#a78bfa', face: '#ddd6fe' },
  { bg: '#cffafe', circle: '#0891b2', body: '#22d3ee', face: '#a5f3fc' },
  { bg: '#fce7f3', circle: '#be185d', body: '#f472b6', face: '#fbcfe8' },
  { bg: '#f0fdf4', circle: '#16a34a', body: '#4ade80', face: '#bbf7d0' },
  { bg: '#fff7ed', circle: '#ea580c', body: '#fb923c', face: '#fed7aa' },
]

export function StudentAvatar({ name, size = 56, className = '' }) {
  // Deterministic palette from name
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  const palette = AVATAR_PALETTES[Math.abs(hash) % AVATAR_PALETTES.length]
  // Initials (up to 2 chars)
  const parts = name.replace(/^(Dr|Mr|Ms|Prof)\.?\s*/i, '').trim().split(/\s+/)
  const initials = (parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')

  return (
    <svg width={size} height={size} viewBox="0 0 56 56" className={className} style={{ borderRadius: '50%', display: 'block', flexShrink: 0 }}>
      {/* Background circle */}
      <circle cx="28" cy="28" r="28" fill={palette.bg} />
      {/* Head */}
      <circle cx="28" cy="22" r="10" fill={palette.circle} />
      {/* Shoulders / body */}
      <ellipse cx="28" cy="46" rx="16" ry="12" fill={palette.body} />
      {/* Initials overlay */}
      <text x="28" y="26" textAnchor="middle" dominantBaseline="middle"
        fontSize="11" fontWeight="800" fill="white" fontFamily="system-ui, sans-serif" letterSpacing="0.5">
        {initials.toUpperCase()}
      </text>
    </svg>
  )
}
