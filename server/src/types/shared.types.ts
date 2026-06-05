export interface IAccessPoint {
  bssid: string; ssid: string; channel: number;
  encryption: 'OPEN' | 'WEP' | 'WPA' | 'WPA2' | 'WPA3';
  cipher: string; authentication: string; signalStrength: number;
  beaconCount: number; dataPackets: number; clients: string[];
  firstSeen: string; lastSeen: string; isHidden: boolean; vendor?: string;
}

export interface IClient {
  mac: string; associatedBSSID: string; signalStrength: number;
  packetCount: number; firstSeen: string; lastSeen: string; vendor?: string;
}

export interface ISecurityEvent {
  eventId: string;
  type: 'DEAUTH_ATTACK' | 'EVIL_TWIN' | 'HANDSHAKE_CAPTURED' | 'OPEN_NETWORK' | 'WEP_DETECTED' | 'PMKID_CAPTURED' | 'NEW_CLIENT' | 'CLIENT_DISCONNECTED';
  severity: 'INFO' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  targetBSSID: string; targetSSID?: string; clientMAC?: string;
  description: string; timestamp: string; rawData?: string;
}

export interface IHandshake {
  handshakeId: string; bssid: string; ssid: string; clientMAC: string;
  capturedAt: string; filePath: string; pmkid?: string;
  crackStatus: 'UNCHECKED' | 'CRACKING' | 'CRACKED' | 'FAILED'; crackedPassword?: string;
}

export interface IScanSession {
  sessionId: string; interface: string; startedAt: string; endedAt?: string;
  status: 'IDLE' | 'SCANNING' | 'STOPPED' | 'ERROR';
  networksFound: number; clientsFound: number; handshakesCaptured: number;
  eventsDetected: number; channel?: number;
}

export interface ILogEntry {
  id: string; timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS' | 'DATA'; message: string;
}
