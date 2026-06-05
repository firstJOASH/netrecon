import { useState } from 'react'
import { motion } from 'framer-motion'
import { PageWrapper } from '../components/PageWrapper'
import { EncryptionBadge } from '../components/EncryptionBadge'
import { TerminalLog } from '../components/TerminalLog'
import { NetworkDetailDrawer } from '../components/NetworkDetailDrawer'
import { RadarIcon } from '../components/RadarIcon'
import { containerVariants, itemVariants } from '../utils/animations'
import { useScan } from '../context/ScanContext'
import { mockLogs, mockHandshakes } from '../utils/mockData'
import type { IAccessPoint } from '../interfaces/types'
import { format } from 'date-fns'

export const ScannerPage = () => {
  const { networks, clients, scanSession, setScanSession } = useScan()
  const [selectedAP, setSelectedAP] = useState<IAccessPoint | null>(null)
  const [iface, setIface] = useState('wlan0mon')
  const isScanning = scanSession?.status === 'SCANNING'

  const toggleScan = () => {
    setScanSession(isScanning
      ? { ...scanSession!, status: 'STOPPED' }
      : { sessionId: 'SESS-001', interface: iface, startedAt: new Date().toISOString(), status: 'SCANNING', networksFound: networks.length, clientsFound: clients.length, handshakesCaptured: 1, eventsDetected: 5 }
    )
  }

  const rowClass = (ap: IAccessPoint) => {
    if (ap.encryption === 'OPEN') return 'bg-[#ff333309] border-l-2 border-cyber-red'
    if (ap.encryption === 'WEP')  return 'bg-[#ffaa0009] border-l-2 border-cyber-amber'
    return 'border-l-2 border-transparent'
  }

  return (
    <PageWrapper>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xl font-bold text-cyber-cyan">// ACTIVE_SCANNER</span>
          <select value={iface} onChange={e => setIface(e.target.value)}
            className="bg-[#050508] border border-terminal-border text-text-primary font-mono text-xs px-3 py-1.5 rounded-sm focus:border-cyber-cyan focus:outline-none">
            <option>wlan0mon</option><option>wlan0</option><option>wlan1</option>
          </select>
          <RadarIcon isScanning={isScanning} />
          <button onClick={toggleScan}
            className={`px-4 py-1.5 text-xs font-mono uppercase tracking-widest border rounded transition-colors ${
              isScanning
                ? 'border-cyber-red text-cyber-red bg-[#ff333311] hover:bg-[#ff333322]'
                : 'border-cyber-green text-cyber-green bg-[#00ff8811] hover:bg-[#00ff8822]'
            }`}>
            {isScanning ? 'STOP SCAN' : 'START SCAN'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
          {/* Network Table */}
          <div className="lg:col-span-3">
            <div className="font-mono text-xs text-cyber-cyan uppercase tracking-widest mb-2">
              // DETECTED_NETWORKS [{networks.length}]
            </div>
            <div className="border border-terminal-border rounded-sm overflow-hidden">
              <table className="w-full text-xs font-mono">
                <thead>
                  <tr className="bg-terminal-surface border-b border-terminal-border">
                    {['SSID','BSSID','CH','ENC','PWR','CLIENTS'].map(h => (
                      <th key={h} className="px-3 py-2 text-left text-text-muted uppercase tracking-widest font-normal">{h}</th>
                    ))}
                  </tr>
                </thead>
                <motion.tbody variants={containerVariants} initial="hidden" animate="show">
                  {networks.map(ap => (
                    <motion.tr key={ap.bssid} variants={itemVariants}
                      onClick={() => setSelectedAP(ap)}
                      className={`border-b border-terminal-border cursor-pointer hover:bg-terminal-surface transition-colors ${rowClass(ap)}`}>
                      <td className="px-3 py-2 text-text-primary">{ap.ssid || <span className="text-text-muted">[HIDDEN]</span>}</td>
                      <td className="px-3 py-2 text-cyber-cyan">{ap.bssid}</td>
                      <td className="px-3 py-2 text-text-secondary">{ap.channel}</td>
                      <td className="px-3 py-2"><EncryptionBadge enc={ap.encryption} /></td>
                      <td className="px-3 py-2 text-text-secondary">{ap.signalStrength}</td>
                      <td className="px-3 py-2 text-text-secondary">{ap.clients.length}</td>
                    </motion.tr>
                  ))}
                </motion.tbody>
              </table>
            </div>
          </div>

          {/* Right Panels */}
          <div className="lg:col-span-2 space-y-3">
            {/* Clients */}
            <div>
              <div className="font-mono text-xs text-cyber-cyan uppercase tracking-widest mb-2">// CONNECTED_CLIENTS</div>
              <div className="border border-terminal-border rounded-sm overflow-hidden">
                <table className="w-full text-xs font-mono">
                  <thead>
                    <tr className="bg-terminal-surface border-b border-terminal-border">
                      {['MAC','BSSID','PWR','PKTS'].map(h => (
                        <th key={h} className="px-3 py-2 text-left text-text-muted uppercase tracking-widest font-normal">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {clients.map(c => (
                      <tr key={c.mac} className="border-b border-terminal-border hover:bg-terminal-surface">
                        <td className="px-3 py-2 text-cyber-cyan">{c.mac.slice(0,11)}...</td>
                        <td className="px-3 py-2 text-text-secondary">{c.associatedBSSID.slice(0,8)}...</td>
                        <td className="px-3 py-2 text-text-secondary">{c.signalStrength}</td>
                        <td className="px-3 py-2 text-text-secondary">{c.packetCount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Handshakes */}
            <div>
              <div className="font-mono text-xs text-cyber-cyan uppercase tracking-widest mb-2">// HANDSHAKES_CAPTURED</div>
              <div className="space-y-1">
                {mockHandshakes.map(h => (
                  <div key={h.handshakeId} className="border border-terminal-border border-l-2 bg-terminal-surface rounded-sm px-3 py-2 flex items-center justify-between"
                    style={{ borderLeftColor: '#00ff88' }}>
                    <div>
                      <div className="font-mono text-xs text-cyber-cyan">{h.ssid}</div>
                      <div className="font-mono text-xs text-text-muted">{format(new Date(h.capturedAt), 'HH:mm:ss')}</div>
                    </div>
                    <button className="px-2 py-1 text-xs font-mono uppercase border border-cyber-amber text-cyber-amber bg-[#ffaa0011] hover:bg-[#ffaa0022] rounded transition-colors">
                      CRACK
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Log */}
            <div>
              <div className="font-mono text-xs text-cyber-cyan uppercase tracking-widest mb-2">// TERMINAL_LOG</div>
              <TerminalLog entries={mockLogs} />
            </div>
          </div>
        </div>
      </div>

      <NetworkDetailDrawer ap={selectedAP} onClose={() => setSelectedAP(null)} />
    </PageWrapper>
  )
}
