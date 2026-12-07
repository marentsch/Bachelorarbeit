import { GeocodingResult, WeatherData, WMO_CODES } from '@/types/weather';

export default function WeatherCard({ city, data }: { city: GeocodingResult, data: WeatherData }) {
  // Wir nehmen den ersten Eintrag des hourly-Arrays (aktuelle Stunde)
  const current = {
    temp: data.hourly.temperature_2m[0],
    humidity: data.hourly.relative_humidity_2m[0],
    precip: data.hourly.precipitation_probability[0],
    wind: data.hourly.wind_speed_10m[0],
    code: data.hourly.weather_code[0],
    time: data.hourly.time[0]
  };

  const weatherInfo = WMO_CODES[current.code] || { description: "Unbekannt", icon: "❓" };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in duration-300">
      <div className="bg-blue-600 p-6 text-white text-center">
        <h2 className="text-3xl font-bold">{city.name}, {city.country}</h2>
        <p className="text-blue-100">{new Date(current.time).toLocaleString('de-DE')}</p>
      </div>
      
      <div className="p-8">
        <div className="flex flex-col items-center mb-8">
          <span className="text-6xl mb-2">{weatherInfo.icon}</span>
          <span className="text-2xl font-medium text-slate-700">{weatherInfo.description}</span>
          <span className="text-5xl font-bold text-slate-900 mt-2">{current.temp}°C</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex flex-col items-center p-4 bg-slate-50 rounded-xl">
            <span className="text-slate-500 text-sm uppercase font-semibold">Luftfeuchtigkeit</span>
            <span className="text-xl font-bold text-slate-800">{current.humidity}%</span>
          </div>
          <div className="flex flex-col items-center p-4 bg-slate-50 rounded-xl">
            <span className="text-slate-500 text-sm uppercase font-semibold">Niederschlag</span>
            <span className="text-xl font-bold text-slate-800">{current.precip}%</span>
          </div>
          <div className="flex flex-col items-center p-4 bg-slate-50 rounded-xl">
            <span className="text-slate-500 text-sm uppercase font-semibold">Windgeschwindigkeit</span>
            <span className="text-xl font-bold text-slate-800">{current.wind} km/h</span>
          </div>
        </div>
      </div>
    </div>
  );
}