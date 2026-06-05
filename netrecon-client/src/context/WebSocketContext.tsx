import { createContext, useContext } from 'react'
import { useWebSocket } from '../hooks/useWebSocket'
import type { IAccessPoint, ISecurityEvent, ILogEntry, IScanSession } from '../interfaces/types'

interface WSContextType {
  networks: IAccessPoint[]
  events: ISecurityEvent[]
  logs: ILogEntry[]
  scanSession: IScanSession | null
  isConnected: boolean
  startScan: (iface: string, channel?: number) => void
  stopScan: () => void
}

const WSContext = createContext<WSContextType>({
  networks: [], events: [], logs: [], scanSession: null,
  isConnected: false, startScan: () => {}, stopScan: () => {},
})

export const WebSocketProvider = ({ children }: { children: React.ReactNode }) => {
  const ws = useWebSocket()
  return <WSContext.Provider value={ws}>{children}</WSContext.Provider>
}

export const useWS = () => useContext(WSContext)
