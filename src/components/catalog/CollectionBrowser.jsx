import { useState } from 'react'

function CollectionBrowser({
  id,
  title,
  items,
  loading,
  error,
  searchFields,
  searchLabel,
  searchPlaceholder,
  filterLabel,
  allFilterLabel,
  filterField,
  itemLabel,
  itemPlural,
  emptyMessage,
  noResultsMessage,
  renderItem,
}) {
  // Ce composant sert aux trois catalogues pour chercher et filtrer les éléments de chaque pages.
  const [search, setSearch] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('')
  const [itemsPerPage, setItemsPerPage] = useState(9)
  const [currentPage, setCurrentPage] = useState(1)

  // On crée les choix du filtre à partir des données et on enlève les doublons.
  const filterOptions = [
    ...new Set(
      items
        .map((item) => item[filterField])
        .filter((value) => value !== null && value !== undefined && value !== '')
    ),
  ].sort()

  // La recherche ne tient pas compte des majuscules ni des espaces au début et à la fin.
  const searchValue = search.trim().toLowerCase()

  // On garde les éléments qui correspondent à la recherche et au filtre choisis.
  const filteredItems = items.filter((item) => {
    // searchFields indique quelles propriétés de l'élément rechercher.
    const itemText = searchFields
      .map((field) => item[field] ?? '')
      .join(' ')
      .toLowerCase()

    return (
      itemText.includes(searchValue) &&
      // Si aucun filtre n'est choisi, tous les éléments passent ce test.
      (selectedFilter === '' || String(item[filterField]) === selectedFilter)
    )
  })

  // Le nombre de pages dépend du nombre de résultats et du choix par page.
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage)

  // On calcule l'index du premier élément à afficher pour la page choisie.
  const firstItemIndex = (currentPage - 1) * itemsPerPage

  // slice prend les éléments depuis le début de la page jusqu'à sa limite.
  const visibleItems = filteredItems.slice(
    firstItemIndex,
    firstItemIndex + itemsPerPage
  )

  return (
    <section
      className="collection-section"
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <h2 id={`${id}-title`}>{title}</h2>
      {/* On affiche un seul état à la fois avant de montrer les contrôles. */}
      {loading ? (
        <p className="api-state" role="status">
          Chargement des {itemPlural}...
        </p>
      ) : error ? (
        <p className="api-error" role="alert">
          Impossible de charger les données. Réessayez plus tard.
        </p>
      ) : items.length === 0 ? (
        <p className="empty-state">{emptyMessage}</p>
      ) : (
        <>
          {/* Chaque label est lié à son champ pour rester accessible au clavier. */}
          <div className="catalogue-controls">
            <label className="catalogue-control" htmlFor={`${id}-search`}>
              {searchLabel}
              <input
                id={`${id}-search`}
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value)
                  // Une nouvelle recherche recommence toujours à la première page.
                  setCurrentPage(1)
                }}
                placeholder={searchPlaceholder}
              />
            </label>
            <label className="catalogue-control" htmlFor={`${id}-filter`}>
              {filterLabel}
              <select
                id={`${id}-filter`}
                value={selectedFilter}
                onChange={(event) => {
                  setSelectedFilter(event.target.value)
                  // Le résultat filtré peut avoir moins de pages.
                  setCurrentPage(1)
                }}
              >
                <option value="">{allFilterLabel}</option>
                {filterOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label
              className="catalogue-control"
              htmlFor={`${id}-items-per-page`}
            >
              {itemPlural} par page
              <select
                id={`${id}-items-per-page`}
                value={itemsPerPage}
                onChange={(event) => {
                  setItemsPerPage(Number(event.target.value))
                  // On revient au début après avoir changé la taille des pages.
                  setCurrentPage(1)
                }}
              >
                <option value={6}>6</option>
                <option value={9}>9</option>
                <option value={12}>12</option>
              </select>
            </label>
          </div>
          {filteredItems.length === 0 ? (
            <p className="empty-state">{noResultsMessage}</p>
          ) : (
            <>
              {/* Le nombre de résultats et la page courante sont visibles au-dessus des cartes. */}
              <p className="catalogue-results" role="status">
                {filteredItems.length}{' '}
                {filteredItems.length === 1 ? itemLabel : itemPlural} — page{' '}
                {currentPage} sur {totalPages}
              </p>
              <div className="collection-grid">
                {/* renderItem fournit une carte différente pour chaque catalogue. */}
                {visibleItems.map(renderItem)}
              </div>
              {/* Les boutons sont inutiles quand tous les résultats tiennent sur une page. */}
              {totalPages > 1 && (
                <nav
                  className="pagination"
                  aria-label={`Pagination des ${itemPlural}`}
                >
                  {/* Les boutons restent désactivés aux limites de la liste. */}
                  <button
                    type="button"
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    Précédent
                  </button>
                  <span>
                    Page {currentPage} sur {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    Suivant
                  </button>
                </nav>
              )}
            </>
          )}
        </>
      )}
    </section>
  )
}

export default CollectionBrowser
