import MobileCard from './MobileCard'

export default function MobileGrid({ items, emptyText = 'No mobiles match current filters.' }) {
  if (!items.length) {
    return <p className="empty-state">{emptyText}</p>
  }

  return (
    <section className="mobile-grid" aria-label="Mobile catalog grid">
      {items.map((mobile, index) => (
        <MobileCard key={mobile.id} mobile={mobile} index={index} />
      ))}
    </section>
  )
}
