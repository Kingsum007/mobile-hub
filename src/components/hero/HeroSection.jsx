import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const MotionDiv = motion.div

export default function HeroSection() {
  return (
    <section className="hero-wrap">
      <div className="hero-glow" aria-hidden="true" />
      <MotionDiv
        className="container hero-content"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <p className="kicker">Curated mobile intelligence</p>
        <h1>Compare iPhone and Samsung phones with clarity, not clutter.</h1>
        <p className="hero-copy">
          Filter by budget, refresh rate, and performance score. Save favorites,
          review details, and build side-by-side comparisons in a clean flow.
        </p>
        <div className="hero-actions">
          <Link to="/catalog" className="btn btn-primary">
            Explore catalog
          </Link>
          <Link to="/compare" className="btn btn-ghost">
            Open compare board
          </Link>
        </div>
      </MotionDiv>
    </section>
  )
}
