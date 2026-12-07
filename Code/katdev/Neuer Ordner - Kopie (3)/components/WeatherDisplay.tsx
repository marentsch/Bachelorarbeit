import { WeatherData } from '../types'
import { getWeatherDescription } from '../utils/weatherCodes'

interface WeatherDisplayProps {
  data: WeatherData
  city: string
}

export default function WeatherDisplay({ data, city }: WeatherDisplayProps) {
  const description = getWeatherDescription(data.weatherCode)

  return (
    <div className="mt-6 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Wetter in {city}
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
        <div>
          <span className="text-sm text-gray-500">Temperatur</span>
          <div className="text-xl font-semibold text-gray-800">
            {data.temperature}°C
          </div>
        </div>
        <div>
          <span className="text-sm text-gray-500">Luftfeuchtigkeit</span>
          <div className="text-xl font-semibold text-gray-800">
            {data.humidity}%
          </div>
        </div>
        <div>
          <span className="text-sm text-gray-500">Niederschlag</span>
          <div className="text-xl font-semibold text-gray-800">
            {data.precipitation}% 
          </div>
        </div>
        <div>
          <span className="text-sm text-gray-500">Wind</span>
          <div className="text-xl font-semibold text-gray-800">
            {data.windSpeed} km/h
          </div>
        </div>
        <div className="col-span-2 md:col-span-1">
          <span className="text-sm text-gray-500">Bedingungen</span>
          <div className="text-lg font-semibold text-gray-800">
            {description}
          </div>
        </div>
      </div>
    </div>
  )
}