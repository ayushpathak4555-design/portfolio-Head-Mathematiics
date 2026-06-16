import React from 'react'
import { motion } from 'framer-motion'
import { useCountUp } from '../hooks/useCountUp'
import { bgFor } from '../utils/styleHelpers'

export const MetricCard = React.memo(function MetricCard({ m, idx }) {
  const [count, ref] = useCountUp(m.count)
  const Icon = m.icon
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }} whileHover={{ y: -8, scale: 1.03 }}
      className="group relative rounded-2xl p-6 cursor-default overflow-hidden bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-400">
      <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full ${bgFor(m.color)} opacity-20 blur-2xl group-hover:opacity-40 transition-opacity`} />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs font-bold text-sky-200 uppercase tracking-widest">{m.label}</p>
          <div className="p-2 bg-white/10 rounded-xl border border-white/20"><Icon size={18} className="text-sky-200" /></div>
        </div>
        <p className="text-4xl font-black text-white tabular-nums">{count}<span className="text-sky-300">{m.suffix}</span></p>
        <p className="text-xs text-blue-100/70 mt-2 font-medium leading-relaxed">{m.description}</p>
      </div>
    </motion.div>
  )
})
