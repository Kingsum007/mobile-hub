import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { FiHeart } from 'react-icons/fi'
import { MdCompareArrows } from 'react-icons/md'
import { toggleCompare, toggleFavorite } from '../../features/mobiles/mobilesSlice'

const MotionArticle = motion.article

export default function MobileCard({ mobile, index = 0 }) {
  const dispatch = useDispatch()
  const favorites = useSelector((state) => state.mobiles.favorites)
  const compare = useSelector((state) => state.mobiles.compare)

  const isFavorite = favorites.includes(mobile.id)
  const inCompare = compare.includes(mobile.id)

  return (
    <MotionArticle
      className="mobile-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.2) }}
    >
      <div className={`phone-visual tone-${mobile.tone}`}>
        <img
          src={mobile.image}
          alt={mobile.imageAlt}
          className="phone-photo"
          loading="lazy"
          decoding="async"
          sizes="(max-width: 640px) 94vw, (max-width: 980px) 46vw, 30vw"
        />
      </div>
      <p className="mobile-brand">{mobile.brand}</p>
      <h3>{mobile.name}</h3>
      <p className="mobile-tagline">{mobile.tagline}</p>

      <ul className="mobile-specs" aria-label={`${mobile.name} quick specs`}>
        <li>Chip: {mobile.chip}</li>
        <li>Display: {mobile.display}</li>
        <li>Camera: {mobile.camera}</li>
        <li>Price: ${mobile.price}</li>
      </ul>

      <div className="card-actions">
        <Link to={`/mobiles/${mobile.slug}`} className="btn btn-primary">
          View details
        </Link>
        <button
          type="button"
          className={`icon-btn${isFavorite ? ' icon-btn-active' : ''}`}
          onClick={() => dispatch(toggleFavorite(mobile.id))}
          aria-label={`Toggle favorite for ${mobile.name}`}
        >
          <FiHeart />
        </button>
        <button
          type="button"
          className={`icon-btn${inCompare ? ' icon-btn-active' : ''}`}
          onClick={() => dispatch(toggleCompare(mobile.id))}
          aria-label={`Toggle compare for ${mobile.name}`}
        >
          <MdCompareArrows />
        </button>
      </div>
    </MotionArticle>
  )
}
