import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="container section-space">
      <h1>Page not found</h1>
      <p className="mobile-tagline">The route does not exist in Mobile Hub.</p>
      <Link to="/" className="btn btn-primary">
        Return home
      </Link>
    </section>
  )
}
