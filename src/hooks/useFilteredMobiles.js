import { useMemo } from 'react'
import { useSelector } from 'react-redux'

const sorters = {
  featured: (a, b) => b.score - a.score,
  'price-low': (a, b) => a.price - b.price,
  'price-high': (a, b) => b.price - a.price,
  newest: (a, b) => b.year - a.year,
}

export default function useFilteredMobiles() {
  const items = useSelector((state) => state.mobiles.items)
  const filters = useSelector((state) => state.mobiles.filters)

  return useMemo(() => {
    const query = filters.search.trim().toLowerCase()

    return items
      .filter((mobile) => {
        const byBrand =
          filters.brand === 'All' || mobile.brand.toLowerCase() === filters.brand.toLowerCase()
        const byPrice = mobile.price <= filters.priceCap
        const byRate = mobile.refreshRate >= filters.minRefreshRate
        const byQuery =
          query.length === 0 ||
          mobile.name.toLowerCase().includes(query) ||
          mobile.chip.toLowerCase().includes(query)

        return byBrand && byPrice && byRate && byQuery
      })
      .toSorted(sorters[filters.sortBy] ?? sorters.featured)
  }, [items, filters])
}
