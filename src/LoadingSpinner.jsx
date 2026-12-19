import React from 'react'

const LoadingSpinner = () => (
  <div className="loading-container" role="status" aria-live="polite">
    <img className="loading-spinner" alt="Loading..." src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" />
  </div>
)

export default LoadingSpinner
