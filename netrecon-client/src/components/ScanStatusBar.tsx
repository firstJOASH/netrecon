import { motion } from 'framer-motion'
import { useScan } from '../context/ScanContext'
import { formatDistanceToNow } from 'date-fns'

export const ScanStatusBar = () => {
  const { scanSession } = useScan()
  const status = scanSession?.status ?? 'IDLE'

  return (
    <div className="flex items-center gap-3">
      {status === 'SCANNING' && (
        <>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full bg-cyber-green opacity-75" />
            <span className="relative inline-flex h-2 w-2 bg-cyber-green" />
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-cyber-green">SCANNING</span>
          {scanSession?.startedAt && (
            <span className="font-mono text-xs text-text-muted">
              {formatDistanceToNow(new Date(scanSession.startedAt), { addSuffix: false })}
            </span>
          )}
        </>
      )}
      {status === 'IDLE' && (
        <>
          <span className="h-2 w-2 bg-cyber-amber rounded-sm" />
          <span className="font-mono text-xs uppercase tracking-widest text-cyber-amber">IDLE</span>
        </>
      )}
      {status === 'ERROR' && (
        <>
          <motion.span
            className="h-2 w-2 bg-cyber-red"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
          <span className="font-mono text-xs uppercase tracking-widest text-cyber-red">THREAT DETECTED</span>
        </>
      )}
      {status === 'STOPPED' && (
        <>
          <span className="h-2 w-2 bg-text-muted rounded-sm" />
          <span className="font-mono text-xs uppercase tracking-widest text-text-muted">STOPPED</span>
        </>
      )}
    </div>
  )
}
