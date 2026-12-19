import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const PokemonList = ({ pokemonList = [] }) => {
  const [search, setSearch] = useState('')
  const normalizedSearch = search.trim().toLowerCase()
  const filteredPokemon = normalizedSearch
    ? pokemonList.filter(({ name }) => name.toLowerCase().includes(normalizedSearch))
    : pokemonList

  return (
    <section aria-label="Pokémon directory">
      <div className="search-bar">
        <label htmlFor="pokemon-search" className="search-label">
          Filter Pokémon
        </label>
        <input
          id="pokemon-search"
          type="search"
          className="search-input"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name..."
        />
        {search && (
          <button
            type="button"
            className="search-clear"
            onClick={() => setSearch('')}
          >
            Clear
          </button>
        )}
      </div>

      {pokemonList.length === 0 ? (
        <p className="empty-state" role="status">No Pokémon available.</p>
      ) : filteredPokemon.length === 0 ? (
        <p className="empty-state" role="status">No Pokémon match your search.</p>
      ) : (
        <div className="list-container">
          {filteredPokemon.map(({ id, name }) => (
            <Link
              key={id || name}
              to={`/pokemon/${name}`}
              className="list-item"
              style={{ backgroundImage: `url(${`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`})` }}
            >
              <div className="list-item-name">
                {name}
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}

export default PokemonList
