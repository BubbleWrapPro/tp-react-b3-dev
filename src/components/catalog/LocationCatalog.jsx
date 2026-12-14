import { Link } from 'react-router'
import CollectionBrowser from './CollectionBrowser'

function LocationCatalog({ locations, loading, error }) {
  return (
    <CollectionBrowser
      id="locations"
      title="Lieux"
      items={locations}
      loading={loading}
      error={error}
      searchFields={['name', 'climate', 'terrain']}
      searchLabel="Rechercher un lieu"
      searchPlaceholder="Nom, climat ou terrain"
      filterLabel="Filtrer par climat"
      allFilterLabel="Tous les climats"
      filterField="climate"
      itemLabel="lieu"
      itemPlural="lieux"
      emptyMessage="Aucun lieu disponible."
      noResultsMessage="Aucun lieu ne correspond à la recherche."
      renderItem={(location) => (
        <article className="api-card entity-card" key={location.id}>
          <Link className="entity-card-link" to={`/lieux/${location.id}`}>
            <h4>{location.name}</h4>
            <p>Climat : {location.climate || 'Non renseigné'}</p>
            <p>Terrain : {location.terrain || 'Non renseigné'}</p>
          </Link>
        </article>
      )}
    />
  )
}

export default LocationCatalog
