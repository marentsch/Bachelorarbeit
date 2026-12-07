'use client'

import { useState } from 'react'
import CitySelector from './CitySelector'
import WeatherDisplay from './WeatherDisplay'
import LoadingSpinner from './LoadingSpinner'
import { searchCity, getWeatherDescription } from '../utils/api'

export default function SearchBar() {
  const [cityName, setCityName] = useState('')
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [selectedCity, setSelectedCity] = useState<any>(null)
  const [weatherData, setWeatherData] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')

  const handleSearch = async () => {
    if (!cityName.trim()) {
      setError('Bitte eine Stadt eingeben')
      return
    }

    setLoading(true)
    setError('')

    try {
      const results = await searchCity(cityName)
      if (results.length === 0) {
        setError('Stadt nicht gefunden')
        setSearchResults([])
        return
      }

      setSearchResults(results)
      setSelectedCity(results[0]) // Standardmäßig erste Stadt auswählen
    } catch (err) {
      setError('Fehler bei der Stadt-Suche')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleCitySelect = async (city: any) => {
    setSelectedCity(city)
    setLoading(true)

    try {
      const data = await getWeatherData(city.latitude, city.longitude)
      setWeatherData(data)
    } catch (err) {
      setError('Fehler beim Abrufen der Wetterdaten')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSearch()
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          type="text"
          value={cityName}
          onChange={(e) => setCityName(e.target.value)}
          placeholder="Stadt eingeben (z.B. Berlin)"
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Suche...' : 'Suchen'}
        </button>
      </form>

      {error && (
        <div className="p-3 bg-red-100 border border-red-300 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {searchResults.length > 0 && !selectedCity && (
        <CitySelector cities={searchResults} onSelect={handleCitySelect} />
      )}

      {selectedCity && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Wetter für {selectedCity.name}, {selectedCity.country}
          </h2>

          {loading && <LoadingSpinner />}

          {weatherData && (
            <WeatherDisplay data={weatherData} />
          )}
        </div>
      )}
    </div>
  )
}