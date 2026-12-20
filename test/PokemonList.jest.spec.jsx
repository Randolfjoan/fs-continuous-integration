import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import '@testing-library/jest-dom'
import PokemonList from '../src/PokemonList'


const pokemonList = [{
  url: 'https://pokeapi.co/api/v2/pokemon/1/',
  name: 'bulbasaur',
  id: 1
}, {
  url: 'https://pokeapi.co/api/v2/pokemon/133/',
  name: 'eevee',
  id: 133
}]

describe('<PokemonList />', () => {
  it('should render items', () => {
    render(
      <BrowserRouter>
        <PokemonList pokemonList={pokemonList} />
      </BrowserRouter>
    )
    expect(screen.getByText('bulbasaur')).toBeVisible()
    expect(screen.getByText('eevee')).toBeVisible()
  })

  it('should render empty state when list is empty', () => {
    render(
      <BrowserRouter>
        <PokemonList pokemonList={[]} />
      </BrowserRouter>
    )
    expect(screen.getByRole('status')).toHaveTextContent('No Pokémon available.')
  })

  it('should filter items by name and allow clearing the filter', () => {
    render(
      <BrowserRouter>
        <PokemonList pokemonList={pokemonList} />
      </BrowserRouter>
    )

    const input = screen.getByLabelText('Filter Pokémon')
    fireEvent.change(input, { target: { value: 'eev' } })
    expect(screen.getByText('eevee')).toBeVisible()
    expect(screen.queryByText('bulbasaur')).toBeNull()

    fireEvent.change(input, { target: { value: 'charizard' } })
    expect(screen.getByRole('status')).toHaveTextContent('No Pokémon match your search.')

    fireEvent.click(screen.getByRole('button', { name: 'Clear' }))
    expect(screen.getByText('bulbasaur')).toBeVisible()
    expect(screen.getByText('eevee')).toBeVisible()
  })
})
