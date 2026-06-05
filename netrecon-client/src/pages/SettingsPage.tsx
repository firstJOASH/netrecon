import { useState } from 'react'
import { PageWrapper } from '../components/PageWrapper'
import { useTheme } from '../context/ThemeContext'
import { useScan } from '../context/ScanContext'

export const SettingsPage = () => {
  const { theme, toggleTheme } = useTheme()
  const { scanSession } = useScan()
  const [scanInterval, setScanInterval] = useState(1000)
  const [ttl, setTtl] = useState(30)
  const [autoHandshake, setAutoHandshake] = useState(true)

  const Card = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="border border-terminal-border bg-terminal-surface rounded-sm p-4 space-y-3">
      <div className="font-mono text-xs text-text-muted uppercase tracking-widest border-b border-terminal-border pb-2">{title}</div>
      {children}
    </div>
  )

  const StatusBadge = ({ ok, label }: { ok: boolean; label: string }) => (
    <span className={`px-2 py-0.5 text-xs font-mono font-bold rounded-sm border ${ok ? 'text-cyber-green border-cyber-green bg-[#00ff8811]' : 'text-cyber-red border-cyber-red bg-[#ff333311]'}`}>
      {label}
    </span>
  )

  return (
    <PageWrapper>
      <div className="space-y-4">
        <span className="font-mono text-xl font-bold text-cyber-cyan">// SYSTEM_CONFIGURATION</span>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card title="// WIRELESS_INTERFACE">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-text-secondary">wlan0mon</span>
              <StatusBadge ok={scanSession?.status === 'SCANNING'} label={scanSession?.status === 'SCANNING' ? 'MONITOR MODE' : 'MANAGED'} />
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 text-xs font-mono uppercase tracking-widest border border-cyber-green text-cyber-green bg-[#00ff8811] hover:bg-[#00ff8822] rounded transition-colors">
                ENABLE MONITOR
              </button>
              <button className="px-3 py-1.5 text-xs font-mono uppercase tracking-widest border border-terminal-border text-text-secondary hover:border-cyber-red hover:text-cyber-red rounded transition-colors">
                DISABLE MONITOR
              </button>
            </div>
          </Card>

          <Card title="// SCANNING_TOOLS_STATUS">
            {[
              { label: 'aircrack-ng', value: 'v1.7', ok: true },
              { label: 'airodump-ng', value: 'AVAILABLE', ok: true },
              { label: 'Node.js', value: 'v18.x', ok: true },
              { label: 'WebSocket', value: 'DEMO MODE', ok: false },
            ].map(t => (
              <div key={t.label} className="flex items-center justify-between">
                <span className="font-mono text-xs text-text-secondary">{t.label}</span>
                <StatusBadge ok={t.ok} label={t.value} />
              </div>
            ))}
          </Card>

          <Card title="// SCAN_PARAMETERS">
            <div className="space-y-3">
              <div>
                <label className="font-mono text-xs text-text-muted uppercase tracking-wider block mb-1">SCAN INTERVAL (ms)</label>
                <input type="number" value={scanInterval} onChange={e => setScanInterval(+e.target.value)}
                  className="w-full bg-[#050508] border border-terminal-border text-text-primary font-mono text-xs px-3 py-2 rounded-sm focus:border-cyber-cyan focus:outline-none" />
              </div>
              <div>
                <label className="font-mono text-xs text-text-muted uppercase tracking-wider block mb-1">NETWORK TTL (seconds)</label>
                <input type="number" value={ttl} onChange={e => setTtl(+e.target.value)}
                  className="w-full bg-[#050508] border border-terminal-border text-text-primary font-mono text-xs px-3 py-2 rounded-sm focus:border-cyber-cyan focus:outline-none" />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={autoHandshake} onChange={e => setAutoHandshake(e.target.checked)} className="accent-cyber-cyan" />
                <span className="font-mono text-xs text-text-secondary">AUTO-DETECT HANDSHAKES</span>
              </label>
            </div>
          </Card>

          <Card title="// APPEARANCE">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-text-secondary">CURRENT MODE</span>
              <span className={`font-mono text-xs font-bold ${theme === 'dark' ? 'text-cyber-cyan' : 'text-cyber-amber'}`}>
                {theme === 'dark' ? 'DARK (TERMINAL)' : 'LIGHT (REPORT)'}
              </span>
            </div>
            <button onClick={toggleTheme}
              className="w-full px-4 py-2 text-xs font-mono uppercase tracking-widest border border-terminal-border text-text-secondary hover:border-cyber-cyan hover:text-cyber-cyan rounded transition-colors">
              TOGGLE {theme === 'dark' ? 'LIGHT' : 'DARK'} MODE
            </button>
          </Card>
        </div>

        <div className="border border-cyber-red bg-[#ff333309] rounded-sm p-4">
          <div className="font-mono text-xs text-cyber-red uppercase tracking-widest mb-2">// ABOUT_NETRECON</div>
          <div className="font-mono text-xs text-text-secondary space-y-1">
            <div>Version: 1.0.0 — Build: 2026-03-14</div>
            <div>Case Study: Federal University Dutsin-Ma</div>
            <div className="text-cyber-red font-bold mt-2">FOR AUTHORIZED AUDITING ONLY</div>
            <div className="text-text-muted">
              This tool is intended for educational and authorized security assessment purposes only.
              Unauthorized use against networks you do not own or have explicit permission to test is illegal.
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
