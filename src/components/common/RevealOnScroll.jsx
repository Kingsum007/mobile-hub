import { motion, useReducedMotion } from 'framer-motion'

const MotionDiv = motion.div

export default function RevealOnScroll({ children, className = '', delay = 0 }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <MotionDiv
      className={className}
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.55, ease: 'easeOut', delay }
      }
    >
      {children}
    </MotionDiv>
  )
}
