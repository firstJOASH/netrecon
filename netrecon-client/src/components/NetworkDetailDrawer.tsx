import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import type { IAccessPoint } from '../interfaces/types'
import { EncryptionBadge } from './EncryptionBadge'
import { SignalBar } from './SignalBar'
import { drawerVariants } from '../utils/animations'
import { format } from 'date-fns'

const riskMap: Record<IAccessPoint['encryption'], { label: string; color: string }> = {
  OPEN:  { label: 'CRITICAL RISK — NO ENCRYPTION',      color: '#ff3333' },
  WEP:   { label: 'HIGH RISK — BROKEN ENCRYPTION',      color: '#ffaa00' },
  WPA:   { label: 'MEDIUM RISK — LEGACY PROTOCOL',      color: '#ffaa00' },
  WPA2:  { label: 'LOW RISK — STANDARD ENCRYPTION',     color: '#00d4ff' },
  WPA3:  { label: 'MINIMAL RISK — MODERN ENCRYPTION',   color: '#9b59ff' },
}

interface Props { ap: IAccessPoint | null; onClose: () => void }

export const NetworkDetailDrawer = ({ ap, onClose }: Props) => (
  <AnimatePresence>
    {ap && (
      <>
        <motion.div className="fixed inset-0 bg-black/40 z-40" onClick={onClose}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
        <motion.aside
          variants={drawerVariants} initial="hidden" animate="show" exit="exit"
          className="fixed right-0 top-0 h-full w-[380px] bg-terminal-elevated border-l border-terminal-border z-50 overflow-y-auto"
        >
          <div className="flex items-center justify-between p-4 border-b border-terminal-border">
            <span className="font-mono text-sm font-bold text-cyber-cyan">{ap.ssid || '[HIDDEN NETWORK]'}</span>
            <button onClick={onClose} className="text-text-muted hover:text-cyber-cyan transition-colors"><X size={16} /></button>
          </div>

          <div className="p-4 space-y-4">
            {/* Network Info */}
            <section>
              <div className="font-mono text-xs uppercase tracking-widest text-text-muted mb-2">// NETWORK_INFO</div>
              <div className="space-y-1.5">
                {[
                  ['BSSID', ap.bssid],
                  ['CHANNEL', ap.channel],
                  ['CIPHER', ap.cipher],
                  ['AUTH', ap.authentication],
                  ['VENDOR', ap.vendor ?? 'UNKNOWN'],
                  ['FIRST SEEN', format(new Date(ap.firstSeen), 'HH:mm:ss')],
                  ['LAST SEEN', format(new Date(ap.lastSeen), 'HH:mm:ss')],
                ].map(([k, v]) => (
                  <div key={String(k)} className="flex justify-between">
                    <span className="font-mono text-xs text-text-muted uppercase">{k}</span>
                    <span className="font-mono text-xs text-cyber-cyan">{v}</span>
                  </div>
                ))}
                <div className="flex justify-between items-center">
                  <span className="font-mono text-xs text-text-muted uppercase">ENCRYPTION</span>
                  <EncryptionBadge enc={ap.encryption} />
                </div>
              </div>
            </section>

            {/* Signal */}
            <section>
              <div className="font-mono text-xs uppercase tracking-widest text-text-muted mb-2">// SIGNAL</div>
              <SignalBar dbm={ap.signalStrength} />
            </section>

            {/* Clients */}
            <section>
              <div className="font-mono text-xs uppercase tracking-widest text-text-muted mb-2">// CONNECTED_CLIENTS [{ap.clients.length}]</div>
              {ap.clients.length === 0
                ? <span className="font-mono text-xs text-text-muted">NO CLIENTS DETECTED</span>
                : ap.clients.map(mac => (
                  <div key={mac} className="font-mono text-xs text-cyber-cyan py-0.5">{mac}</div>
                ))
              }
            </section>

            {/* Risk */}
            <section>
              <div className="font-mono text-xs uppercase tracking-widest text-text-muted mb-2">// SECURITY_ASSESSMENT</div>
              <div className="border rounded-sm p-3" style={{ borderColor: riskMap[ap.encryption].color, backgroundColor: `${riskMap[ap.encryption].color}11` }}>
                <span className="font-mono text-xs font-bold" style={{ color: riskMap[ap.encryption].color }}>
                  {riskMap[ap.encryption].label}
                </span>
              </div>
            </section>

            {/* Actions */}
            <section className="flex gap-2">
              <button className="flex-1 px-3 py-2 text-xs font-mono uppercase tracking-widest border border-cyber-cyan text-cyber-cyan bg-[#00d4ff11] hover:bg-[#00d4ff22] rounded transition-colors">
                MONITOR AP
              </button>
              <button className="flex-1 px-3 py-2 text-xs font-mono uppercase tracking-widest border border-terminal-border text-text-secondary hover:border-cyber-cyan hover:text-cyber-cyan rounded transition-colors">
                ADD TO REPORT
              </button>
            </section>
          </div>
        </motion.aside>
      </>
    )}
  </AnimatePresence>
)
