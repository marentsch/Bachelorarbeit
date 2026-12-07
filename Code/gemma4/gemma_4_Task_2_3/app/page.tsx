"use client";

import React, { useState } from 'react';
import { GeocodingResponse, GeocodingResult, WeatherData } from '@/types/weather';
import { getWeatherDescription } from '@/utils/weatherHelpers';

export default function WeatherPage() {
  const [cityInput, setCityInput] = useState('');
  const [cities, setCities] = useState<GeocodingResult[]>([]);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [selectedCity, setSelectedCity] = useState<GeocodingResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchCity = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!cityInput.trim()) return;

    setLoading(true);
    setError('');
    setCities([]);
    setWeather(null);
    setSelectedCity(null);

    try {
      const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityInput)}&count=10&language=en&format=json`);
      const data: GeocodingResponse = await res.json();

      if (!data.results || data.results.length === 0) {
        throw new Error("Keine Städte mit diesem Namen gefunden.");
      }

      setCities(data.results);
      // Wenn nur eine Stadt gefunden wurde, wähle sie direkt aus
      if (data.results.length === 1) {
        fetchWeather(data.results[0]);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeather = async (city: GeocodingResult) => {
    setLoading(true);
    setError('');
    setSelectedCity(city);
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m&timezone=Europe%2FBerlin`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Wetterdaten konnten nicht geladen werden.");
      const data: WeatherData = await res.json();
      setWeather(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-8 text-slate-900 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-blue-600">Wetter-Explorer</h1>

        {/* Search Section */}
        <form onSubmit={searchCity} className="flex gap-2 mb-8">
          <input
            type="text"
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            placeholder="Stadt eingeben (z.B. Berlin)..."
            className="flex-1 p-3 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <button 
            type="submit" 
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-blue-300"
          >
            {loading ? 'Lädt...' : 'Suchen'}
          </button>
        </form>

        {/* Error Message */}
        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">{error}</div>}

        {/* City Selection List */}
        {cities.length > 1 && (
          <div className="mb-8 bg-white p-4 rounded-lg shadow">
            <p className="text-sm text-slate-500 mb-3">Mehrere Städte gefunden. Bitte wählen Sie eine aus:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {cities.map((city, index) => (
                <button
                  key={index}
                  onClick={() => fetchWeather(city)}
                  className="text-left p-2 hover:bg-blue-50 border rounded transition-colors"
                >
                  {city.name}, {city.admin1 ? `${city.admin1}, ` : ''}{city.country}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Weather Display */}
        {weather && selectedCity && !loading && (
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold">{selectedCity.name}, {selectedCity.country}</h2>
              <p className="text-slate-500">Aktuelle Vorhersage (Stündlich)</p>
            </div>

            {/* Current Hour (First index of hourly array) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <WeatherCard label="Temperatur" value={`${weather.hourly.temperature_2m[0]}°C`} />
              <WeatherCard label="Luftfeuchtigkeit" value={`${weather.hourly.relative_humidity_2m[0]}%`} />
              <WeatherCard label="Niederschlag" value={`${weather.hourly.precipitation_probability[0]}%`} />
              <WeatherCard label="Windgeschwindigkeit" value={`${weather.hourly.wind_speed_10m[0]} km/h`} />
            </div>

            <div className="text-center p-4 bg-blue-50 rounded-xl mb-8">
              <span className="text-lg font-medium text-blue-800">
                Beschreibung: {getWeatherDescription(weather.hourly.weather_code[0])}
              </span>
            </div>

            {/* Hourly Timeline */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b text-slate-400 text-sm">
                    <th className="p-2">Zeit</th>
                    <th className="p-2">Temp</th>
                    <th className="p-2">Feucht.</th>
                    <th className="p-2">Regen</th>
                    <th className="p-2">Wind</th>
                  </tr>
                </thead>
                <tbody>
                  {weather.hourly.time.slice(0, 24).map((time, i) => (
                    <tr key={time} className="border-b last:border-0 hover:bg-slate-50 transition-colors">
                      <td className="p-2 text-sm">{time.split('T')[1]}</td>
                      <td className="p-2 text-sm font-semibold">{weather.hourly.temperature_2m[i]}°C</td>
                      <td className="p-2 text-sm">{weather.hourly.relative_humidity_2m[i]}%</td>
                      <td className="p-2 text-sm">{weather.hourly.precipitation_probability[i]}%</td>
                      <td className="p-2 text-sm">{weather.hourly.wind_speed_10m[i]} km/h</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

function WeatherCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 bg-slate-50 rounded-lg text-center border border-slate-200">
      <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">{label}</p>
      <p className="text-xl font-bold text-slate-800">{value}</p>
    </div>
  );
}