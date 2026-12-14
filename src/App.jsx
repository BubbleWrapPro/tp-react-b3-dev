import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router'
import './App.css'
import { CataloguePage, LocationsPage, PeoplePage } from './components/pages/CatalogPages'
import { FilmDetails, LocationDetails, PeopleDetails } from './components/pages/DetailPages'
import HomePage from './components/pages/HomePage'
import NotFoundPage from './components/pages/NotFoundPage'
import SiteHeader from './components/layout/SiteHeader'
import { getFilms, getLocations, getPeople } from './services/ghibliApi'

function App() {
  const [collections, setCollections] = useState({
    films: [],
    people: [],
    locations: [],
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    async function loadCollections() {
      try {
        // Les trois listes sont chargées en même temps.
        const [filmData, peopleData, locationData] = await Promise.all([
          getFilms(),
          getPeople(),
          getLocations(),
        ])

        setCollections({
          films: filmData,
          people: peopleData,
          locations: locationData,
        })
      } catch {
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    loadCollections()
  }, [])

  const { films, people, locations } = collections

  return (
    <div className="app-shell">
      <SiteHeader />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/catalogue"
            element={
              <CataloguePage films={films} loading={loading} error={error} />
            }
          />
          <Route
            path="/personnages"
            element={
              <PeoplePage people={people} loading={loading} error={error} />
            }
          />
          <Route
            path="/lieux"
            element={
              <LocationsPage
                locations={locations}
                loading={loading}
                error={error}
              />
            }
          />
          <Route
            path="/catalogue/:id"
            element={
              <FilmDetails films={films} loading={loading} error={error} />
            }
          />
          <Route
            path="/personnages/:id"
            element={
              <PeopleDetails
                people={people}
                films={films}
                loading={loading}
                error={error}
              />
            }
          />
          <Route
            path="/lieux/:id"
            element={
              <LocationDetails
                locations={locations}
                people={people}
                films={films}
                loading={loading}
                error={error}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
