import type { ISecurityEvent } from '../interfaces/types'

const styles: Record<ISecurityEvent['severity'], string> = {
  INFO:     'bg-[#8888aa22] text-text-secondary border border-text-muted',
  LOW:      'bg-[#00d4ff22] text-cyber-cyan border border-cyber-cyan',
  MEDIUM:   'bg-[#ffaa0022] text-cyber-amber border border-cyber-amber',
  HIGH:     'bg-[#ff333322] text-cyber-red border border-cyber-red',
  CRITICAL: 'bg-[#ff333344] text-cyber-red border border-cyber-red',
}

export const SeverityBadge = ({ severity }: { severity: ISecurityEvent['severity'] }) => (
  <span className={`px-2 py-0.5 text-xs font-mono font-bold rounded-sm ${styles[severity]}`}>
    {severity}
  </span>
)
