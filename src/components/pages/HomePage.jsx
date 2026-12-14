import { Link } from 'react-router'

function HomePage() {
  return (
    <>
      <section className="hero" id="accueil">
        <p className="eyebrow">Fanbase Studio Ghibli</p>
        <h1>L'univers Ghibli</h1>
        <p>Retrouvez les films, personnages et lieux de l’univers Ghibli.</p>
        <Link className="hero-link" to="/catalogue">
          Découvrir les films
        </Link>
      </section>
      <section className="home-categories" aria-labelledby="categories-title">
        <h2 id="categories-title">Explorer les collections</h2>
        <div className="collection-grid">
          <Link className="api-card home-category-card" to="/catalogue">
            <h3>Films</h3>
            <p>Parcourir les films du Studio Ghibli.</p>
          </Link>
          <Link className="api-card home-category-card" to="/personnages">
            <h3>Personnages</h3>
            <p>Découvrir les personnages de cet univers.</p>
          </Link>
          <Link className="api-card home-category-card" to="/lieux">
            <h3>Lieux</h3>
            <p>Explorer les lieux des films.</p>
          </Link>
        </div>
      </section>
    </>
  )
}

export default HomePage
