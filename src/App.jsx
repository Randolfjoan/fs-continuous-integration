import React from 'react'
import { Routes, Route, Link, useMatch } from 'react-router-dom'
import { useApi } from './useApi'
import LoadingSpinner from './LoadingSpinner'
import ErrorMessage from './ErrorMessage'
import PokemonPage from './PokemonPage'
import PokemonList from './PokemonList'

const mapResults = ({ results = [] } = {}) => results.map(({ url, name }) => {
  const idMatch = url ? url.match(/\/(\d+)\//) : null
  return {
    url,
    name,
    id: idMatch ? parseInt(idMatch[1], 10) : null
  }
})

const NotFound = () => (
  <section className="not-found" aria-labelledby="not-found-heading">
    <h1 id="not-found-heading">Page not found</h1>
    <p>The page you requested does not exist.</p>
    <Link to="/">Home</Link>
  </section>
)

const App = () => {
  const match = useMatch('/pokemon/:name')
  const { data: pokemonList, error, isLoading } = useApi('https://pokeapi.co/api/v2/pokemon/?limit=50', mapResults)

  if (isLoading) {
    return (
      <main className="app-main">
        <LoadingSpinner />
      </main>
    )
  }
  if (error) {
    return (
      <main className="app-main">
        <ErrorMessage error={error} />
      </main>
    )
  }

  let next = null
  let previous = null

  if (match && match.params && Array.isArray(pokemonList)) {
    const matchedPokemon = pokemonList.find(({ name }) => name === match.params.name)
    if (matchedPokemon && matchedPokemon.id !== null) {
      previous = pokemonList.find(({ id }) => id === matchedPokemon.id - 1) || null
      next = pokemonList.find(({ id }) => id === matchedPokemon.id + 1) || null
    }
  }

  return (
    <main className="app-main">
      <Routes>
        <Route path="/" element={<PokemonList pokemonList={pokemonList} />} />
        <Route path="/pokemon/:name" element={
          <PokemonPage pokemonList={pokemonList} previous={previous} next={next} />
        } />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  )
}

export default App
