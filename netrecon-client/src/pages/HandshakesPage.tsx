import { useState } from 'react'
import { PageWrapper } from '../components/PageWrapper'
import { HandshakeCard } from '../components/HandshakeCard'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { mockHandshakes } from '../utils/mockData'
import type { IHandshake } from '../interfaces/types'

export const HandshakesPage = () => {
  const [handshakes, setHandshakes] = useState<IHandshake[]>(mockHandshakes)
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)

  const handleDelete = () => {
    if (deleteTarget) setHandshakes(h => h.filter(x => x.handshakeId !== deleteTarget))
    setDeleteTarget(null)
  }

  return (
    <PageWrapper>
      <div className="space-y-4">
        <span className="font-mono text-xl font-bold text-cyber-cyan">// HANDSHAKE_CAPTURES</span>

        {handshakes.length === 0
          ? (
            <div className="text-center py-16">
              <div className="font-mono text-sm text-text-muted">// NO_HANDSHAKES_CAPTURED</div>
              <div className="font-mono text-xs text-text-muted mt-2">Start a scan to capture WPA handshakes</div>
            </div>
          )
          : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {handshakes.map(h => (
                <HandshakeCard
                  key={h.handshakeId}
                  handshake={h}
                  onAnalyze={() => {}}
                  onDelete={() => setDeleteTarget(h.handshakeId)}
                />
              ))}
            </div>
          )
        }
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        title="DELETE HANDSHAKE"
        message="This will permanently delete the captured handshake file. This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </PageWrapper>
  )
}
