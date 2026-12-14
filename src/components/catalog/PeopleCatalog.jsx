import { Link } from 'react-router'
import CollectionBrowser from './CollectionBrowser'

function PeopleCatalog({ people, loading, error }) {
  return (
    <CollectionBrowser
      id="people"
      title="Personnages"
      items={people}
      loading={loading}
      error={error}
      searchFields={['name', 'age', 'gender']}
      searchLabel="Rechercher un personnage"
      searchPlaceholder="Nom, âge ou genre"
      filterLabel="Filtrer par genre"
      allFilterLabel="Tous les genres"
      filterField="gender"
      itemLabel="personnage"
      itemPlural="personnages"
      emptyMessage="Aucun personnage disponible."
      noResultsMessage="Aucun personnage ne correspond à la recherche."
      renderItem={(person) => (
        <article className="api-card entity-card" key={person.id}>
          <Link className="entity-card-link" to={`/personnages/${person.id}`}>
            <h4>{person.name}</h4>
            <p>{person.gender || 'Genre non renseigné'}</p>
            <p>{person.age || 'Âge non renseigné'}</p>
          </Link>
        </article>
      )}
    />
  )
}

export default PeopleCatalog
