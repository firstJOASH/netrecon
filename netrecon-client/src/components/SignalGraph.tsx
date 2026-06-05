import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer } from 'recharts'
import type { IAccessPoint } from '../interfaces/types'
import { signalColor } from '../utils/signalHelpers'

const TICK = { fontFamily: 'JetBrains Mono', fontSize: 10, fill: '#8888aa' }
const TOOLTIP = { contentStyle: { backgroundColor: '#141428', border: '1px solid #1e1e3a', fontFamily: 'JetBrains Mono', fontSize: 11, color: '#e8e8ff' } }

export const SignalGraph = ({ networks }: { networks: IAccessPoint[] }) => {
  const data = networks.map(n => ({ name: n.ssid || n.bssid.slice(0, 8), dbm: Math.abs(n.signalStrength), raw: n.signalStrength }))

  return (
    <div className="border border-terminal-border bg-terminal-surface rounded-sm p-4">
      <div className="font-mono text-xs uppercase tracking-widest text-text-muted mb-3">// SIGNAL_STRENGTH_MAP</div>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e1e3a" />
          <XAxis dataKey="name" tick={TICK} axisLine={{ stroke: '#444466' }} tickLine={false} />
          <YAxis tick={TICK} axisLine={{ stroke: '#444466' }} tickLine={false} />
          <Tooltip {...TOOLTIP} formatter={(_v: unknown, _n: unknown, p: { payload?: { raw?: number } }) => [`${p.payload?.raw ?? ''} dBm`, 'Signal']} />
          <Bar dataKey="dbm" radius={0}>
            {data.map((entry, i) => <Cell key={i} fill={signalColor(entry.raw)} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
