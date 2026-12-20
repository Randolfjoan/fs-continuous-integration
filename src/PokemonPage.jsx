import React from 'react'
import { Link, useParams } from 'react-router-dom'
import LoadingSpinner from './LoadingSpinner'
import { useApi } from './useApi'
import PokemonAbility from './PokemonAbility'
import ErrorMessage from './ErrorMessage'

const formatName = (nameWithDash) => (nameWithDash ? nameWithDash.replace(/-/g, ' ') : '')

const PokemonPage = ({ previous, next }) => {
  const { name } = useParams()
  const { data: pokemon, error, isLoading } = useApi(`https://pokeapi.co/api/v2/pokemon/${name}`)

  if (isLoading) {
    return <LoadingSpinner />
  }
  if (error) {
    return <ErrorMessage error={error} />
  }
  if (!pokemon) {
    return <p className="empty-state" role="status">Pokémon data not found.</p>
  }

  const primaryType = (pokemon.types || []).find((entry) => entry.slot === 1) || (pokemon.types || [])[0]
  const typeName = primaryType && primaryType.type ? primaryType.type.name : 'normal'
  const stats = (pokemon.stats || []).map((stat) => ({
    name: formatName(stat.stat.name),
    value: stat.base_stat
  })).reverse()
  const abilities = pokemon.abilities || []
  const normalAbility = abilities.find((ability) => !ability.is_hidden)
  const hiddenAbility = abilities.find((ability) => ability.is_hidden === true)
  const spriteUrl = pokemon.sprites ? pokemon.sprites.front_default : ''

  return (
    <>
      <nav className="links" aria-label="Pokémon navigation">
        {previous && <Link to={`/pokemon/${previous.name}`}>Previous</Link>}
        <Link to="/">Home</Link>
        {next && <Link to={`/pokemon/${next.name}`}>Next</Link>}
      </nav>
      <div className={`pokemon-page pokemon-type-${typeName}`}>
        <div
          className="pokemon-image"
          role="img"
          aria-label={`${formatName(pokemon.name)} sprite`}
          style={spriteUrl ? { backgroundImage: `url(${spriteUrl})` } : undefined}
        />
        <div className="pokemon-info">
          <h1 className="pokemon-name">{formatName(pokemon.name)}</h1>
          <div className="pokemon-stats" data-testid="stats">
            <table aria-label="Base stats">
              <tbody>
                {stats.map(({ name: statName, value }) => (
                  <tr key={statName}>
                    <th scope="row" className="pokemon-stats-name">{statName}</th>
                    <td className="pokemon-stats-value">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pokemon-abilities">
            {normalAbility && (
              <PokemonAbility
                abilityName={formatName(normalAbility.ability.name)}
                abilityType="Ability"
              />
            )}
            {hiddenAbility && (
              <PokemonAbility
                abilityName={formatName(hiddenAbility.ability.name)}
                abilityType="Hidden ability"
              />
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default PokemonPage
