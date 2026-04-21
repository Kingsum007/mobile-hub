import useFilteredMobiles from '../hooks/useFilteredMobiles'
import FilterPanel from '../components/catalog/FilterPanel'
import MobileGrid from '../components/catalog/MobileGrid'
import Seo from '../seo/Seo'

export default function CatalogPage() {
  const filteredMobiles = useFilteredMobiles()

  return (
    <>
      <Seo
        title="Catalog | Mobile Hub"
        description="Browse and filter iPhone and Samsung mobiles by price, refresh rate, and performance score on Mobile Hub."
        path="/catalog"
      />
      <section className="container section-space">
        <div className="section-headline">
          <h1>Mobile Catalog</h1>
          <p>Focused filtering for smarter decisions, from budget picks to flagship tiers.</p>
        </div>
        <FilterPanel />
        <MobileGrid items={filteredMobiles} />
      </section>
    </>
  )
}
