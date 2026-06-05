import { motion } from 'framer-motion'

export const Skeleton = ({ className = '' }: { className?: string }) => (
  <div className={`relative overflow-hidden rounded-sm bg-terminal-surface border border-terminal-border ${className}`}>
    <motion.div
      className="absolute inset-0 bg-[#00d4ff08]"
      animate={{ x: ['-100%', '100%'] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
    />
  </div>
)

export const NetworkRowSkeleton = () => (
  <tr className="border-b border-terminal-border">
    {[...Array(6)].map((_, i) => (
      <td key={i} className="px-4 py-3"><Skeleton className="h-3 w-full" /></td>
    ))}
  </tr>
)

export const StatCardSkeleton = () => (
  <div className="border border-terminal-border bg-terminal-surface rounded-sm p-4 space-y-2">
    <Skeleton className="h-2 w-16" />
    <Skeleton className="h-6 w-24" />
    <Skeleton className="h-2 w-32" />
  </div>
)

export const ChartSkeleton = () => (
  <div className="border border-terminal-border bg-terminal-surface rounded-sm p-4 space-y-3">
    <Skeleton className="h-3 w-32" />
    <Skeleton className="h-[200px] w-full" />
  </div>
)
