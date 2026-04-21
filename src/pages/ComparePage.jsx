import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { clearCompare } from '../features/mobiles/mobilesSlice'
import Seo from '../seo/Seo'
import RevealOnScroll from '../components/common/RevealOnScroll'

const MotionArticle = motion.article

const tableFields = [
  ['Brand', 'brand'],
  ['Price', 'price'],
  ['Chip', 'chip'],
  ['Display', 'display'],
  ['Camera', 'camera'],
  ['Battery', 'battery'],
  ['Refresh rate', 'refreshRate'],
  ['Score', 'score'],
]

function getWinnerIds(selected) {
  if (selected.length < 2) {
    return {
      price: [],
      score: [],
      refreshRate: [],
    }
  }

  const minPrice = Math.min(...selected.map((mobile) => mobile.price))
  const maxScore = Math.max(...selected.map((mobile) => mobile.score))
  const maxRefresh = Math.max(...selected.map((mobile) => mobile.refreshRate))

  return {
    price: selected.filter((mobile) => mobile.price === minPrice).map((mobile) => mobile.id),
    score: selected.filter((mobile) => mobile.score === maxScore).map((mobile) => mobile.id),
    refreshRate: selected
      .filter((mobile) => mobile.refreshRate === maxRefresh)
      .map((mobile) => mobile.id),
  }
}

export default function ComparePage() {
  const dispatch = useDispatch()
  const { items, compare } = useSelector((state) => state.mobiles)
  const selected = items.filter((mobile) => compare.includes(mobile.id))
  const winners = getWinnerIds(selected)

  const recommendation =
    selected.length === 2
      ? selected.reduce((best, current) => (current.score > best.score ? current : best))
      : selected[0]

  return (
    <>
      <Seo
        title="Compare Mobiles | Mobile Hub"
        description="Side-by-side comparison of iPhone and Samsung mobiles with key specs and pricing in Mobile Hub."
        path="/compare"
      />
      <RevealOnScroll className="container section-space" delay={0.06}>
        <div className="section-headline split-headline">
          <div>
            <h1>Compare board</h1>
            <p>Select up to two mobiles from catalog cards to compare quickly.</p>
          </div>
          <button type="button" className="btn btn-ghost" onClick={() => dispatch(clearCompare())}>
            Clear compare
          </button>
        </div>

        {selected.length === 0 ? (
          <div className="empty-state empty-state-action">
            <p>No phones selected for comparison yet.</p>
            <Link to="/catalog" className="btn btn-primary">
              Pick phones to compare
            </Link>
          </div>
        ) : (
          <div className="compare-layout">
            <section className="compare-cards" aria-label="Selected mobiles overview cards">
              {selected.map((mobile, index) => (
                <MotionArticle
                  key={mobile.id}
                  className="compare-card"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.38, delay: index * 0.06 }}
                >
                  <img
                    src={mobile.image}
                    alt={mobile.imageAlt}
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 980px) 94vw, 46vw"
                  />

                  <div>
                    <p className="mobile-brand">{mobile.brand}</p>
                    <h3>{mobile.name}</h3>
                    <p className="mobile-tagline">{mobile.tagline}</p>
                  </div>
                  <div className="compare-badges">
                    {winners.price.includes(mobile.id) && <span>Best price</span>}
                    {winners.score.includes(mobile.id) && <span>Top score</span>}
                    {winners.refreshRate.includes(mobile.id) && <span>Best refresh</span>}
                  </div>
                </MotionArticle>
              ))}
            </section>

            <section className="compare-insight" aria-label="Compare recommendation summary">
              <h2>Quick recommendation</h2>
              <p>
                {recommendation
                  ? `${recommendation.name} leads overall with a ${recommendation.score}/100 score and ${recommendation.refreshRate}Hz panel.`
                  : 'Add phones to get an automatic recommendation.'}
              </p>
              <p>
                Budget-first pick:{' '}
                {selected.length
                  ? `$${Math.min(...selected.map((mobile) => mobile.price))}`
                  : 'Not available'}
              </p>
            </section>

            <div className="compare-wrap" role="region" aria-label="Selected mobiles comparison table">
              <table>
                <thead>
                  <tr>
                    <th>Spec</th>
                    {selected.map((mobile) => (
                      <th key={mobile.id}>{mobile.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tableFields.map(([label, key]) => (
                    <tr key={label}>
                      <td>{label}</td>
                      {selected.map((mobile) => {
                        const isWinner =
                          (key === 'price' && winners.price.includes(mobile.id)) ||
                          (key === 'score' && winners.score.includes(mobile.id)) ||
                          (key === 'refreshRate' && winners.refreshRate.includes(mobile.id))

                        return (
                          <td key={`${mobile.id}-${key}`} className={isWinner ? 'winner-cell' : ''}>
                            {key === 'price' ? `$${mobile[key]}` : mobile[key]}
                            {key === 'refreshRate' ? 'Hz' : ''}
                            {key === 'score' ? '/100' : ''}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </RevealOnScroll>
    </>
  )
}
