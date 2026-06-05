import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Wifi, LayoutDashboard, Radio, Network, Users, ShieldAlert, Key, FileText, Settings, ChevronLeft, ChevronRight } from 'lucide-react'

const NAV = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'DASHBOARD' },
  { to: '/scanner',   icon: Radio,           label: 'SCANNER' },
  { to: '/networks',  icon: Network,          label: 'NETWORKS' },
  { to: '/clients',   icon: Users,            label: 'CLIENTS' },
  { to: '/events',    icon: ShieldAlert,      label: 'EVENTS' },
  { to: '/handshakes',icon: Key,              label: 'HANDSHAKES' },
  { to: '/reports',   icon: FileText,         label: 'REPORTS' },
  { to: '/settings',  icon: Settings,         label: 'SETTINGS' },
]

export const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className="flex flex-col bg-terminal-bg border-r border-terminal-border transition-all duration-200 shrink-0"
      style={{ width: collapsed ? 52 : 220 }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 px-3 py-4 border-b border-terminal-border h-14">
        <Wifi size={18} className="text-cyber-cyan shrink-0" />
        {!collapsed && (
          <span className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-cyber-cyan truncate">
            NETRECON
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-2 overflow-y-auto">
        {NAV.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 transition-colors duration-100 font-mono text-xs uppercase tracking-widest
              ${isActive
                ? 'bg-[#00d4ff11] border-l-2 border-cyber-cyan text-cyber-cyan'
                : 'text-text-secondary hover:text-text-primary hover:bg-terminal-surface border-l-2 border-transparent'
              }`
            }
          >
            <Icon size={15} className="shrink-0" />
            {!collapsed && <span className="truncate">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(p => !p)}
        className="flex items-center justify-center py-3 border-t border-terminal-border text-text-muted hover:text-cyber-cyan transition-colors"
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
    </aside>
  )
}
