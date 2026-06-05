import { spawn, ChildProcess } from 'child_process'
import { Server } from 'socket.io'
import { IScanSession, ILogEntry } from '../types/shared.types'
import { v4 as uuidv4 } from 'uuid'
import * as path from 'path'

export class ScannerService {
  private io: Server
  private process: ChildProcess | null = null
  private session: IScanSession | null = null
  private dataDir: string

  constructor(io: Server, dataDir: string) {
    this.io = io
    this.dataDir = dataDir
  }

  startScan(iface: string, channel?: number) {
    if (this.process) this.stopScan()

    this.session = {
      sessionId: uuidv4(), interface: iface,
      startedAt: new Date().toISOString(), status: 'SCANNING',
      networksFound: 0, clientsFound: 0, handshakesCaptured: 0, eventsDetected: 0,
      channel,
    }
    this.io.emit('scan_status', this.session)

    const args = ['--output-format', 'csv', '-w', path.join(this.dataDir, 'scan_results'), '--write-interval', '1', iface]
    if (channel) args.push('--channel', channel.toString())

    this.process = spawn('airodump-ng', args)

    this.process.stderr?.on('data', (data: Buffer) => {
      const line = data.toString().trim()
      if (!line) return
      const log: ILogEntry = { id: uuidv4(), timestamp: new Date().toISOString(), level: 'DATA', message: line }
      this.io.emit('log_entry', log)
    })

    this.process.on('error', (err) => {
      const log: ILogEntry = { id: uuidv4(), timestamp: new Date().toISOString(), level: 'ERROR', message: `Scanner error: ${err.message}` }
      this.io.emit('log_entry', log)
      if (this.session) { this.session.status = 'ERROR'; this.io.emit('scan_status', this.session) }
    })
  }

  stopScan() {
    this.process?.kill('SIGTERM')
    this.process = null
    if (this.session) {
      this.session.status = 'STOPPED'
      this.session.endedAt = new Date().toISOString()
      this.io.emit('scan_status', this.session)
    }
  }

  getSession() { return this.session }
}
