import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink } from 'lucide-react'
import { StudentAvatar } from './StudentAvatar'
import { facultyData } from '../data/facultyData'

export function DetailModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return
    const esc = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [item, onClose])
  if (!item) return null
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-slate-900/70 backdrop-blur-md" />
        <motion.div initial={{ opacity: 0, y: 60, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 40, scale: 0.95 }} transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden w-full sm:max-w-2xl max-h-[90vh] flex flex-col relative z-10">
          <button onClick={onClose} className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all" aria-label="Close"><X size={18} /></button>
          <div className="flex justify-center pt-3 pb-1 sm:hidden"><div className="w-12 h-1.5 rounded-full bg-slate-300" /></div>
          <div className="p-8 overflow-y-auto flex-1">
            {item.kind === 'publication' && (
              <>
                <div className="flex items-center gap-2 mb-4">
                  <span className={`text-xs font-black px-3 py-1.5 rounded-full uppercase border ${item.data.type === 'journal' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-purple-100 text-purple-700 border-purple-200'}`}>{item.data.type}</span>
                  <span className="text-xs text-slate-400 font-bold bg-slate-100 px-3 py-1.5 rounded-full">{item.data.year}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-3 leading-snug">{item.data.title}</h2>
                <p className="text-indigo-600 font-bold mb-4 text-sm italic">{item.data.venue}</p>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200"><p className="text-slate-600 text-sm leading-relaxed">A peer-reviewed contribution in mathematical modeling and nonlinear dynamics. For co-authors and citation metrics, see the IIT Patna faculty page.</p></div>
                <a href={facultyData.contact.website} target="_blank" rel="noreferrer" className="inline-flex mt-6 items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800 group">
                  <span>Official publications page</span><ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </>
            )}
            {item.kind === 'award' && (
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-white flex items-center justify-center shadow-xl">
                  {React.createElement(item.data.icon, { size: 26 })}
                </div>
                <span className="inline-block text-xs font-black bg-amber-100 text-amber-800 px-3 py-1.5 rounded-full">{item.data.year}</span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">{item.data.title}</h2>
                <p className="text-slate-600 leading-relaxed">{item.data.body}</p>
              </div>
            )}
            {item.kind === 'student' && (
              <div className="space-y-5">
                <div className="flex items-center gap-5">
                  <StudentAvatar name={item.data.name} size={80} className="rounded-2xl ring-4 ring-indigo-100" />
                  <div>
                    <h2 className="text-2xl font-black text-slate-900">{item.data.name}</h2>
                    <p className="text-indigo-600 font-bold text-sm mt-1">{item.data.status}</p>
                  </div>
                </div>
                <div className="grid gap-3">
                  <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                    <p className="text-xs font-black text-indigo-600 uppercase tracking-wider mb-1.5">Research Topic</p>
                    <p className="text-slate-800 font-medium text-sm">{item.data.topic}</p>
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                    <p className="text-xs font-black text-emerald-600 uppercase tracking-wider mb-1.5">Status / Placement</p>
                    <p className="text-slate-800 font-medium text-sm">{item.data.placement}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
