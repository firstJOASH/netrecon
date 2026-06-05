import { Server } from 'socket.io'
import { IAccessPoint, ISecurityEvent } from '../types/shared.types'
import { v4 as uuidv4 } from 'uuid'

export class EventDetector {
  private io: Server
  private events: ISecurityEvent[] = []

  constructor(io: Server) { this.io = io }

  analyze(networks: IAccessPoint[]) {
    this.detectOpenNetworks(networks)
    this.detectWEP(networks)
    this.detectEvilTwin(networks)
  }

  private emit(event: ISecurityEvent) {
    this.events.unshift(event)
    if (this.events.length > 500) this.events.pop()
    this.io.emit('security_event', event)
  }

  private detectOpenNetworks(networks: IAccessPoint[]) {
    networks.filter(n => n.encryption === 'OPEN').forEach(n => {
      if (this.events.find(e => e.type === 'OPEN_NETWORK' && e.targetBSSID === n.bssid)) return
      this.emit({ eventId: uuidv4(), type: 'OPEN_NETWORK', severity: 'HIGH', targetBSSID: n.bssid, targetSSID: n.ssid, description: `Open network detected: ${n.ssid || n.bssid}. No encryption.`, timestamp: new Date().toISOString() })
    })
  }

  private detectWEP(networks: IAccessPoint[]) {
    networks.filter(n => n.encryption === 'WEP').forEach(n => {
      if (this.events.find(e => e.type === 'WEP_DETECTED' && e.targetBSSID === n.bssid)) return
      this.emit({ eventId: uuidv4(), type: 'WEP_DETECTED', severity: 'HIGH', targetBSSID: n.bssid, targetSSID: n.ssid, description: `WEP encryption detected on ${n.ssid || n.bssid}. Crackable in minutes.`, timestamp: new Date().toISOString() })
    })
  }

  private detectEvilTwin(networks: IAccessPoint[]) {
    const ssidMap = new Map<string, IAccessPoint[]>()
    networks.forEach(n => { if (n.ssid) { const arr = ssidMap.get(n.ssid) || []; arr.push(n); ssidMap.set(n.ssid, arr) } })
    ssidMap.forEach((aps, ssid) => {
      if (aps.length > 1) {
        aps.forEach(ap => {
          if (this.events.find(e => e.type === 'EVIL_TWIN' && e.targetBSSID === ap.bssid)) return
          this.emit({ eventId: uuidv4(), type: 'EVIL_TWIN', severity: 'CRITICAL', targetBSSID: ap.bssid, targetSSID: ssid, description: `Possible Evil Twin: multiple APs broadcasting SSID "${ssid}"`, timestamp: new Date().toISOString() })
        })
      }
    })
  }

  detectHandshake(logLine: string): boolean {
    return logLine.includes('WPA handshake:')
  }

  getEvents() { return this.events }
  clearEvents() { this.events = [] }
}
