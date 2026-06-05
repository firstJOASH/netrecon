export const formatMAC = (mac: string): string => mac.toUpperCase()

export const truncateMAC = (mac: string): string =>
  mac.length > 11 ? `${mac.slice(0, 8)}...` : mac

export const macVendorPrefix = (mac: string): string => mac.slice(0, 8).toUpperCase()
