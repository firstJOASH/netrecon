import { useState } from 'react'
import { PageWrapper } from '../components/PageWrapper'
import { EncryptionBadge } from '../components/EncryptionBadge'
import { SignalBar } from '../components/SignalBar'
import { NetworkDetailDrawer } from '../components/NetworkDetailDrawer'
import { useScan } from '../context/ScanContext'
import type { IAccessPoint } from '../interfaces/types'

type Filter = 'ALL' | 'OPEN' | 'WEP' | 'WPA2' | 'HIDDEN' | 'THREATS'

export const NetworksPage = () => {
  const { networks } = useScan()
  const [filter, setFilter] = useState<Filter>('ALL')
  const [search, setSearch] = useState('')
  const [selectedAP, setSelectedAP] = useState<IAccessPoint | null>(null)
  const [page, setPage] = useState(0)
  const PER_PAGE = 30

  const filtered = networks.filter(ap => {
    const matchSearch = ap.ssid.toLowerCase().includes(search.toLowerCase()) || ap.bssid.toLowerCase().includes(search.toLowerCase())
    const matchFilter =
      filter === 'ALL'    ? true :
      filter === 'OPEN'   ? ap.encryption === 'OPEN' :
      filter === 'WEP'    ? ap.encryption === 'WEP' :
      filter === 'WPA2'   ? ap.encryption === 'WPA2' :
      filter === 'HIDDEN' ? ap.isHidden :
      filter === 'THREATS'? ap.encryption === 'OPEN' || ap.encryption === 'WEP' : true
    return matchSearch && matchFilter
  })

  const paged = filtered.slice(page * PER_PAGE, (page + 1) * PER_PAGE)
  const tabs: Filter[] = ['ALL', 'OPEN', 'WEP', 'WPA2', 'HIDDEN', 'THREATS']

  const rowClass = (ap: IAccessPoint) => {
    if (ap.encryption === 'OPEN') return 'bg-[#ff333309] border-l-2 border-cyber-red'
    if (ap.encryption === 'WEP')  return 'bg-[#ffaa0009] border-l-2 border-cyber-amber'
    return 'border-l-2 border-transparent'
  }

  return (
    <PageWrapper>
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <span className="font-mono text-xl font-bold text-cyber-cyan">// ACCESS_POINTS_DATABASE</span>
          <button className="px-4 py-1.5 text-xs font-mono uppercase tracking-widest border border-terminal-border text-text-secondary hover:border-cyber-cyan hover:text-cyber-cyan rounded transition-colors">
            EXPORT CSV
          </button>
        </div>

        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="SEARCH SSID OR BSSID..."
          className="w-full max-w-sm bg-[#050508] border border-terminal-border text-text-primary font-mono text-xs px-3 py-2 rounded-sm focus:border-cyber-cyan focus:outline-none" />

        <div className="flex gap-1 flex-wrap">
          {tabs.map(t => (
            <button key={t} onClick={() => { setFilter(t); setPage(0) }}
              className={`px-3 py-1 text-xs font-mono uppercase tracking-widest border rounded-sm transition-colors ${
                filter === t ? 'border-cyber-cyan text-cyber-cyan bg-[#00d4ff11]' : 'border-terminal-border text-text-muted hover:border-cyber-cyan hover:text-cyber-cyan'
              }`}>{t}</button>
          ))}
        </div>

        <div className="border border-terminal-border rounded-sm overflow-hidden">
          <table className="w-full text-xs font-mono">
            <thead>
              <tr className="bg-terminal-surface border-b border-terminal-border">
                {['SSID','BSSID','CH','ENC','PWR','BEACONS','DATA','CLIENTS','VENDOR'].map(h => (
                  <th key={h} className="px-3 py-2 text-left text-text-muted uppercase tracking-widest font-normal">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map(ap => (
                <tr key={ap.bssid} onClick={() => setSelectedAP(ap)}
                  className={`border-b border-terminal-border cursor-pointer hover:bg-terminal-surface transition-colors ${rowClass(ap)}`}>
                  <td className="px-3 py-2 text-text-primary">{ap.ssid || <span className="text-text-muted">[HIDDEN]</span>}</td>
                  <td className="px-3 py-2 text-cyber-cyan">{ap.bssid}</td>
                  <td className="px-3 py-2 text-text-secondary">{ap.channel}</td>
                  <td className="px-3 py-2"><EncryptionBadge enc={ap.encryption} /></td>
                  <td className="px-3 py-2"><SignalBar dbm={ap.signalStrength} /></td>
                  <td className="px-3 py-2 text-text-secondary">{ap.beaconCount}</td>
                  <td className="px-3 py-2 text-text-secondary">{ap.dataPackets}</td>
                  <td className="px-3 py-2 text-text-secondary">{ap.clients.length}</td>
                  <td className="px-3 py-2 text-text-secondary">{ap.vendor ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length > PER_PAGE && (
          <div className="flex gap-2 items-center font-mono text-xs text-text-muted">
            <button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0}
              className="px-3 py-1 border border-terminal-border rounded-sm hover:border-cyber-cyan hover:text-cyber-cyan disabled:opacity-30 transition-colors">PREV</button>
            <span>{page + 1} / {Math.ceil(filtered.length / PER_PAGE)}</span>
            <button onClick={() => setPage(p => p + 1)} disabled={(page + 1) * PER_PAGE >= filtered.length}
              className="px-3 py-1 border border-terminal-border rounded-sm hover:border-cyber-cyan hover:text-cyber-cyan disabled:opacity-30 transition-colors">NEXT</button>
          </div>
        )}
      </div>
      <NetworkDetailDrawer ap={selectedAP} onClose={() => setSelectedAP(null)} />
    </PageWrapper>
  )
}
