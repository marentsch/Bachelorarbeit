import { useState } from 'react'
import type { City, WeatherData } from '../types'

export default function useWeather() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)

  const searchCity = async (cityName: string) => {
    setLoading(true)
    setError('')
    setWeatherData(null)

    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=10&language=en&format=json`
      )
      const data = await response.json()

      if (!data.results || data.results.length === 0) {
        setError('Stadt nicht gefunden.')
        return []
      }

      const cities: City[] = data.results.map((result: any) => ({
        name: result.name,
        country: result.country || result.admin1,
        latitude: result.latitude,
        longitude: result.longitude,
      }))

      // Zeige nur eine Stadt an (erste Treffer)
      if (cities.length > 0) {
        await searchWeather(cities[0].latitude, cities[0].longitude, cities[0])
      }

      return cities
    } catch (err) {
      setError('Fehler beim Abrufen der Stadtinformationen.')
      console.error(err)
      return []
    } finally {
      setLoading(false)
    }
  }

  const searchWeather = async (
    latitude: number,
    longitude: number,
    city?: City
  ) => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m&timezone=Europe%2FBerlin`
      )
      const data = await response.json()

      if (!data.hourly || !data.hourly.temperature_2m) {
        setError('Keine Wetterdaten verfügbar.')
        return
      }

      // Nehme die ersten verfügbaren Stundenwerte
      const index = 0
      const weatherData: WeatherData = {
        temperature: Math.round(data.hourly.temperature_2m[index]),
        humidity: Math.round(data.hourly.relative_humidity_2m[index]),
        precipitation: Math.round(data.hourly.precipitation_probability[index]),
        windSpeed: Math.round(data.hourly.wind_speed_10m[index] * 3.6), // m/s zu km/h
        weatherCode: data.hourly.weather_code[index],
      }

      setWeatherData(weatherData)
    } catch (err) {
      setError('Fehler beim Abrufen der Wetterdaten.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return {
    weatherData,
    loading,
    error,
    searchCity,
    searchWeather,
  }
}