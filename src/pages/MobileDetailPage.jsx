import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Seo from '../seo/Seo'

export default function MobileDetailPage() {
  const { slug } = useParams()
  const mobile = useSelector((state) =>
    state.mobiles.items.find((entry) => entry.slug === slug),
  )

  if (!mobile) {
    return (
      <section className="container section-space">
        <p className="empty-state">This mobile was not found.</p>
      </section>
    )
  }

  return (
    <>
      <Seo
        title={`${mobile.name} Specs and Highlights | Mobile Hub`}
        description={`${mobile.name} by ${mobile.brand}: ${mobile.display}, ${mobile.camera}, ${mobile.chip}, and price around $${mobile.price}.`}
        path={`/mobiles/${mobile.slug}`}
      />
      <section className="container section-space">
        <Link to="/catalog" className="back-link">
          Back to catalog
        </Link>
        <article className="detail-card">
          <div className={`phone-visual detail-visual tone-${mobile.tone}`}>
            <img
              src={mobile.image}
              alt={mobile.imageAlt}
              className="phone-photo"
              loading="eager"
              decoding="async"
              sizes="(max-width: 980px) 94vw, 42vw"
            />
          </div>
          <div>
            <p className="mobile-brand">{mobile.brand}</p>
            <h1>{mobile.name}</h1>
            <p className="mobile-tagline">{mobile.tagline}</p>
            <dl className="detail-grid">
              <div>
                <dt>Chip</dt>
                <dd>{mobile.chip}</dd>
              </div>
              <div>
                <dt>Display</dt>
                <dd>{mobile.display}</dd>
              </div>
              <div>
                <dt>Battery</dt>
                <dd>{mobile.battery}</dd>
              </div>
              <div>
                <dt>Camera</dt>
                <dd>{mobile.camera}</dd>
              </div>
              <div>
                <dt>Storage</dt>
                <dd>{mobile.storage}</dd>
              </div>
              <div>
                <dt>Refresh rate</dt>
                <dd>{mobile.refreshRate}Hz</dd>
              </div>
              <div>
                <dt>Score</dt>
                <dd>{mobile.score}/100</dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd>${mobile.price}</dd>
              </div>
            </dl>
          </div>
        </article>
      </section>
    </>
  )
}
