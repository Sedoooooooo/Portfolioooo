import { motion } from 'framer-motion'
import { X } from 'lucide-react'

export default function WorldNote({ location, onClose, children }) {
  return (
    <motion.div
      className="world-note-layer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
    >
      <motion.article
        className="world-note"
        role="dialog"
        aria-modal="false"
        aria-labelledby="panel-title"
        initial={{ x: 24, y: 8, rotate: 1, opacity: 0 }}
        animate={{ x: 0, y: 0, rotate: -0.5, opacity: 1 }}
        exit={{ x: 18, y: 8, rotate: 1, opacity: 0 }}
        transition={{ duration: 0.22 }}
      >
        <header className="world-note-header">
          <span>{location.number} / FIELD NOTE</span>
          <button type="button" onClick={onClose} aria-label="Close field note"><X size={18} /></button>
        </header>
        <div className="world-note-content">{children}</div>
        <footer className="world-note-footer">
          <span>SED · THE GOLDEN SUMMIT</span>
          <span>Keep exploring while you read.</span>
        </footer>
      </motion.article>
    </motion.div>
  )
}
