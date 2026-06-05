import type { IAccessPoint } from '../interfaces/types'

const styles: Record<IAccessPoint['encryption'], string> = {
  OPEN:  'bg-[#ff333322] text-cyber-red border border-cyber-red',
  WEP:   'bg-[#ffaa0022] text-cyber-amber border border-cyber-amber',
  WPA:   'bg-[#ffaa0022] text-cyber-amber border border-cyber-amber',
  WPA2:  'bg-[#00d4ff22] text-cyber-cyan border border-cyber-cyan',
  WPA3:  'bg-[#9b59ff22] text-cyber-purple border border-cyber-purple',
}

export const EncryptionBadge = ({ enc }: { enc: IAccessPoint['encryption'] }) => (
  <span className={`px-2 py-0.5 text-xs font-mono font-bold rounded-sm ${styles[enc]}`}>
    {enc}
  </span>
)
