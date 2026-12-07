export interface City {
  name: string
  country: string
  latitude: number
  longitude: number
}

export interface WeatherData {
  temperature: number
  humidity: number
  precipitation: number
  windSpeed: number
  weatherCode: number
}