import { useEffect, useRef, useState } from 'react'
import axios from 'axios'

const useApi = (url, mapResults = (result) => result) => {
  const [data, setData] = useState()
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const mapResultsRef = useRef(mapResults)
  mapResultsRef.current = mapResults

  useEffect(() => {
    let isCancelled = false
    setIsLoading(true)
    setError(null)

    axios
      .get(url)
      .then((response) => {
        if (!isCancelled) {
          setData(mapResultsRef.current(response.data))
        }
      })
      .catch((err) => {
        if (!isCancelled) {
          setError(err)
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false)
        }
      })

    return () => {
      isCancelled = true
    }
  }, [url])

  return { data, isLoading, error }
}

export { useApi }
