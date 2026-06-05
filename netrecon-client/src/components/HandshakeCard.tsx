import type { IHandshake } from '../interfaces/types'
import { format } from 'date-fns'

const crackColors: Record<IHandshake['crackStatus'], string> = {
  UNCHECKED: '#8888aa', CRACKING: '#ffaa00', CRACKED: '#00ff88', FAILED: '#ff3333',
}

interface Props { handshake: IHandshake; onAnalyze?: () => void; onDelete?: () => void }

export const HandshakeCard = ({ handshake, onAnalyze, onDelete }: Props) => (
  <div className="border border-terminal-border border-l-2 bg-terminal-surface rounded-sm p-4 space-y-2"
    style={{ borderLeftColor: '#00ff88' }}>
    <div className="flex items-start justify-between">
      <span className="font-mono text-sm font-bold text-cyber-cyan">{handshake.ssid || '[HIDDEN]'}</span>
      <span className="px-2 py-0.5 text-xs font-mono font-bold rounded-sm border"
        style={{ color: crackColors[handshake.crackStatus], borderColor: crackColors[handshake.crackStatus], backgroundColor: `${crackColors[handshake.crackStatus]}22` }}>
        {handshake.crackStatus}
      </span>
    </div>
    <div className="font-mono text-xs text-cyber-cyan">{handshake.bssid}</div>
    <div className="font-mono text-xs text-text-secondary">CLIENT: {handshake.clientMAC}</div>
    <div className="font-mono text-xs text-text-muted">{format(new Date(handshake.capturedAt), 'yyyy-MM-dd HH:mm:ss')}</div>
    <div className="font-mono text-xs text-text-muted truncate">{handshake.filePath}</div>
    {handshake.crackedPassword && (
      <div className="font-mono text-xs text-cyber-green">PASSWORD: {handshake.crackedPassword}</div>
    )}
    <div className="flex gap-2 pt-1">
      <button onClick={onAnalyze}
        className="px-3 py-1 text-xs font-mono uppercase tracking-widest border border-cyber-amber text-cyber-amber bg-[#ffaa0011] hover:bg-[#ffaa0022] rounded transition-colors">
        ANALYZE
      </button>
      <button onClick={onDelete}
        className="px-3 py-1 text-xs font-mono uppercase tracking-widest border border-cyber-red text-cyber-red bg-transparent hover:bg-[#ff333311] rounded transition-colors">
        DELETE
      </button>
    </div>
  </div>
)
