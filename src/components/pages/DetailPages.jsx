import { Link, useParams } from 'react-router'
import RelatedLinks from '../details/RelatedLinks'

function DetailPage({
  item,
  loading,
  error,
  loadingMessage,
  missingTitle,
  missingMessage,
  listPath,
  backLabel,
  headingId,
  cardClass,
  children,
}) {
  // Les fiches affichent le chargement, l'erreur ou l'élément dans cet ordre.
  if (loading) {
    return (
      <p className="api-state" role="status">
        {loadingMessage}
      </p>
    )
  }

  if (error) {
    return (
      <p className="api-error" role="alert">
        Impossible de charger les données. Réessayez plus tard.
      </p>
    )
  }

  if (!item) {
    return (
      <section className="not-found">
        <h1>{missingTitle}</h1>
        <p className="api-error" role="alert">
          {missingMessage}
        </p>
        <Link to={listPath}>{backLabel}</Link>
      </section>
    )
  }

  return (
    <section className="film-details" aria-labelledby={headingId}>
      <Link className="back-link" to={listPath}>
        {backLabel}
      </Link>
      <article className={`api-card ${cardClass}`}>{children}</article>
    </section>
  )
}

export function FilmDetails({ films, loading, error }) {
  // useParams lit l'identifiant écrit dans l'adresse de la fiche.
  const { id } = useParams()
  const film = films.find((item) => item.id === id)

  return (
    <DetailPage
      item={film}
      loading={loading}
      error={error}
      loadingMessage="Chargement du film..."
      missingTitle="Film introuvable"
      missingMessage="Ce film n’existe pas ou n’est plus disponible."
      listPath="/catalogue"
      backLabel="Retour au catalogue"
      headingId="film-detail-title"
      cardClass="film-detail-card"
    >
      {film && (
        <>
          {film.image && (
            <img src={film.image} alt={`Affiche du film ${film.title}`} />
          )}
          <div className="film-detail-content">
            <h1 id="film-detail-title">{film.title}</h1>
            <p>{film.description}</p>
            <p>Année de sortie : {film.release_date}</p>
            <p>Réalisé par {film.director}</p>
            <p>Produit par {film.producer}</p>
            <p>Durée : {film.running_time} minutes</p>
            <p>Note Rotten Tomatoes : {film.rt_score}%</p>
          </div>
        </>
      )}
    </DetailPage>
  )
}

export function PeopleDetails({ people, films, loading, error }) {
  // useParams lit l'identifiant écrit dans l'adresse de la fiche.
  const { id } = useParams()
  const person = people.find((item) => item.id === id)

  return (
    <DetailPage
      item={person}
      loading={loading}
      error={error}
      loadingMessage="Chargement du personnage..."
      missingTitle="Personnage introuvable"
      missingMessage="Ce personnage n’existe pas ou n’est plus disponible."
      listPath="/personnages"
      backLabel="Retour aux personnages"
      headingId="person-detail-title"
      cardClass="entity-detail-card"
    >
      {person && (
        <div className="film-detail-content">
          <h1 id="person-detail-title">{person.name}</h1>
          <p>Genre : {person.gender || 'Non renseigné'}</p>
          <p>Âge : {person.age || 'Non renseigné'}</p>
          <p>Couleur des yeux : {person.eye_color || 'Non renseignée'}</p>
          <p>Couleur des cheveux : {person.hair_color || 'Non renseignée'}</p>
          <RelatedLinks
            title="Films associés"
            references={person.films}
            items={films}
            itemPath="/catalogue"
            labelField="title"
          />
        </div>
      )}
    </DetailPage>
  )
}

export function LocationDetails({ locations, people, films, loading, error }) {
  // useParams lit l'identifiant écrit dans l'adresse de la fiche.
  const { id } = useParams()
  const location = locations.find((item) => item.id === id)

  return (
    <DetailPage
      item={location}
      loading={loading}
      error={error}
      loadingMessage="Chargement du lieu..."
      missingTitle="Lieu introuvable"
      missingMessage="Ce lieu n’existe pas ou n’est plus disponible."
      listPath="/lieux"
      backLabel="Retour aux lieux"
      headingId="location-detail-title"
      cardClass="entity-detail-card"
    >
      {location && (
        <div className="film-detail-content">
          <h1 id="location-detail-title">{location.name}</h1>
          <p>Climat : {location.climate || 'Non renseigné'}</p>
          <p>Terrain : {location.terrain || 'Non renseigné'}</p>
          <p>
            Surface d’eau : {location.surface_water ?? 'Non renseignée'} %
          </p>
          <RelatedLinks
            title="Personnages associés"
            references={location.residents}
            items={people}
            itemPath="/personnages"
            labelField="name"
          />
          <RelatedLinks
            title="Films associés"
            references={location.films}
            items={films}
            itemPath="/catalogue"
            labelField="title"
          />
        </div>
      )}
    </DetailPage>
  )
}
