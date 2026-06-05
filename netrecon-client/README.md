# NetRecon — WiFi Vulnerability Assessment Dashboard

> **FOR AUTHORIZED AUDITING ONLY** — Case Study: Federal University Dutsin-Ma

A production-ready web application for WiFi vulnerability assessment and penetration testing visualization.

---

## Stack

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion + Recharts
- **Backend**: Node.js + Express + Socket.io + csv-parser + chokidar

---

## Quick Start

### Frontend
```bash
cd netrecon-client
npm install
npm run dev
# → http://localhost:5173
# Login: admin / netrecon
```

### Backend
```bash
cd server
npm install
npm run dev
# → http://localhost:3001
```

---

## Kali Linux Setup (Real Scanning)

### Requirements
- Alfa AWUS036ACH or compatible USB WiFi adapter (monitor mode capable)
- Kali Linux or any Linux distro with aircrack-ng suite

### Install aircrack-ng
```bash
sudo apt update && sudo apt install aircrack-ng -y
```

### Enable Monitor Mode
```bash
sudo airmon-ng check kill
sudo airmon-ng start wlan0
# Interface becomes wlan0mon
```

### Run airodump-ng (backend does this automatically via ScannerService)
```bash
sudo airodump-ng --output-format csv -w server/data/scan_results --write-interval 1 wlan0mon
```

### Alfa Adapter Setup
```bash
# Plug in Alfa adapter, verify detection:
lsusb | grep Realtek
iwconfig
# Should show wlan1 or similar
```

---

## Pages

| Route | Description |
|-------|-------------|
| `/dashboard` | Stats, charts, live events, terminal log |
| `/scanner` | Live network table, clients, handshakes |
| `/networks` | Full AP database with filtering |
| `/clients` | Connected device tracking |
| `/events` | Security alerts with severity filtering |
| `/handshakes` | Captured WPA handshake management |
| `/reports` | PDF/JSON report builder |
| `/settings` | Interface config, tool status |

---

## Design System

- **Font**: JetBrains Mono (monospace-first UI)
- **Theme**: Dark terminal aesthetic (default), light report mode
- **Colors**: Cyan `#00d4ff` · Green `#00ff88` · Amber `#ffaa00` · Red `#ff3333`
- **Zero gradients** — flat solid fills throughout

---

## Disclaimer

This tool is intended for **educational and authorized security assessment purposes only**.
Unauthorized use against networks you do not own or have explicit written permission to test
is **illegal** under the Computer Fraud and Abuse Act (CFAA) and equivalent laws worldwide.
