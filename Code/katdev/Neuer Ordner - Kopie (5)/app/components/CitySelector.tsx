import { Location } from '../utils/api'

interface CitySelectorProps {
  cities: Location[]
  onSelect: (city: Location) => void
}

export default function CitySelector({ cities, onSelect }: CitySelectorProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
      <h3 className="text-lg font-semibold text-gray-700 mb-3">Wähle eine Stadt:</h3>
      <ul className="space-y-2">
        {cities.map((city, index) => (
          <li
            key={index}
            onClick={() => onSelect(city)}
            className="px-4 py-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-blue-50 transition flex justify-between items-center"
          >
            <span className="font-medium">{city.name}</span>
            <span className="text-sm text-gray-500">{city.country}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}