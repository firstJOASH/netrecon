import type { IAccessPoint, ISecurityEvent, IDashboardStats, ILogEntry, IHandshake, IClient } from '../interfaces/types'

export const mockNetworks: IAccessPoint[] = [
  {
    bssid: 'AA:BB:CC:11:22:33', ssid: 'FUDMA_ADMIN', channel: 6,
    encryption: 'WPA2', cipher: 'CCMP', authentication: 'PSK',
    signalStrength: -52, beaconCount: 1247, dataPackets: 4821,
    clients: ['11:22:33:44:55:66', 'AA:BB:CC:DD:EE:FF'],
    firstSeen: new Date(Date.now() - 300000).toISOString(),
    lastSeen: new Date().toISOString(), isHidden: false, vendor: 'TP-Link',
  },
  {
    bssid: 'DD:EE:FF:44:55:66', ssid: '', channel: 1,
    encryption: 'WPA2', cipher: 'CCMP', authentication: 'PSK',
    signalStrength: -71, beaconCount: 892, dataPackets: 234, clients: [],
    firstSeen: new Date(Date.now() - 180000).toISOString(),
    lastSeen: new Date().toISOString(), isHidden: true, vendor: 'Cisco',
  },
  {
    bssid: '11:22:33:AA:BB:CC', ssid: 'FREE_WIFI_HERE', channel: 11,
    encryption: 'OPEN', cipher: 'NONE', authentication: 'NONE',
    signalStrength: -61, beaconCount: 2103, dataPackets: 8940,
    clients: ['CC:BB:AA:33:22:11'],
    firstSeen: new Date(Date.now() - 600000).toISOString(),
    lastSeen: new Date().toISOString(), isHidden: false, vendor: 'Unknown',
  },
  {
    bssid: '55:66:77:88:99:00', ssid: 'NETGEAR_Legacy', channel: 3,
    encryption: 'WEP', cipher: 'WEP', authentication: 'SKA',
    signalStrength: -78, beaconCount: 421, dataPackets: 1203, clients: [],
    firstSeen: new Date(Date.now() - 900000).toISOString(),
    lastSeen: new Date().toISOString(), isHidden: false, vendor: 'NETGEAR',
  },
  {
    bssid: 'FF:EE:DD:CC:BB:AA', ssid: 'FUDMA_ADMIN', channel: 9,
    encryption: 'OPEN', cipher: 'NONE', authentication: 'NONE',
    signalStrength: -48, beaconCount: 3891, dataPackets: 12034,
    clients: ['11:22:33:44:55:66'],
    firstSeen: new Date(Date.now() - 120000).toISOString(),
    lastSeen: new Date().toISOString(), isHidden: false, vendor: 'Unknown',
  },
]

export const mockClients: IClient[] = [
  { mac: '11:22:33:44:55:66', associatedBSSID: 'AA:BB:CC:11:22:33', signalStrength: -55, packetCount: 1203, firstSeen: new Date(Date.now() - 200000).toISOString(), lastSeen: new Date().toISOString(), vendor: 'Apple' },
  { mac: 'AA:BB:CC:DD:EE:FF', associatedBSSID: 'AA:BB:CC:11:22:33', signalStrength: -63, packetCount: 847, firstSeen: new Date(Date.now() - 150000).toISOString(), lastSeen: new Date().toISOString(), vendor: 'Samsung' },
  { mac: 'CC:BB:AA:33:22:11', associatedBSSID: '11:22:33:AA:BB:CC', signalStrength: -70, packetCount: 2341, firstSeen: new Date(Date.now() - 400000).toISOString(), lastSeen: new Date().toISOString(), vendor: 'Unknown' },
]

export const mockEvents: ISecurityEvent[] = [
  { eventId: 'EVT-001', type: 'EVIL_TWIN', severity: 'CRITICAL', targetBSSID: 'FF:EE:DD:CC:BB:AA', targetSSID: 'FUDMA_ADMIN', description: 'Rogue AP detected broadcasting same SSID as legitimate network. Possible Evil Twin attack.', timestamp: new Date(Date.now() - 60000).toISOString() },
  { eventId: 'EVT-002', type: 'OPEN_NETWORK', severity: 'HIGH', targetBSSID: '11:22:33:AA:BB:CC', targetSSID: 'FREE_WIFI_HERE', description: 'Open network detected with no encryption. All traffic transmitted in plaintext.', timestamp: new Date(Date.now() - 120000).toISOString() },
  { eventId: 'EVT-003', type: 'WEP_DETECTED', severity: 'HIGH', targetBSSID: '55:66:77:88:99:00', targetSSID: 'NETGEAR_Legacy', description: 'WEP encryption detected. This protocol is cryptographically broken and crackable in minutes.', timestamp: new Date(Date.now() - 300000).toISOString() },
  { eventId: 'EVT-004', type: 'DEAUTH_ATTACK', severity: 'CRITICAL', targetBSSID: 'AA:BB:CC:11:22:33', targetSSID: 'FUDMA_ADMIN', clientMAC: '11:22:33:44:55:66', description: 'Deauthentication frames detected targeting client on FUDMA_ADMIN. Possible forced handshake capture attempt.', timestamp: new Date(Date.now() - 30000).toISOString() },
  { eventId: 'EVT-005', type: 'HANDSHAKE_CAPTURED', severity: 'INFO', targetBSSID: 'AA:BB:CC:11:22:33', targetSSID: 'FUDMA_ADMIN', clientMAC: '11:22:33:44:55:66', description: 'WPA2 4-Way Handshake captured successfully. Saved to handshakes/FUDMA_ADMIN.cap', timestamp: new Date(Date.now() - 25000).toISOString() },
]

export const mockHandshakes: IHandshake[] = [
  { handshakeId: 'HS-001', bssid: 'AA:BB:CC:11:22:33', ssid: 'FUDMA_ADMIN', clientMAC: '11:22:33:44:55:66', capturedAt: new Date(Date.now() - 25000).toISOString(), filePath: 'handshakes/FUDMA_ADMIN.cap', crackStatus: 'UNCHECKED' },
]

export const mockDashboardStats: IDashboardStats = {
  totalNetworks: 5, openNetworks: 2, wepNetworks: 1, wpa2Networks: 2, wpa3Networks: 0,
  totalClients: 4, handshakesCaptured: 1, activeThreats: 3,
  scanDurationSeconds: 847, packetsProcessed: 47291,
}

export const mockLogs: ILogEntry[] = [
  { id: '1', timestamp: new Date().toISOString(), level: 'SUCCESS', message: 'Monitor mode enabled on wlan0mon' },
  { id: '2', timestamp: new Date().toISOString(), level: 'INFO', message: 'Scanning channels 1-13...' },
  { id: '3', timestamp: new Date().toISOString(), level: 'DATA', message: 'AP detected: FUDMA_ADMIN [AA:BB:CC:11:22:33] CH:6 WPA2 -52dBm' },
  { id: '4', timestamp: new Date().toISOString(), level: 'WARN', message: 'Open network detected: FREE_WIFI_HERE [11:22:33:AA:BB:CC]' },
  { id: '5', timestamp: new Date().toISOString(), level: 'ERROR', message: 'CRITICAL: Evil Twin detected — FUDMA_ADMIN on rogue BSSID' },
]
