interface WeatherDisplayProps {
  data: any
}

export default function WeatherDisplay({ data }: WeatherDisplayProps) {
  const getWeatherDescription = (code: number): string => {
    const descriptions: { [key: number]: string } = {
      0: "Klar",
      1: "Leicht bewölkt",
      2: "Bewölkt",
      3: "stark bewölkt",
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

  // Zeige nur die ersten 6 Stunden an
  const displayLimit = Math.min(6, data.time.length)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {data.time.slice(0, displayLimit).map((time: string, index: number) => {
        const temp = data.temperature_2m[index]
        const humidity = data.relative_humidity_2m[index]
        const precipitation = data.precipitation_probability[index]
        const windSpeed = data.wind_speed_10m[index]
        const weatherCode = data.weather_code[index]

        const timeDisplay = new Date(time).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })

        return (
          <div
            key={time}
            className="bg-white rounded-lg shadow-md p-5 border border-gray-200 hover:shadow-lg transition"
          >
            <div className="text-sm text-gray-500 mb-2">{timeDisplay}</div>
            <div className="text-lg font-semibold text-blue-600 mb-2">
              {temp.toFixed(1)}°C
            </div>
            <div className="space-y-1 text-sm text-gray-700">
              <div>Luftfeuchtigkeit: {humidity}%</div>
              <div>Niederschlag: {precipitation}%</div>
              <div>Wind: {windSpeed.toFixed(1)} km/h</div>
              <div className="font-medium capitalize">{getWeatherDescription(weatherCode)}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}