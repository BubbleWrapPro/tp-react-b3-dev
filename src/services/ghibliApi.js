const API_URL = 'https://ghibliapi.vercel.app'

async function getCollection(path) {
  const response = await fetch(`${API_URL}/${path}`)

  if (!response.ok) {
    throw new Error(`Erreur ${response.status} lors du chargement de ${path}.`)
  }

  const data = await response.json()

  if (!Array.isArray(data)) {
    throw new Error(`La réponse reçue pour ${path} est invalide.`)
  }

  return data
}

export function getFilms() {
  return getCollection('films')
}

export function getPeople() {
  return getCollection('people')
}

export function getLocations() {
  return getCollection('locations')
}