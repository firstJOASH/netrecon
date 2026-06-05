import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import type { IAccessPoint } from '../interfaces/types'

const COLORS: Record<string, string> = { OPEN: '#ff3333', WEP: '#ffaa00', WPA: '#ffaa00', WPA2: '#00d4ff', WPA3: '#9b59ff' }
const TOOLTIP = { contentStyle: { backgroundColor: '#141428', border: '1px solid #1e1e3a', fontFamily: 'JetBrains Mono', fontSize: 11, color: '#e8e8ff' } }

export const TimelineChart = ({ networks }: { networks: IAccessPoint[] }) => {
  const counts: Record<string, number> = {}
  networks.forEach(n => { counts[n.encryption] = (counts[n.encryption] || 0) + 1 })
  const data = Object.entries(counts).map(([name, value]) => ({ name, value }))

  return (
    <div className="border border-terminal-border bg-terminal-surface rounded-sm p-4">
      <div className="font-mono text-xs uppercase tracking-widest text-text-muted mb-3">// ENCRYPTION_BREAKDOWN</div>
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={65} strokeWidth={0}>
            {data.map((entry, i) => <Cell key={i} fill={COLORS[entry.name] || '#8888aa'} />)}
          </Pie>
          <Tooltip {...TOOLTIP} />
          <Legend iconType="square" iconSize={8} wrapperStyle={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#8888aa' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
