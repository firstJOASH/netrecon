import { useState } from 'react'
import { PageWrapper } from '../components/PageWrapper'
import { EventCard } from '../components/EventCard'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { mockEvents } from '../utils/mockData'
import type { ISecurityEvent } from '../interfaces/types'

type SevFilter = 'ALL' | ISecurityEvent['severity']
type TypeFilter = 'ALL' | 'DEAUTH' | 'EVIL_TWIN' | 'HANDSHAKE' | 'WEP' | 'OPEN'

export const EventsPage = () => {
  const [events, setEvents] = useState(mockEvents)
  const [sevFilter, setSevFilter] = useState<SevFilter>('ALL')
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('ALL')
  const [confirmClear, setConfirmClear] = useState(false)

  const filtered = events.filter(e => {
    const matchSev  = sevFilter === 'ALL' || e.severity === sevFilter
    const matchType =
      typeFilter === 'ALL'       ? true :
      typeFilter === 'DEAUTH'    ? e.type === 'DEAUTH_ATTACK' :
      typeFilter === 'EVIL_TWIN' ? e.type === 'EVIL_TWIN' :
      typeFilter === 'HANDSHAKE' ? e.type === 'HANDSHAKE_CAPTURED' :
      typeFilter === 'WEP'       ? e.type === 'WEP_DETECTED' :
      typeFilter === 'OPEN'      ? e.type === 'OPEN_NETWORK' : true
    return matchSev && matchType
  })

  const sevTabs: SevFilter[] = ['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFO']
  const typeTabs: TypeFilter[] = ['ALL', 'DEAUTH', 'EVIL_TWIN', 'HANDSHAKE', 'WEP', 'OPEN']

  return (
    <PageWrapper>
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <span className="font-mono text-xl font-bold text-cyber-cyan">// SECURITY_EVENTS_LOG</span>
          <button onClick={() => setConfirmClear(true)}
            className="px-4 py-1.5 text-xs font-mono uppercase tracking-widest border border-terminal-border text-text-secondary hover:border-cyber-red hover:text-cyber-red rounded transition-colors">
            CLEAR EVENTS
          </button>
        </div>

        <div className="flex gap-1 flex-wrap">
          {sevTabs.map(t => (
            <button key={t} onClick={() => setSevFilter(t)}
              className={`px-3 py-1 text-xs font-mono uppercase tracking-widest border rounded-sm transition-colors ${
                sevFilter === t ? 'border-cyber-cyan text-cyber-cyan bg-[#00d4ff11]' : 'border-terminal-border text-text-muted hover:border-cyber-cyan hover:text-cyber-cyan'
              }`}>{t}</button>
          ))}
        </div>

        <div className="flex gap-1 flex-wrap">
          {typeTabs.map(t => (
            <button key={t} onClick={() => setTypeFilter(t)}
              className={`px-3 py-1 text-xs font-mono uppercase tracking-widest border rounded-sm transition-colors ${
                typeFilter === t ? 'border-cyber-amber text-cyber-amber bg-[#ffaa0011]' : 'border-terminal-border text-text-muted hover:border-cyber-amber hover:text-cyber-amber'
              }`}>{t}</button>
          ))}
        </div>

        <div className="space-y-2">
          {filtered.length === 0
            ? <div className="font-mono text-xs text-text-muted text-center py-8">// NO_EVENTS_MATCH_FILTER</div>
            : filtered.map(e => <EventCard key={e.eventId} event={e} />)
          }
        </div>
      </div>

      <ConfirmDialog
        open={confirmClear}
        title="CLEAR ALL EVENTS"
        message="This will permanently delete all security events from this session. This action cannot be undone."
        onConfirm={() => { setEvents([]); setConfirmClear(false) }}
        onCancel={() => setConfirmClear(false)}
      />
    </PageWrapper>
  )
}
