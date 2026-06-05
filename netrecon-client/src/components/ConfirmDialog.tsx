import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  open: boolean
  title: string
  message: string
  onConfirm: () => void
  onCancel: () => void
}

export const ConfirmDialog = ({ open, title, message, onConfirm, onCancel }: Props) => (
  <AnimatePresence>
    {open && (
      <>
        <motion.div className="fixed inset-0 bg-black/60 z-50" onClick={onCancel}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
        <motion.div
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-80 bg-terminal-elevated border border-terminal-border rounded-sm p-5 space-y-4"
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
        >
          <div className="font-mono text-sm font-bold text-cyber-red uppercase tracking-wider">{title}</div>
          <p className="font-mono text-xs text-text-secondary">{message}</p>
          <div className="flex gap-2">
            <button onClick={onConfirm}
              className="flex-1 px-3 py-2 text-xs font-mono uppercase tracking-widest border border-cyber-red text-cyber-red bg-[#ff333311] hover:bg-[#ff333322] rounded transition-colors">
              CONFIRM
            </button>
            <button onClick={onCancel}
              className="flex-1 px-3 py-2 text-xs font-mono uppercase tracking-widest border border-terminal-border text-text-secondary hover:border-cyber-cyan hover:text-cyber-cyan rounded transition-colors">
              CANCEL
            </button>
          </div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
)
