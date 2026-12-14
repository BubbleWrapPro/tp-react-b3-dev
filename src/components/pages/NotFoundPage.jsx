import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <section className="not-found">
      <h1>Page introuvable (404)</h1>
      <p className="api-error" role="alert">
        L’adresse demandée n’existe pas.
      </p>
      <Link to="/">Retour à l’accueil</Link>
    </section>
  )
}

export default NotFoundPage
