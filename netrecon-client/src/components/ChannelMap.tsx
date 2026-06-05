import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer } from 'recharts'
import type { IAccessPoint } from '../interfaces/types'

const TICK = { fontFamily: 'JetBrains Mono', fontSize: 10, fill: '#8888aa' }
const TOOLTIP = { contentStyle: { backgroundColor: '#141428', border: '1px solid #1e1e3a', fontFamily: 'JetBrains Mono', fontSize: 11, color: '#e8e8ff' } }

export const ChannelMap = ({ networks }: { networks: IAccessPoint[] }) => {
  const counts: Record<number, number> = {}
  networks.forEach(n => { counts[n.channel] = (counts[n.channel] || 0) + 1 })
  const data = Array.from({ length: 13 }, (_, i) => ({ ch: i + 1, count: counts[i + 1] || 0 }))

  return (
    <div className="border border-terminal-border bg-terminal-surface rounded-sm p-4">
      <div className="font-mono text-xs uppercase tracking-widest text-text-muted mb-3">// CHANNEL_UTILIZATION</div>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e1e3a" />
          <XAxis dataKey="ch" tick={TICK} axisLine={{ stroke: '#444466' }} tickLine={false} />
          <YAxis tick={TICK} axisLine={{ stroke: '#444466' }} tickLine={false} allowDecimals={false} />
          <Tooltip {...TOOLTIP} />
          <Bar dataKey="count" radius={0}>
            {data.map((entry, i) => <Cell key={i} fill={entry.count > 3 ? '#ffaa00' : '#00d4ff'} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
