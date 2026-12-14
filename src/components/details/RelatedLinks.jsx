import { Link } from 'react-router'

function RelatedLinks({ title, references = [], items, itemPath, labelField }) {
  const relatedItems = references
    .map((reference) => {
      // L'API donne une URL complète : son dernier segment est l'identifiant.
      const id = reference.split('/').pop()
      return items.find((item) => item.id === id)
    })
    .filter(Boolean)

  return (
    <section className="related-section">
      <h2>{title}</h2>
      {relatedItems.length === 0 ? (
        <p>Aucun élément associé.</p>
      ) : (
        <ul className="related-list">
          {relatedItems.map((item) => (
            <li key={item.id}>
              <Link to={`${itemPath}/${item.id}`}>{item[labelField]}</Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default RelatedLinks
