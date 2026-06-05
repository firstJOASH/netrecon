import { motion } from 'framer-motion'
import type { ComponentType } from 'react'
import _CountUp from 'react-countup'

// react-countup is CJS with a .default wrapper
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CountUp = (_CountUp as any).default ?? _CountUp

interface StatCardProps {
  label: string
  value: number
  icon: ComponentType<{ size?: number; style?: React.CSSProperties }>
  color?: string
  danger?: boolean
  suffix?: string
}

export const StatCard = ({ label, value, icon: Icon, color = '#00d4ff', danger, suffix }: StatCardProps) => (
  <motion.div
    whileHover={{ boxShadow: danger ? '0 0 12px #ff333333' : '0 0 12px #00d4ff33', borderColor: danger ? '#ff333366' : '#00d4ff66' }}
    transition={{ duration: 0.2 }}
    className="border border-terminal-border bg-terminal-surface rounded-sm p-4 space-y-2"
  >
    <div className="flex items-center justify-between">
      <span className="font-mono text-xs uppercase tracking-widest text-text-muted">{label}</span>
      <Icon size={14} style={{ color }} />
    </div>
    <div className="font-mono text-2xl font-bold" style={{ color }}>
      <CountUp end={value} duration={1.2} separator="," enableScrollSpy scrollSpyOnce suffix={suffix} />
    </div>
    {danger && value > 0 && (
      <motion.div
        animate={{ opacity: [1, 0.4, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
        className="font-mono text-xs text-cyber-red uppercase tracking-wider"
      >
        ⚠ REQUIRES ATTENTION
      </motion.div>
    )}
  </motion.div>
)
