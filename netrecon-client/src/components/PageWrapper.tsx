import { motion } from 'framer-motion'
import { pageVariants } from '../utils/animations'

export const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    variants={pageVariants}
    initial="initial"
    animate="animate"
    exit="exit"
    transition={{ duration: 0.18, ease: 'easeInOut' }}
    className="h-full"
  >
    {children}
  </motion.div>
)
