'use client'

import { useState } from 'react'
import WeatherDisplay from './WeatherDisplay'
import CitySelector from './CitySelector'
import useWeather from '../hooks/useWeather'

export default function SearchBar() {
  const [city, setCity] = useState('')
  const [selectedCity, setSelectedCity] = useState<any>(null)
  const { weatherData, loading, error, searchCity, searchWeather } = useWeather()

  const handleSearch = async () => {
    if (!city.trim()) return
    await searchCity(city.trim())
  }

  const handleCitySelect = async (cityData: any) => {
    setSelectedCity(cityData)
    await searchWeather(cityData.latitude, cityData.longitude)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className="space-y-6">
      <div className="relative">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Stadt eingeben (z.B. Berlin)"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-shadow"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="absolute right-2 top-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-400 transition-colors"
        >
          {loading ? 'Suche...' : 'Suchen'}
        </button>
      </div>

      {error && (
        <div className="p-3 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {selectedCity && (
        <CitySelector
          cities={[selectedCity]}
          onSelect={handleCitySelect}
        />
      )}

      {weatherData && (
        <WeatherDisplay
          data={weatherData}
          city={selectedCity?.name || city}
        />
      )}
    </div>
  )
}