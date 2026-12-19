import React from 'react'

const ErrorMessage = ({ error }) => {
  const message = error && error.message ? error.message : (error ? error.toString() : 'Unknown error')
  return (
    <div className="error-message" data-testid="error" role="alert">
      An error occurred: {message}
    </div>
  )
}

export default ErrorMessage
