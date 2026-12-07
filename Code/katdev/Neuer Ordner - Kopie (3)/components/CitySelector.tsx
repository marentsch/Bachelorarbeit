import { City } from '../types'

interface CitySelectorProps {
  cities: City[]
  onSelect: (city: City) => void
}

export default function CitySelector({ cities, onSelect }: CitySelectorProps) {
  return (
    <div className="mt-4">
      <h3 className="text-lg font-semibold text-white mb-3">Stadt auswählen:</h3>
      <div className="space-y-2">
        {cities.map((city) => (
          <button
            key={city.name}
            onClick={() => onSelect(city)}
            className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-left"
          >
            {city.name}, {city.country}
          </button>
        ))}
      </div>
    </div>
  )
}