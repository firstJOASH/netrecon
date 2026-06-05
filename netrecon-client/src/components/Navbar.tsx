import { motion } from 'framer-motion'
import { Terminal, Wifi, LogOut } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { ScanStatusBar } from './ScanStatusBar'
import { format } from 'date-fns'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export const Navbar = () => {
  const { toggleTheme, theme } = useTheme()
  const [time, setTime] = useState(new Date())
  const navigate = useNavigate()

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('netrecon-auth')
    navigate('/login')
  }

  return (
    <header className="h-14 flex items-center justify-between px-4 border-b border-terminal-border bg-terminal-bg shrink-0">
      <div className="flex items-center gap-3">
        <Wifi size={16} className="text-cyber-cyan" />
        <span className="font-mono text-sm font-bold tracking-[0.25em] uppercase text-cyber-cyan">NETRECON</span>
        <span className="font-mono text-xs text-text-muted tracking-wider hidden sm:block">// WIFI VULNERABILITY ASSESSMENT</span>
      </div>

      <div className="flex items-center gap-4">
        <ScanStatusBar />
        <span className="font-mono text-xs text-text-muted hidden md:block">
          {format(time, 'HH:mm:ss')}
        </span>
        <motion.button
          onClick={toggleTheme}
          animate={{ rotateY: theme === 'dark' ? 0 : 180 }}
          transition={{ duration: 0.3 }}
          className="p-1.5 border border-terminal-border text-text-secondary hover:text-cyber-cyan hover:border-cyber-cyan transition-colors rounded"
          title="Toggle theme"
        >
          <Terminal size={14} />
        </motion.button>
        <button
          onClick={handleLogout}
          className="p-1.5 border border-terminal-border text-text-secondary hover:text-cyber-red hover:border-cyber-red transition-colors rounded"
          title="Logout"
        >
          <LogOut size={14} />
        </button>
      </div>
    </header>
  )
}
