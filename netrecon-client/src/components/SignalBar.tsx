import { motion } from 'framer-motion'
import { dbmToPercent, signalColor, signalLabel } from '../utils/signalHelpers'

export const SignalBar = ({ dbm }: { dbm: number }) => {
  const pct = dbmToPercent(dbm)
  const color = signalColor(dbm)
  const label = signalLabel(dbm)

  return (
    <div className="flex items-center gap-2 min-w-[100px]">
      <div className="flex-1 h-1.5 bg-terminal-dim rounded-sm overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-full rounded-sm"
          style={{ backgroundColor: color }}
        />
      </div>
      <span className="font-mono text-xs w-16 text-right" style={{ color }}>
        {dbm} dBm
      </span>
      <span className="font-mono text-xs text-text-muted w-16 hidden lg:block">{label}</span>
    </div>
  )
}
