import { motion } from 'framer-motion'

export const RadarIcon = ({ isScanning }: { isScanning: boolean }) => {
  if (!isScanning) return null
  return (
    <div className="relative w-12 h-12 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full border-2 border-[#00d4ff22]" />
      <div className="absolute inset-2 rounded-full border border-[#00d4ff15]" />
      <motion.div
        className="absolute top-1/2 left-1/2 w-[50%] h-[1px] origin-left"
        style={{ background: 'linear-gradient(to right, #00d4ff44, transparent)' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
      />
      <div className="w-1 h-1 bg-cyber-cyan rounded-full" />
    </div>
  )
}
