import { Link } from 'react-router'

function FilmCard({ film }) {
  return (
    <article className="api-card film-card">
      <Link
        className="film-card__link"
        to={`/catalogue/${film.id}`}
        aria-label={`Voir la fiche de ${film.title}`}
      >
        {film.image && (
          <img src={film.image} alt={`Affiche du film ${film.title}`} />
        )}
        <div className="api-card__content">
          <h4>{film.title}</h4>
          <p>{film.release_date}</p>
          <p>Réalisé par {film.director}</p>
        </div>
      </Link>
    </article>
  )
}

export default FilmCard
