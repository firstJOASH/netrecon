import { motion } from 'framer-motion'
import { ShieldOff, Copy, Key, Unlock, AlertTriangle, UserPlus, UserMinus } from 'lucide-react'
import type { ISecurityEvent } from '../interfaces/types'
import { SeverityBadge } from './SeverityBadge'
import { format } from 'date-fns'

const icons: Record<ISecurityEvent['type'], React.ReactNode> = {
  DEAUTH_ATTACK:       <ShieldOff size={14} className="text-cyber-red" />,
  EVIL_TWIN:           <Copy size={14} className="text-cyber-red" />,
  HANDSHAKE_CAPTURED:  <Key size={14} className="text-cyber-green" />,
  OPEN_NETWORK:        <Unlock size={14} className="text-cyber-red" />,
  WEP_DETECTED:        <AlertTriangle size={14} className="text-cyber-amber" />,
  PMKID_CAPTURED:      <Key size={14} className="text-cyber-amber" />,
  NEW_CLIENT:          <UserPlus size={14} className="text-cyber-cyan" />,
  CLIENT_DISCONNECTED: <UserMinus size={14} className="text-text-muted" />,
}

const borderColor: Record<ISecurityEvent['severity'], string> = {
  INFO: '#8888aa', LOW: '#00d4ff', MEDIUM: '#ffaa00', HIGH: '#ff3333', CRITICAL: '#ff3333',
}

export const EventCard = ({ event }: { event: ISecurityEvent }) => {
  const isFlashing = event.severity === 'CRITICAL' || event.severity === 'HIGH'
  const bColor = borderColor[event.severity]

  const inner = (
    <div
      className="bg-terminal-surface rounded-sm p-3 border-l-2"
      style={{ borderLeftColor: bColor, borderTop: `1px solid ${bColor}22`, borderRight: `1px solid ${bColor}22`, borderBottom: `1px solid ${bColor}22` }}
    >
      <div className="flex items-start justify-between gap-2 mb-1">
        <div className="flex items-center gap-2">
          {icons[event.type]}
          <span className="font-mono text-xs uppercase tracking-wider text-text-primary">{event.type.replace(/_/g, ' ')}</span>
        </div>
        <SeverityBadge severity={event.severity} />
      </div>
      <p className="font-mono text-xs text-text-secondary mb-1">{event.description}</p>
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-cyber-cyan">{event.targetBSSID}</span>
        <span className="font-mono text-xs text-text-muted">{format(new Date(event.timestamp), 'HH:mm:ss')}</span>
      </div>
    </div>
  )

  if (!isFlashing) return inner

  return (
    <motion.div
      animate={{ borderColor: [bColor, `${bColor}00`, bColor] }}
      transition={{ duration: 0.8, repeat: Infinity }}
      className="rounded-sm border"
      style={{ borderColor: bColor }}
    >
      {inner}
    </motion.div>
  )
}
