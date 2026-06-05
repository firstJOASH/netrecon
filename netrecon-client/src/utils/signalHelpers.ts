export const dbmToPercent = (dbm: number): number =>
  Math.min(100, Math.max(0, ((dbm + 100) / 70) * 100))

export const signalColor = (dbm: number): string => {
  if (dbm > -50) return '#00ff88'
  if (dbm > -65) return '#00d4ff'
  if (dbm > -75) return '#ffaa00'
  return '#ff3333'
}

export const signalLabel = (dbm: number): string => {
  if (dbm > -50) return 'EXCELLENT'
  if (dbm > -65) return 'GOOD'
  if (dbm > -75) return 'FAIR'
  return 'WEAK'
}
