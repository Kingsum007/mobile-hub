import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import HeroSection from '../components/hero/HeroSection'
import MobileGrid from '../components/catalog/MobileGrid'
import Seo from '../seo/Seo'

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

      <section className="container storefront-metrics" aria-label="Storefront key metrics">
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
      </section>

      <section className="container section-space storefront-block">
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
              <img src={mobile.image} alt={mobile.imageAlt} loading="lazy" decoding="async" />
              <div className="showcase-meta">
                <p>{mobile.brand}</p>
                <h3>{mobile.name}</h3>
                <span>Starting at ${mobile.price}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container section-space">
        <div className="section-headline split-headline">
          <div>
            <h2>Shop by brand</h2>
            <p>Dedicated brand lanes with refined photography and quick discovery.</p>
          </div>
        </div>

        <div className="brand-lanes" aria-label="Brand collections">
          {appleSpotlight && (
            <article className="brand-lane">
              <img src={appleSpotlight.image} alt={appleSpotlight.imageAlt} loading="lazy" decoding="async" />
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
      </section>

      <section className="container section-space">
        <div className="section-headline">
          <h2>Top picks this month</h2>
          <p>High score, strong camera systems, and better battery confidence.</p>
        </div>
        <MobileGrid items={topRated} />
      </section>
    </>
  )
}
