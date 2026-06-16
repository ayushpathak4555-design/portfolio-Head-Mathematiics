export const gradFor = c =>
  c === 'indigo' ? 'from-indigo-500 to-indigo-700' : c === 'purple' ? 'from-purple-500 to-purple-700'
  : c === 'cyan' ? 'from-cyan-500 to-cyan-600' : c === 'amber' ? 'from-amber-400 to-amber-600' : 'from-emerald-500 to-emerald-600'

export const bgFor = c =>
  c === 'indigo' ? 'bg-indigo-600' : c === 'purple' ? 'bg-purple-600' : c === 'cyan' ? 'bg-cyan-500' : c === 'amber' ? 'bg-amber-500' : 'bg-emerald-600'

export const tagFor = c =>
  c === 'indigo' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : c === 'purple' ? 'bg-purple-50 text-purple-700 border-purple-200'
  : c === 'cyan' ? 'bg-cyan-50 text-cyan-700 border-cyan-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'

export const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.25 } },
}
