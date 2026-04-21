import { useSelector } from 'react-redux'
import MobileGrid from '../components/catalog/MobileGrid'
import Seo from '../seo/Seo'

export default function FavoritesPage() {
  const { items, favorites } = useSelector((state) => state.mobiles)
  const favoriteMobiles = items.filter((mobile) => favorites.includes(mobile.id))

  return (
    <>
      <Seo
        title="Favorites | Mobile Hub"
        description="Review and manage your saved iPhone and Samsung mobiles in Mobile Hub favorites."
        path="/favorites"
      />
      <section className="container section-space">
        <div className="section-headline">
          <h1>Favorites</h1>
          <p>Your shortlisted mobiles, ready for a second look.</p>
        </div>
        <MobileGrid
          items={favoriteMobiles}
          emptyText="No favorites yet. Add phones from the catalog using the heart icon."
        />
      </section>
    </>
  )
}
