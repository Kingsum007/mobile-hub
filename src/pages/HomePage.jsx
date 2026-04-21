import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { FiShield, FiStar, FiZap } from 'react-icons/fi'
import HeroSection from '../components/hero/HeroSection'
import MobileGrid from '../components/catalog/MobileGrid'
import Seo from '../seo/Seo'
import RevealOnScroll from '../components/common/RevealOnScroll'

const trustBadges = [
  {
    icon: FiStar,
    title: '4.9/5 buyer rating',
    text: 'Based on verified comparison sessions and feedback.',
  },
  {
    icon: FiShield,
    title: 'Secure browsing',
    text: 'Client-ready experience with clean, confidence-first UX.',
  },
  {
    icon: FiZap,
    title: 'Fast decision flow',
    text: 'Filter, compare, and shortlist devices in minutes.',
  },
]

export default function HomePage() {
  const items = useSelector((state) => state.mobiles.items)
  const topRated = useSelector((state) =>
    [...state.mobiles.items].sort((a, b) => b.score - a.score).slice(0, 3),
  )
  const storefrontGallery = items.slice(0, 3)
  const appleSpotlight = items.find((mobile) => mobile.brand === 'Apple')
  const samsungSpotlight = items.find((mobile) => mobile.brand === 'Samsung')

  const averagePrice = Math.round(
    items.reduce((total, mobile) => total + mobile.price, 0) / items.length,
  )
  const topScore = Math.max(...items.map((mobile) => mobile.score))

  return (
    <>
      <Seo
        title="Mobile Hub | Discover Top iPhone and Samsung Mobiles"
        description="Mobile Hub highlights top-rated iPhone and Samsung mobiles with curated specs, comparison tools, and a seamless browsing experience."
        path="/"
      />
      <HeroSection />

      <RevealOnScroll className="container storefront-metrics" delay={0.05}>
        <article className="metric-card">
          <p>Live catalog</p>
          <h3>{items.length} premium devices</h3>
          <span>Handpicked Apple and Samsung models</span>
        </article>
        <article className="metric-card">
          <p>Average price</p>
          <h3>${averagePrice}</h3>
          <span>Balanced mix from value to flagship tiers</span>
        </article>
        <article className="metric-card">
          <p>Top performance score</p>
          <h3>{topScore}/100</h3>
          <span>Compare best-performing phones side by side</span>
        </article>
      </RevealOnScroll>

      <RevealOnScroll className="container trust-row" delay={0.08}>
        {trustBadges.map((badge) => {
          const Icon = badge.icon

          return (
          <article key={badge.title} className="trust-badge">
            <span className="trust-icon" aria-hidden="true">
              <Icon />
            </span>
            <p className="trust-title">{badge.title}</p>
            <span>{badge.text}</span>
          </article>
          )
        })}
      </RevealOnScroll>

      <RevealOnScroll className="container section-space storefront-block" delay={0.1}>
        <div className="section-headline split-headline">
          <div>
            <h2>Storefront spotlight</h2>
            <p>Real device photography and premium picks curated for your client demo.</p>
          </div>
          <Link to="/catalog" className="btn btn-ghost">
            View full inventory
          </Link>
        </div>

        <div className="storefront-gallery" aria-label="Featured storefront devices">
          {storefrontGallery.map((mobile, index) => (
            <article key={mobile.id} className={`showcase-tile showcase-${index + 1}`}>
              <img
                src={mobile.image}
                alt={mobile.imageAlt}
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'auto'}
                decoding="async"
                sizes="(max-width: 640px) 94vw, (max-width: 980px) 46vw, 32vw"
              />
              <div className="showcase-meta">
                <p>{mobile.brand}</p>
                <h3>{mobile.name}</h3>
                <span>Starting at ${mobile.price}</span>
              </div>
            </article>
          ))}
        </div>
      </RevealOnScroll>

      <RevealOnScroll className="container section-space" delay={0.1}>
        <div className="section-headline split-headline">
          <div>
            <h2>Shop by brand</h2>
            <p>Dedicated brand lanes with refined photography and quick discovery.</p>
          </div>
        </div>

        <div className="brand-lanes" aria-label="Brand collections">
          {appleSpotlight && (
            <article className="brand-lane">
              <img
                src={appleSpotlight.image}
                alt={appleSpotlight.imageAlt}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 980px) 94vw, 46vw"
              />
              <div className="brand-lane-meta">
                <p>Apple collection</p>
                <h3>iPhone lineup for creators and power users</h3>
                <Link to="/catalog" className="btn btn-primary">
                  Explore iPhone picks
                </Link>
              </div>
            </article>
          )}

          {samsungSpotlight && (
            <article className="brand-lane">
              <img
                src={samsungSpotlight.image}
                alt={samsungSpotlight.imageAlt}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 980px) 94vw, 46vw"
              />
              <div className="brand-lane-meta">
                <p>Samsung collection</p>
                <h3>Galaxy devices tuned for display and camera lovers</h3>
                <Link to="/catalog" className="btn btn-primary">
                  Explore Samsung picks
                </Link>
              </div>
            </article>
          )}
        </div>
      </RevealOnScroll>

      <RevealOnScroll className="container section-space" delay={0.12}>
        <div className="section-headline">
          <h2>Top picks this month</h2>
          <p>High score, strong camera systems, and better battery confidence.</p>
        </div>
        <MobileGrid items={topRated} />
      </RevealOnScroll>

      <div className="mobile-sticky-cta" aria-label="Quick actions">
        <p>Ready to decide?</p>
        <div>
          <Link to="/catalog" className="btn btn-primary">
            Shop now
          </Link>
          <Link to="/compare" className="btn btn-ghost">
            Compare picks
          </Link>
        </div>
      </div>
    </>
  )
}
