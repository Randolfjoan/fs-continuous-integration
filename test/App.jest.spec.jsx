import React from 'react'
import { render, screen } from '@testing-library/react'
import axiosMock from 'axios'
import { act } from 'react-dom/test-utils'
import '@testing-library/jest-dom'
import { BrowserRouter as Router, MemoryRouter } from 'react-router-dom'
import App from '../src/App'

jest.mock('axios')

describe('<App />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('fetches data', async () => {
    axiosMock.get.mockResolvedValueOnce(
      {
        data: {
          results: [{ url: 'https://pokeapi.co/api/v2/pokemon/1/', name: 'bulbasaur', id: 1 }]
        }
      }
    )
    await act(async () => {
      render(<Router><App/></Router>)
    })
    expect(axiosMock.get).toHaveBeenCalledTimes(1)
    expect(axiosMock.get).toHaveBeenCalledWith('https://pokeapi.co/api/v2/pokemon/?limit=50')
  })

  it('shows error', async () => {
    axiosMock.get.mockRejectedValueOnce(new Error('Network error'))
    await act(async () => {
      render(<Router><App/></Router>)
    })
    expect(screen.getByTestId('error')).toBeVisible()
    expect(screen.getByRole('alert')).toHaveTextContent('Network error')
  })

  it('shows loading spinner while fetching', () => {
    axiosMock.get.mockReturnValueOnce(new Promise(() => {}))
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    )
    expect(screen.getByRole('status')).toBeVisible()
    expect(screen.getByAltText('Loading...')).toBeVisible()
  })

  it('handles pokemon route outside initial list without crashing', async () => {
    axiosMock.get
      .mockResolvedValueOnce({
        data: {
          results: [{ url: 'https://pokeapi.co/api/v2/pokemon/1/', name: 'bulbasaur' }]
        }
      })
      .mockResolvedValueOnce({
        data: {
          id: 133,
          name: 'eevee',
          abilities: [{ ability: { name: 'adaptability' }, is_hidden: false, slot: 1 }],
          stats: [{ base_stat: 55, stat: { name: 'hp' } }],
          types: [{ slot: 1, type: { name: 'normal' } }],
          sprites: { front_default: 'https://example.com/eevee.png' }
        }
      })

    await act(async () => {
      render(
        <MemoryRouter initialEntries={['/pokemon/eevee']}>
          <App />
        </MemoryRouter>
      )
    })

    expect(screen.getByRole('heading', { name: 'eevee' })).toBeVisible()
    expect(screen.queryByText('Previous')).toBeNull()
    expect(screen.queryByText('Next')).toBeNull()
  })

  it('renders not found view for unknown route', async () => {
    axiosMock.get.mockResolvedValueOnce({
      data: {
        results: [{ url: 'https://pokeapi.co/api/v2/pokemon/1/', name: 'bulbasaur' }]
      }
    })

    await act(async () => {
      render(
        <MemoryRouter initialEntries={['/missing-page']}>
          <App />
        </MemoryRouter>
      )
    })

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
  })

})
