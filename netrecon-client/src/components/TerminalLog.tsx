import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { ILogEntry } from '../interfaces/types'
import { format } from 'date-fns'

const levelColor: Record<ILogEntry['level'], string> = {
  INFO:    '#8888aa',
  WARN:    '#ffaa00',
  ERROR:   '#ff3333',
  SUCCESS: '#00ff88',
  DATA:    '#00d4ff',
}

export const TerminalLog = ({ entries, maxLines = 100 }: { entries: ILogEntry[]; maxLines?: number }) => {
  const bottomRef = useRef<HTMLDivElement>(null)
  const visible = entries.slice(-maxLines)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [entries])

  return (
    <div className="bg-[#050508] border border-terminal-border rounded-sm p-3 max-h-48 overflow-y-auto">
      <AnimatePresence initial={false}>
        {visible.map(entry => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="font-mono text-xs leading-relaxed"
            style={{ color: levelColor[entry.level] }}
          >
            [{format(new Date(entry.timestamp), 'HH:mm:ss')}] [{entry.level}] &gt; {entry.message}
          </motion.div>
        ))}
      </AnimatePresence>
      <div ref={bottomRef} />
    </div>
  )
}
