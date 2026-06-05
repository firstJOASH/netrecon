import { useState } from 'react'
import { motion } from 'framer-motion'
import { Wifi } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export const LoginPage = () => {
  const [id, setId] = useState('')
  const [pass, setPass] = useState('')
  const [error, setError] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (id === 'admin' && pass === 'netrecon') {
      localStorage.setItem('netrecon-auth', 'true')
      navigate('/dashboard')
    } else {
      setError(true)
      setTimeout(() => setError(false), 2000)
    }
  }

  return (
    <div className="scanline min-h-screen bg-terminal-bg flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-sm"
      >
        {/* Branding */}
        <div className="text-center mb-8 space-y-2">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Wifi size={24} className="text-cyber-cyan" />
            <span className="font-mono text-2xl font-bold tracking-[0.3em] uppercase text-cyber-cyan">NETRECON</span>
          </div>
          <div className="font-mono text-xs tracking-[0.2em] text-text-secondary uppercase">
            VULNERABILITY ASSESSMENT SYSTEM
          </div>
          <div className="border-t border-terminal-border mt-3" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="font-mono text-xs text-cyber-cyan uppercase tracking-wider block mb-1">
              OPERATOR_ID &gt;
            </label>
            <input
              value={id} onChange={e => setId(e.target.value)}
              className="w-full bg-[#050508] border border-terminal-border text-text-primary font-mono text-sm px-3 py-2 rounded-sm focus:border-cyber-cyan focus:outline-none transition-colors"
              placeholder="enter operator id"
              autoComplete="username"
            />
          </div>
          <div>
            <label className="font-mono text-xs text-cyber-cyan uppercase tracking-wider block mb-1">
              PASSPHRASE &gt;
            </label>
            <input
              type="password" value={pass} onChange={e => setPass(e.target.value)}
              className="w-full bg-[#050508] border border-terminal-border text-text-primary font-mono text-sm px-3 py-2 rounded-sm focus:border-cyber-cyan focus:outline-none transition-colors"
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="border border-cyber-red bg-[#ff333311] rounded-sm px-3 py-2 font-mono text-xs text-cyber-red uppercase tracking-wider"
            >
              ⚠ ACCESS DENIED — INVALID CREDENTIALS
            </motion.div>
          )}

          <button type="submit"
            className="w-full px-4 py-2.5 font-mono text-xs uppercase tracking-widest border border-cyber-cyan text-cyber-cyan bg-[#00d4ff11] hover:bg-[#00d4ff22] rounded transition-colors">
            AUTHENTICATE
          </button>
        </form>

        <div className="text-center mt-6 font-mono text-xs text-text-muted uppercase tracking-wider">
          AUTHORIZED PERSONNEL ONLY
        </div>
        <div className="text-center mt-1 font-mono text-xs text-text-muted">
          demo: admin / netrecon
        </div>
      </motion.div>
    </div>
  )
}
