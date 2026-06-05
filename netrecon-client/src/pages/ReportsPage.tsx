import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { PageWrapper } from '../components/PageWrapper'
import type { IReportConfig } from '../interfaces/types'
import { useScan } from '../context/ScanContext'
import { mockEvents, mockHandshakes } from '../utils/mockData'
import { format } from 'date-fns'

export const ReportsPage = () => {
  const { networks, clients } = useScan()
  const { register, watch } = useForm<IReportConfig>({
    defaultValues: {
      analystName: '', targetOrg: 'Federal University Dutsin-Ma',
      reportDate: format(new Date(), 'yyyy-MM-dd'),
      includeNetworks: true, includeClients: true,
      includeEvents: true, includeHandshakes: true,
      notes: '', sessionId: 'SESS-001',
    }
  })
  const values = watch()
  const [saved, setSaved] = useState<Array<{ date: string; org: string }>>([])

  const handleGenerate = () => {
    setSaved(p => [{ date: values.reportDate, org: values.targetOrg }, ...p])
    window.print()
  }

  const handleExportJSON = () => {
    const data = {
      config: values,
      networks: values.includeNetworks ? networks : [],
      clients: values.includeClients ? clients : [],
      events: values.includeEvents ? mockEvents : [],
      handshakes: values.includeHandshakes ? mockHandshakes : [],
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'netrecon-report.json'; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <PageWrapper>
      <div className="space-y-4">
        <span className="font-mono text-xl font-bold text-cyber-cyan">// REPORT_GENERATOR</span>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Form */}
          <div className="border border-terminal-border bg-terminal-surface rounded-sm p-4 space-y-3">
            <div className="font-mono text-xs text-text-muted uppercase tracking-widest mb-2">// REPORT_CONFIG</div>
            {[
              { label: 'ANALYST NAME', name: 'analystName' as const, placeholder: 'Enter analyst name' },
              { label: 'TARGET ORGANIZATION', name: 'targetOrg' as const, placeholder: 'Organization name' },
              { label: 'REPORT DATE', name: 'reportDate' as const, type: 'date' },
            ].map(f => (
              <div key={f.name}>
                <label className="font-mono text-xs text-text-muted uppercase tracking-wider block mb-1">{f.label}</label>
                <input {...register(f.name)} type={f.type || 'text'} placeholder={f.placeholder}
                  className="w-full bg-[#050508] border border-terminal-border text-text-primary font-mono text-xs px-3 py-2 rounded-sm focus:border-cyber-cyan focus:outline-none" />
              </div>
            ))}

            <div className="space-y-2">
              <div className="font-mono text-xs text-text-muted uppercase tracking-wider">INCLUDE SECTIONS</div>
              {[
                { name: 'includeNetworks' as const, label: 'Networks' },
                { name: 'includeClients' as const, label: 'Clients' },
                { name: 'includeEvents' as const, label: 'Security Events' },
                { name: 'includeHandshakes' as const, label: 'Handshakes' },
              ].map(c => (
                <label key={c.name} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" {...register(c.name)} className="accent-cyber-cyan" />
                  <span className="font-mono text-xs text-text-secondary">{c.label}</span>
                </label>
              ))}
            </div>

            <div>
              <label className="font-mono text-xs text-text-muted uppercase tracking-wider block mb-1">NOTES</label>
              <textarea {...register('notes')} rows={3}
                className="w-full bg-[#050508] border border-terminal-border text-text-primary font-mono text-xs px-3 py-2 rounded-sm focus:border-cyber-cyan focus:outline-none resize-none" />
            </div>

            <div className="flex gap-2">
              <button onClick={handleGenerate}
                className="flex-1 px-4 py-2 text-xs font-mono uppercase tracking-widest border border-cyber-cyan text-cyber-cyan bg-[#00d4ff11] hover:bg-[#00d4ff22] rounded transition-colors">
                GENERATE / EXPORT PDF
              </button>
              <button onClick={handleExportJSON}
                className="px-4 py-2 text-xs font-mono uppercase tracking-widest border border-terminal-border text-text-secondary hover:border-cyber-cyan hover:text-cyber-cyan rounded transition-colors">
                JSON
              </button>
            </div>
          </div>

          {/* Preview */}
          <div className="border border-terminal-border bg-terminal-surface rounded-sm p-4 font-sans text-sm text-text-primary space-y-3 overflow-y-auto max-h-[600px]">
            <div className="font-mono text-xs text-text-muted uppercase tracking-widest mb-2">// REPORT_PREVIEW</div>
            <h1 className="text-lg font-bold">WiFi Vulnerability Assessment Report</h1>
            <p><strong>Organization:</strong> {values.targetOrg || '—'}</p>
            <p><strong>Analyst:</strong> {values.analystName || '—'}</p>
            <p><strong>Date:</strong> {values.reportDate}</p>
            {values.includeNetworks && <p><strong>Networks Found:</strong> {networks.length}</p>}
            {values.includeClients && <p><strong>Clients Detected:</strong> {clients.length}</p>}
            {values.includeEvents && <p><strong>Security Events:</strong> {mockEvents.length}</p>}
            {values.includeHandshakes && <p><strong>Handshakes Captured:</strong> {mockHandshakes.length}</p>}
            {values.notes && <p><strong>Notes:</strong> {values.notes}</p>}
            <p className="text-xs text-text-muted mt-4 border-t border-terminal-border pt-2">
              FOR AUTHORIZED AUDITING ONLY — Federal University Dutsin-Ma Network Security Assessment
            </p>
          </div>
        </div>

        {/* Previous Reports */}
        {saved.length > 0 && (
          <div>
            <div className="font-mono text-xs text-text-muted uppercase tracking-widest mb-2">// PREVIOUS_REPORTS</div>
            <div className="space-y-1">
              {saved.map((r, i) => (
                <div key={i} className="border border-terminal-border bg-terminal-surface rounded-sm px-3 py-2 flex items-center justify-between">
                  <span className="font-mono text-xs text-text-secondary">{r.date} — {r.org}</span>
                  <button className="font-mono text-xs text-text-muted hover:text-cyber-red transition-colors">DELETE</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </PageWrapper>
  )
}
