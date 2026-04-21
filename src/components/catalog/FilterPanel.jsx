import { useDispatch, useSelector } from 'react-redux'
import {
  resetFilters,
  setBrand,
  setMinRefreshRate,
  setPriceCap,
  setSearch,
  setSortBy,
} from '../../features/mobiles/mobilesSlice'

export default function FilterPanel() {
  const dispatch = useDispatch()
  const filters = useSelector((state) => state.mobiles.filters)

  return (
    <section className="filter-panel" aria-label="Catalog filters">
      <div className="field-group">
        <label htmlFor="search">Search mobile</label>
        <input
          id="search"
          type="search"
          value={filters.search}
          placeholder="Try iPhone, Galaxy, A17..."
          onChange={(event) => dispatch(setSearch(event.target.value))}
        />
      </div>

      <div className="field-row">
        <div className="field-group">
          <label htmlFor="brand">Brand</label>
          <select
            id="brand"
            value={filters.brand}
            onChange={(event) => dispatch(setBrand(event.target.value))}
          >
            <option>All</option>
            <option>Apple</option>
            <option>Samsung</option>
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="sort">Sort</label>
          <select
            id="sort"
            value={filters.sortBy}
            onChange={(event) => dispatch(setSortBy(event.target.value))}
          >
            <option value="featured">Featured score</option>
            <option value="newest">Newest launch</option>
            <option value="price-low">Price low to high</option>
            <option value="price-high">Price high to low</option>
          </select>
        </div>
      </div>

      <div className="field-row">
        <div className="field-group">
          <label htmlFor="price">Price cap: ${filters.priceCap}</label>
          <input
            id="price"
            type="range"
            min="450"
            max="1500"
            step="50"
            value={filters.priceCap}
            onChange={(event) => dispatch(setPriceCap(event.target.value))}
          />
        </div>

        <div className="field-group">
          <label htmlFor="refresh">Minimum refresh rate</label>
          <select
            id="refresh"
            value={filters.minRefreshRate}
            onChange={(event) => dispatch(setMinRefreshRate(event.target.value))}
          >
            <option value="60">60Hz</option>
            <option value="90">90Hz</option>
            <option value="120">120Hz</option>
          </select>
        </div>
      </div>

      <button type="button" className="btn btn-ghost" onClick={() => dispatch(resetFilters())}>
        Reset filters
      </button>
    </section>
  )
}
