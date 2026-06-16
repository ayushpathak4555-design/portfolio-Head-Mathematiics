import React, { createContext, useContext, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/* ── Lightbox (no "zoom in" text, keeps zoom effect) ── */
const LightboxCtx = createContext(null)

export function LightboxProvider({ children }) {
  const [open, setOpen] = useState(false)
  const [src, setSrc] = useState(null)
  const [caption, setCaption] = useState('')

  const show = ({ src, caption }) => {
    setSrc(src)
    setCaption(caption || '')
    setOpen(true)
  }
  const hide = () => {
    setOpen(false)
    setSrc(null)
    setCaption('')
  }

  return (
    <LightboxCtx.Provider value={{ show, hide }}>
      {children}
      <AnimatePresence>
        {open && src && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 cursor-zoom-out"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={hide}
          >
            <motion.img
              src={src}
              alt=""
              className="max-w-full max-h-[90vh] rounded-xl shadow-2xl object-contain"
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            />
            {caption && (
              <motion.p
                className="absolute bottom-6 left-0 right-0 text-center text-white/80 text-sm font-medium px-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {caption}
              </motion.p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxCtx.Provider>
  )
}

export function ZoomImage({ src, alt, caption, wrapperClassName, className, priority }) {
  const lb = useContext(LightboxCtx)
  return (
    <div
      className={`cursor-zoom-in overflow-hidden ${wrapperClassName || ''}`}
      onClick={() => lb?.show({ src, caption })}
    >
      <img
        src={src}
        alt={alt || ''}
        className={className || ''}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchpriority={priority ? 'high' : 'auto'}
      />
    </div>
  )
}
