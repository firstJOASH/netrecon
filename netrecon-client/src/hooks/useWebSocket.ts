import { useEffect, useRef, useState } from 'react'
import { io, Socket } from 'socket.io-client'
import type { IAccessPoint, ISecurityEvent, ILogEntry, IScanSession } from '../interfaces/types'
import { mockNetworks, mockEvents, mockLogs } from '../utils/mockData'

export const useWebSocket = () => {
  const socketRef = useRef<Socket | null>(null)
  const [networks, setNetworks] = useState<IAccessPoint[]>(mockNetworks)
  const [events, setEvents] = useState<ISecurityEvent[]>(mockEvents)
  const [logs, setLogs] = useState<ILogEntry[]>(mockLogs)
  const [scanSession, setScanSession] = useState<IScanSession | null>(null)
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    const wsUrl = import.meta.env.VITE_WS_URL || 'http://localhost:3001'
    socketRef.current = io(wsUrl, {
      autoConnect: false,
      reconnection: false,
    })

    // Only attempt connection if backend URL is explicitly set
    if (import.meta.env.VITE_WS_URL) {
      socketRef.current.connect()
    }

    socketRef.current.on('connect', () => setIsConnected(true))
    socketRef.current.on('disconnect', () => setIsConnected(false))
    socketRef.current.on('network_update', (data: IAccessPoint[]) => setNetworks(data))
    socketRef.current.on('security_event', (e: ISecurityEvent) =>
      setEvents(prev => [e, ...prev].slice(0, 500)))
    socketRef.current.on('log_entry', (log: ILogEntry) =>
      setLogs(prev => [...prev, log].slice(-100)))
    socketRef.current.on('scan_status', (s: IScanSession) => setScanSession(s))

    return () => { socketRef.current?.disconnect() }
  }, [])

  const startScan = (iface: string, channel?: number) =>
    socketRef.current?.emit('start_scan', { interface: iface, channel })

  const stopScan = () => socketRef.current?.emit('stop_scan')

  return { networks, events, logs, scanSession, isConnected, startScan, stopScan }
}
