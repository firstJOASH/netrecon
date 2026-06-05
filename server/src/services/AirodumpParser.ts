import * as fs from 'fs'
import * as path from 'path'
import csv from 'csv-parser'
import chokidar from 'chokidar'
import { Server } from 'socket.io'
import { IAccessPoint, IClient, ILogEntry } from '../types/shared.types'
import { v4 as uuidv4 } from 'uuid'

const TTL_SECONDS = 30

function parseEncryption(privacy: string): IAccessPoint['encryption'] {
  const p = privacy.toUpperCase()
  if (p.includes('WPA3')) return 'WPA3'
  if (p.includes('WPA2')) return 'WPA2'
  if (p.includes('WPA'))  return 'WPA'
  if (p.includes('WEP'))  return 'WEP'
  return 'OPEN'
}

export class AirodumpParser {
  private io: Server
  private csvPath: string
  private networks: Map<string, IAccessPoint> = new Map()
  private clients: Map<string, IClient> = new Map()

  constructor(io: Server, csvPath: string) {
    this.io = io
    this.csvPath = csvPath
  }

  start() {
    if (!fs.existsSync(this.csvPath)) return
    chokidar.watch(this.csvPath, { persistent: true }).on('change', () => this.parse())
    this.parse()
  }

  private parse() {
    const content = fs.readFileSync(this.csvPath, 'utf-8')
    const [apSection, clientSection] = content.split(/\r?\n\r?\n/)

    this.networks.clear()
    this.clients.clear()

    // Parse APs
    const apLines = (apSection || '').split('\n').slice(1)
    for (const line of apLines) {
      try {
        const cols = line.split(',').map(s => s.trim())
        if (cols.length < 14 || !cols[0]) continue
        const lastSeen = new Date(cols[2]).toISOString()
        if ((Date.now() - new Date(lastSeen).getTime()) / 1000 > TTL_SECONDS) continue
        const ap: IAccessPoint = {
          bssid: cols[0], firstSeen: new Date(cols[1]).toISOString(), lastSeen,
          channel: parseInt(cols[3]) || 0, encryption: parseEncryption(cols[5]),
          cipher: cols[6], authentication: cols[7],
          signalStrength: parseInt(cols[8]) || -100,
          beaconCount: parseInt(cols[9]) || 0, dataPackets: parseInt(cols[10]) || 0,
          ssid: cols[13] || '', isHidden: !cols[13], clients: [],
        }
        this.networks.set(ap.bssid, ap)
      } catch { /* skip malformed */ }
    }

    // Parse Clients
    const clientLines = (clientSection || '').split('\n').slice(1)
    for (const line of clientLines) {
      try {
        const cols = line.split(',').map(s => s.trim())
        if (cols.length < 6 || !cols[0]) continue
        const client: IClient = {
          mac: cols[0], firstSeen: new Date(cols[1]).toISOString(),
          lastSeen: new Date(cols[2]).toISOString(),
          signalStrength: parseInt(cols[3]) || -100,
          packetCount: parseInt(cols[4]) || 0, associatedBSSID: cols[5],
        }
        this.clients.set(client.mac, client)
        const ap = this.networks.get(client.associatedBSSID)
        if (ap && !ap.clients.includes(client.mac)) ap.clients.push(client.mac)
      } catch { /* skip malformed */ }
    }

    this.io.emit('network_update', Array.from(this.networks.values()))
    const log: ILogEntry = {
      id: uuidv4(), timestamp: new Date().toISOString(), level: 'DATA',
      message: `Parsed ${this.networks.size} APs, ${this.clients.size} clients`,
    }
    this.io.emit('log_entry', log)
  }

  getNetworks() { return Array.from(this.networks.values()) }
  getClients()  { return Array.from(this.clients.values()) }
}
