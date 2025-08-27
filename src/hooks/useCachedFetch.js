import { useEffect, useState } from 'react'
import { loadFromStorage, saveToStorage } from '../utils/storage.js'

const CACHE_TTL = 10 * 60 * 1000 // 10 minutes in milliseconds

export const useCachedFetch = (key, fetchFunction, dependencies = []) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        
        // Check cache first
        const cached = loadFromStorage(key)
        if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
          setData(cached.data)
          setLoading(false)
          return
        }
        
        // Fetch fresh data
        const result = await fetchFunction()
        const cacheData = {
          data: result,
          timestamp: Date.now()
        }
        
        saveToStorage(key, cacheData)
        setData(result)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, dependencies)

  return { data, loading, error }
}

