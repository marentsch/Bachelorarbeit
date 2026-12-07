// API-Hilfsfunktionen

export interface Location {
  latitude: number
  longitude: number
  name: string
  country: string
}

export interface WeatherData {
  time: string[]
  temperature_2m: number[]
  relative_humidity_2m: number[]
  precipitation_probability: number[]
  wind_speed_10m: number[]
  weather_code: number[]
}

export async function searchCity(name: string): Promise<Location[]> {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=10&language=en&format=json`
  )
  
  if (!response.ok) {
    throw new Error('Stadt konnte nicht gefunden werden')
  }

  const data = await response.json()
  
  if (!data.results) {
    throw new Error('Keine Ergebnisse gefunden')
  }

  return data.results.map((result: any) => ({
    latitude: result.latitude,
    longitude: result.longitude,
    name: result.names?.[0] || result.name,
    country: result.country || 'Unbekannt'
  }))
}

export async function getWeatherData(latitude: number, longitude: number): Promise<WeatherData> {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m&timezone=Europe%2FBerlin`
  )

  if (!response.ok) {
    throw new Error('Wetterdaten konnten nicht abgerufen werden')
  }

  const data = await response.json()

  return {
    time: data.hourly.time,
    temperature_2m: data.hourly.temperature_2m,
    relative_humidity_2m: data.hourly.relative_humidity_2m,
    precipitation_probability: data.hourly.precipitation_probability,
    wind_speed_10m: data.hourly.wind_speed_10m,
    weather_code: data.hourly.weather_code
  }
}

// Mapping für Wettercodes (Open-Meteo Standard)
export function getWeatherDescription(code: number): string {
  const descriptions: { [key: number]: string } = {
    0: "Klar",
    1: "Leicht bewölkt",
    2: "Bewölkt",
    3: " stark bewölkt",
    45: "Nebel",
    48: "Nebel auftauend",
    51: "Leichter Regen",
    53: "Mittelschwerer Regen",
    55: "Starker Regen",
    56: "Leichter Schneeregen",
    57: "Starker Schneeregen",
    61: "Leichter Regen",
    63: "Mittelschwerer Regen",
    65: "Starker Regen",
    66: "Leichter Schneefall",
    67: "Starker Schneefall",
    71: "Leichter Schneefall",
    73: "Mittelschwerer Schneefall",
    75: "Starker Schneefall",
    77: "Schneegriesel",
    80: "Leichter Regen",
    81: "Mittelschwerer Regen",
    82: "Starker Regen",
    85: "Leichter Schneefall",
    86: "Starker Schneefall",
    95: "Gewitter",
    96: "Gewitter mit leichtem Hagel",
    99: "Gewitter mit starkem Hagel"
  }

  return descriptions[code] || "Unbekanntes Wetter"
}