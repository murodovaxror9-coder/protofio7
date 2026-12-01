import { motion, type HTMLMotionProps } from 'framer-motion'

interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number
  y?: number
}

/** Scroll bilan ko'rinishga kiradigan animatsiya o'rami. */
export function Reveal({ children, delay = 0, y = 24, viewport, transition, ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px', ...viewport }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98], ...transition }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
