"use client";
import React, { useState } from 'react';
import { GeocodingResult, WeatherData, WMO_CODES } from '@/types/weather';
import SearchBar from '@/components/SearchBar';
import CitySelector from '@/components/CitySelector';
import WeatherCard from '@/components/WeatherCard';

export default function WeatherPage() {
  const [cityQuery, setCityQuery] = useState('');
  const [cities, setCities] = useState<GeocodingResult[]>([]);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<GeocodingResult | null>(null);

  const handleSearch = async (city: string) => {
    setLoading(true);
    setError(null);
    setWeather(null);
    setCities([]);
    setSelectedCity(null);

    try {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=10&language=en&format=json`);
      const geoData = await geoRes.json();

      if (!geoData.results) {
        throw new Error("Keine Städte mit diesem Namen gefunden.");
      }

      setCities(geoData.results);
      
      // Wenn nur eine Stadt gefunden wurde, direkt Wetter abrufen
      if (geoData.results.length === 1) {
        fetchWeather(geoData.results[0]);
      }
    } catch (err: any) {
      setError(err.message || "Ein Fehler ist aufgetreten.");
    } finally {
      setLoading(false);
    }
  };

  const fetchWeather = async (city: GeocodingResult) => {
    setLoading(true);
    setError(null);
    setSelectedCity(city);
    try {
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m&timezone=Europe%2FBerlin`
      );
      if (!weatherRes.ok) throw new Error("Wetterdaten konnten nicht geladen werden.");
      const weatherData = await weatherRes.json();
      setWeather(weatherData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl font-bold text-center text-slate-800 mb-8">Wetter App</h1>
        
        <SearchBar onSearch={handleSearch} />

        {loading && (
          <div className="text-center text-lg font-medium text-blue-600 animate-pulse">
            Lade Daten...
          </div>
        )}

        {error && (
          <div className="p-4 bg-red-100 text-red-700 rounded-lg border border-red-200 text-center">
            {error}
          </div>
        )}

        {cities.length > 1 && !weather && (
          <CitySelector cities={cities} onSelect={fetchWeather} />
        )}

        {weather && selectedCity && (
          <WeatherCard city={selectedCity} data={weather} />
        )}
      </div>
    </main>
  );
}