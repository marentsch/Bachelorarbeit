import { GeocodingResult } from '@/types/weather';

export default function CitySelector({ cities, onSelect }: { cities: GeocodingResult[], onSelect: (c: GeocodingResult) => void }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4 text-slate-700">Mehrere Städte gefunden. Bitte wählen Sie eine aus:</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {cities.map((city, idx) => (
          <button
            key={idx}
            onClick={() => onSelect(city)}
            className="text-left p-3 border rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all text-slate-600"
          >
            <span className="font-medium">{city.name}</span>, {city.admin1}, {city.country}
          </button>
        ))}
      </div>
    </div>
  );
}