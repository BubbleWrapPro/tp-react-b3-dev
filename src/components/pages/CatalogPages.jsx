import FilmCatalog from '../catalog/FilmCatalog'
import LocationCatalog from '../catalog/LocationCatalog'
import PeopleCatalog from '../catalog/PeopleCatalog'

export function CataloguePage({ films, loading, error }) {
  return (
    <section className="catalogue" aria-labelledby="films-page-title">
      <h1 id="films-page-title">Catalogue des films</h1>
      <FilmCatalog films={films} loading={loading} error={error} />
    </section>
  )
}

export function PeoplePage({ people, loading, error }) {
  return (
    <section className="catalogue" aria-labelledby="people-page-title">
      <h1 id="people-page-title">Catalogue des personnages</h1>
      <PeopleCatalog people={people} loading={loading} error={error} />
    </section>
  )
}

export function LocationsPage({ locations, loading, error }) {
  return (
    <section className="catalogue" aria-labelledby="locations-page-title">
      <h1 id="locations-page-title">Catalogue des lieux</h1>
      <LocationCatalog locations={locations} loading={loading} error={error} />
    </section>
  )
}
