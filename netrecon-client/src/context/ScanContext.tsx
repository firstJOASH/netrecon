import { createContext, useContext, useState } from 'react'
import type { IAccessPoint, IClient, IScanSession } from '../interfaces/types'
import { mockNetworks, mockClients } from '../utils/mockData'

interface ScanContextType {
  networks: IAccessPoint[]
  clients: IClient[]
  scanSession: IScanSession | null
  setNetworks: (n: IAccessPoint[]) => void
  setClients: (c: IClient[]) => void
  setScanSession: (s: IScanSession | null) => void
}

const ScanContext = createContext<ScanContextType>({
  networks: [], clients: [], scanSession: null,
  setNetworks: () => {}, setClients: () => {}, setScanSession: () => {},
})

export const ScanProvider = ({ children }: { children: React.ReactNode }) => {
  const [networks, setNetworks] = useState<IAccessPoint[]>(mockNetworks)
  const [clients, setClients] = useState<IClient[]>(mockClients)
  const [scanSession, setScanSession] = useState<IScanSession | null>({
    sessionId: 'SESS-001', interface: 'wlan0mon',
    startedAt: new Date(Date.now() - 847000).toISOString(),
    status: 'SCANNING', networksFound: 5, clientsFound: 3,
    handshakesCaptured: 1, eventsDetected: 5,
  })

  return (
    <ScanContext.Provider value={{ networks, clients, scanSession, setNetworks, setClients, setScanSession }}>
      {children}
    </ScanContext.Provider>
  )
}

export const useScan = () => useContext(ScanContext)
