import { useState } from 'react'
import { PageWrapper } from '../components/PageWrapper'
import { useScan } from '../context/ScanContext'
import { format } from 'date-fns'

export const ClientsPage = () => {
  const { clients, networks } = useScan()
  const [filterBSSID, setFilterBSSID] = useState('')

  const getSSID = (bssid: string) => networks.find(n => n.bssid === bssid)?.ssid || '—'

  const filtered = filterBSSID
    ? clients.filter(c => c.associatedBSSID === filterBSSID)
    : clients

  return (
    <PageWrapper>
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <span className="font-mono text-xl font-bold text-cyber-cyan">// CLIENT_DEVICES</span>
          <select value={filterBSSID} onChange={e => setFilterBSSID(e.target.value)}
            className="bg-[#050508] border border-terminal-border text-text-primary font-mono text-xs px-3 py-1.5 rounded-sm focus:border-cyber-cyan focus:outline-none">
            <option value="">ALL ACCESS POINTS</option>
            {networks.map(n => <option key={n.bssid} value={n.bssid}>{n.ssid || n.bssid}</option>)}
          </select>
        </div>

        <div className="border border-terminal-border rounded-sm overflow-hidden">
          <table className="w-full text-xs font-mono">
            <thead>
              <tr className="bg-terminal-surface border-b border-terminal-border">
                {['MAC','VENDOR','ASSOCIATED_AP','SSID','PWR','PACKETS','LAST_SEEN'].map(h => (
                  <th key={h} className="px-3 py-2 text-left text-text-muted uppercase tracking-widest font-normal">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.mac} className="border-b border-terminal-border hover:bg-terminal-surface transition-colors">
                  <td className="px-3 py-2 text-cyber-cyan">{c.mac}</td>
                  <td className="px-3 py-2 text-text-secondary">{c.vendor ?? <span className="text-text-muted">UNKNOWN</span>}</td>
                  <td className="px-3 py-2 text-cyber-cyan">{c.associatedBSSID}</td>
                  <td className="px-3 py-2 text-text-primary">{getSSID(c.associatedBSSID)}</td>
                  <td className="px-3 py-2 text-text-secondary">{c.signalStrength} dBm</td>
                  <td className="px-3 py-2 text-text-secondary">{c.packetCount}</td>
                  <td className="px-3 py-2 text-text-muted">{format(new Date(c.lastSeen), 'HH:mm:ss')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border border-terminal-border rounded-sm p-4 bg-terminal-surface">
          <div className="font-mono text-xs text-text-muted uppercase tracking-widest mb-2">// EDUCATIONAL NOTE</div>
          <p className="font-mono text-xs text-text-secondary">
            DEAUTH SIMULATION is disabled in this demo. In a real assessment, deauthentication
            frames can be used to force clients to reconnect and capture WPA handshakes.
            Only perform on networks you are authorized to test.
          </p>
        </div>
      </div>
    </PageWrapper>
  )
}
