import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
import cors from 'cors'
import * as path from 'path'
import { ScannerService } from './services/ScannerService'
import { AirodumpParser } from './services/AirodumpParser'
import { EventDetector } from './services/EventDetector'

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, { cors: { origin: '*' } })

app.use(cors())
app.use(express.json())

const DATA_DIR = path.join(__dirname, '../data')
const scanner = new ScannerService(io, DATA_DIR)
const parser  = new AirodumpParser(io, path.join(DATA_DIR, 'scan_results-01.csv'))
const detector = new EventDetector(io)

parser.start()

// Periodically analyze for threats
setInterval(() => {
  const networks = parser.getNetworks()
  if (networks.length > 0) detector.analyze(networks)
}, 3000)

// REST Routes
app.post('/api/scan/start', (req, res) => {
  const { interface: iface, channel } = req.body
  scanner.startScan(iface || 'wlan0mon', channel)
  res.json({ status: 'started' })
})

app.post('/api/scan/stop', (_req, res) => {
  scanner.stopScan()
  res.json({ status: 'stopped' })
})

app.get('/api/scan/status', (_req, res) => {
  res.json(scanner.getSession() || { status: 'IDLE' })
})

app.get('/api/networks', (_req, res) => {
  res.json(parser.getNetworks())
})

app.get('/api/networks/:bssid', (req, res) => {
  const ap = parser.getNetworks().find(n => n.bssid === req.params.bssid)
  ap ? res.json(ap) : res.status(404).json({ error: 'Not found' })
})

app.get('/api/clients', (_req, res) => {
  res.json(parser.getClients())
})

app.get('/api/events', (_req, res) => {
  res.json(detector.getEvents())
})

app.delete('/api/events', (_req, res) => {
  detector.clearEvents()
  res.json({ status: 'cleared' })
})

app.get('/api/handshakes', (_req, res) => {
  res.json([])
})

app.get('/api/system/status', (_req, res) => {
  res.json({ node: process.version, airodump: 'check manually', websocket: 'connected' })
})

app.get('/api/health', (_req, res) => res.json({ ok: true }))

// WebSocket
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id)
  socket.on('start_scan', ({ interface: iface, channel }) => scanner.startScan(iface, channel))
  socket.on('stop_scan', () => scanner.stopScan())
  socket.on('disconnect', () => console.log('Client disconnected:', socket.id))
})

const PORT = process.env.PORT || 3001
httpServer.listen(PORT, () => console.log(`NetRecon server running on port ${PORT}`))
