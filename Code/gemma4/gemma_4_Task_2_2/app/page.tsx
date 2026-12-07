"use client";

import React, { useState } from 'react';
import { GeocodingResponse, GeocodingResult, WeatherData } from '@/types/weather';
import { getWeatherDescription } from '@/lib/weatherHelpers';

export default function WeatherPage() {
  const [cityInput, setCityInput] = useState('');
  const [locations, setLocations] = useState<GeocodingResult[]>([]);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);

  // 1. Geocoding API: Stadt suchen
  const searchCity = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!cityInput.trim()) return;

    setLoading(true);
    setError(null);
    setWeather(null);
    setLocations([]);
    setSelectedCity(null);

    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityInput)}&count=10&language=en&format=json`
      );
      const data: GeocodingResponse = await response.json();

      if (!data.results || data.results.length === 0) {
        throw new Error("Keine Städte mit diesem Namen gefunden.");
      }

      setLocations(data.results);
      // Wenn nur eine Stadt gefunden wurde, direkt laden
      if (data.results.length === 1) {
        fetchWeather(data.results[0]);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 2. Weather API: Daten basierend auf Koordinaten abrufen
  const fetchWeather = async (city: GeocodingResult) => {
    setLoading(true);
    setError(null);
    setSelectedCity(`${city.name}, ${city.country}`);

    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m&timezone=Europe%2FBerlin`;
      const response = await fetch(url);
      if (!response.ok) throw new Error("Wetterdaten konnten nicht geladen werden.");
      const data: WeatherData = await response.json();
      setWeather(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Aktuelle Stunde ermitteln
  const currentHour = new Date().getHours();
  const currentData = weather ? {
    temp: weather.hourly.temperature_2m[currentHour],
    humidity: weather.hourly.relative_humidity_2m[currentHour],
    precip: weather.hourly.precipitation_probability[currentHour],
    wind: weather.hourly.wind_speed_10m[currentHour],
    desc: getWeatherDescription(weather.hourly.weather_code[currentHour]),
  } : null;

  return (
    <main className="min-h-screen bg-slate-100 p-4 md:p-8 font-sans">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-slate-800 mb-8">
          Wetter-Checker ☀️
        </h1>

        {/* Suchbereich */}
        <form onSubmit={searchCity} className="flex gap-2 mb-6">
          <input
            type="text"
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            placeholder="Stadt eingeben (z.B. Berlin)..."
            className="flex-1 p-3 rounded-lg border border-slate-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-blue-300"
          >
            {loading ? 'Lädt...' : 'Suchen'}
          </button>
        </form>

        {/* Fehlermeldungen */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {/* Stadt-Auswahl (wenn mehrere gefunden wurden) */}
        {locations.length > 1 && (
          <div className="bg-white p-4 rounded-lg shadow mb-6 border border-slate-200">
            <p className="text-sm font-semibold mb-3 text-slate-600">Mehrere Orte gefunden. Bitte wählen Sie einen aus:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {locations.map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => fetchWeather(loc)}
                  className="text-left p-2 text-sm hover:bg-blue-50 border rounded transition-colors text-slate-700"
                >
                  {loc.name}, {loc.admin1 ? `${loc.admin1}, ` : ''}{loc.country}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Wetter-Anzeige */}
        {currentData && selectedCity && (
          <div className="bg-white p-6 md:p-10 rounded-2xl shadow-xl border border-slate-200 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-slate-800">{selectedCity}</h2>
              <p className="text-xl text-blue-600 font-medium mt-2">{currentData.desc}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <WeatherCard label="Temperatur" value={`${currentData.temp}°C`} icon="🌡️" />
              <WeatherCard label="Luftfeuchtigkeit" value={`${currentData.humidity}%`} icon="💧" />
              <WeatherCard label="Regenrisiko" value={`${currentData.precip}%`} icon="🌧️" />
              <WeatherCard label="Windspeed" value={`${currentData.wind} km/h`} icon="💨" />
            </div>
          </div>
        )}

        {/* Ladezustand (nur wenn keine Daten vorhanden sind) */}
        {loading && !currentData && (
          <div className="text-center py-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-slate-600">Rufe Wetterdaten ab...</p>
          </div>
        )}
      </div>
    </main>
  );
}

// Hilfskomponente für die Daten-Kacheln
function WeatherCard({ label, value, icon }: { label: string, value: string, icon: string }) {
  return (
    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center flex flex-col items-center justify-center">
      <span className="text-2xl mb-2">{icon}</span>
      <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">{label}</span>
      <span className="text-lg font-semibold text-slate-800">{value}</span>
    </div>
  );
}