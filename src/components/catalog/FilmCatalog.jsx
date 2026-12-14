import CollectionBrowser from './CollectionBrowser'
import FilmCard from './FilmCard'

function FilmCatalog({ films, loading, error }) {
  return (
    <CollectionBrowser
      id="films"
      title="Films"
      items={films}
      loading={loading}
      error={error}
      searchFields={['title', 'director']}
      searchLabel="Rechercher un film"
      searchPlaceholder="Titre ou réalisateur"
      filterLabel="Filtrer par année"
      allFilterLabel="Toutes les années"
      filterField="release_date"
      itemLabel="film"
      itemPlural="films"
      emptyMessage="Aucun film disponible."
      noResultsMessage="Aucun film ne correspond à la recherche."
      renderItem={(film) => <FilmCard key={film.id} film={film} />}
    />
  )
}

export default FilmCatalog
