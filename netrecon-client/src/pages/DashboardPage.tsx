import { motion } from 'framer-motion'
import { Wifi, AlertTriangle, Users, ShieldOff, Key, Activity } from 'lucide-react'
import { PageWrapper } from '../components/PageWrapper'
import { StatCard } from '../components/StatCard'
import { EventCard } from '../components/EventCard'
import { TerminalLog } from '../components/TerminalLog'
import { SignalGraph } from '../components/SignalGraph'
import { ChannelMap } from '../components/ChannelMap'
import { TimelineChart } from '../components/TimelineChart'
import { RadarIcon } from '../components/RadarIcon'
import { containerVariants, itemVariants } from '../utils/animations'
import { useScan } from '../context/ScanContext'
import { mockEvents, mockLogs, mockDashboardStats } from '../utils/mockData'
import { NavLink } from 'react-router-dom'

export const DashboardPage = () => {
  const { networks, scanSession } = useScan()
  const s = mockDashboardStats
  const isScanning = scanSession?.status === 'SCANNING'

  return (
    <PageWrapper>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="font-mono text-xl font-bold tracking-widest uppercase text-cyber-cyan">NETRECON</div>
            <div className="font-mono text-xs text-text-secondary tracking-wider uppercase">WIFI VULNERABILITY ASSESSMENT</div>
          </div>
          <RadarIcon isScanning={isScanning} />
        </div>

        {/* Stat Cards */}
        <motion.div variants={containerVariants} initial="hidden" animate="show"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <motion.div variants={itemVariants}><StatCard label="NETWORKS"    value={s.totalNetworks}       icon={Wifi}      color="#00d4ff" /></motion.div>
          <motion.div variants={itemVariants}><StatCard label="OPEN/UNSAFE" value={s.openNetworks}        icon={AlertTriangle} color="#ff3333" danger /></motion.div>
          <motion.div variants={itemVariants}><StatCard label="CLIENTS"     value={s.totalClients}        icon={Users}     color="#00d4ff" /></motion.div>
          <motion.div variants={itemVariants}><StatCard label="THREATS"     value={s.activeThreats}       icon={ShieldOff} color="#ff3333" danger /></motion.div>
          <motion.div variants={itemVariants}><StatCard label="HANDSHAKES"  value={s.handshakesCaptured}  icon={Key}       color="#00ff88" /></motion.div>
          <motion.div variants={itemVariants}><StatCard label="PACKETS"     value={s.packetsProcessed}    icon={Activity}  color="#00d4ff" /></motion.div>
        </motion.div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
          <div className="lg:col-span-2"><SignalGraph networks={networks} /></div>
          <div className="lg:col-span-2"><ChannelMap networks={networks} /></div>
          <div className="lg:col-span-1"><TimelineChart networks={networks} /></div>
        </div>

        {/* Events + Log */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <div>
            <div className="font-mono text-xs text-cyber-cyan uppercase tracking-widest mb-2">// SECURITY_EVENTS [ LIVE ]</div>
            <div className="space-y-2">
              {mockEvents.slice(0, 5).map(e => <EventCard key={e.eventId} event={e} />)}
            </div>
            <NavLink to="/events">
              <button className="mt-3 w-full px-4 py-2 text-xs font-mono uppercase tracking-widest border border-terminal-border text-text-secondary hover:border-cyber-cyan hover:text-cyber-cyan rounded transition-colors">
                VIEW ALL EVENTS
              </button>
            </NavLink>
          </div>
          <div>
            <div className="font-mono text-xs text-cyber-cyan uppercase tracking-widest mb-2">// SYSTEM_LOG</div>
            <TerminalLog entries={mockLogs} maxLines={20} />
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
