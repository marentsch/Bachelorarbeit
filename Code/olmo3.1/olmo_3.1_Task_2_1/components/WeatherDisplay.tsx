import { useEffect, useState } from "react";
import Loader from "./Loader";
import Error from "./Error";

type WeatherData = {
  temperature_2m: number;
  relative_humidity_2m: number;
  precipitation_probability: number;
  wind_speed_10m: number;
  weather_code: number;
  weather_description: string;
};

type Props = {
  city: string;
  weather: WeatherData | null;
  isLoading: boolean;
  error?: string;
};

const WEATHER_CODE_MAP = {
  0: "Sonnig",
  1: "Teilweise bewölkt",
  2: "Bewölkt",
  3: "Leicht bewölkt",
  4: "Überwölkt",
  5: "Gewölbt",
  6: "Schneischnei",
  7: "Schnee",
  8: "Niederschlag",
  9: "Regen",
  10: "Starkregen",
  11: "Gewitter",
  12: "Starkgewitter",
  13: "Eiszima",
  14: "Schneesturm",
  15: "Starker Wind",
  16: "Tropfen",
  17: "Tropfendreg",
  18: "Leichter Schnee",
  19: "Schneeschauer",
  20: "Schlecht",
  21: "Sehr schlecht",
};

export default function WeatherDisplay({
  city,
  weather,
  isLoading,
  error,
}: Props) {
  if (isLoading) return <Loader />;
  if (error) return <Error message={error} />;
  if (!weather) return <div className="text-gray-500 text-sm">Keine Wetterdaten verfügbar.</div>;

  const tempC = Math.round(weather.temperature_2m);
  const humidity = Math.round(weather.relative_humidity_2m);
  const precipProb = Math.round(weather.precipitation_probability);
  const windSpeedKmh = Math.round(weather.wind_speed_10m * 3.6); // m/s → km/h
  const weatherDesc = WEATHER_CODE_MAP[weather.weather_code] || "Unbekannt";

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">{city}</h2>
      <div className="mb-2 text-lg font-semibold text-gray-700">
        {weatherDesc} ({weather.weather_code})
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="p-3 rounded bg-gray-50 text-gray-700">
          <span>🌡️ Temperatur:</span>
          <span className="text-green-700">{tempC} °C</span>
        </div>
        <div className="p-3 rounded bg-gray-50 text-gray-700">
          <span>🌫️ Niederschlagwahrscheinlichkeit:</span>
          <span className="text-blue-700">{precipProb}%</span>
        </div>
        <div className="p-3 rounded bg-gray-50 text-gray-700">
          <span>💨 Windgeschwindigkeit:</span>
          <span className="text-indigo-700">{windSpeedKmh} km/h</span>
        </div>
        <div className="p-3 rounded bg-gray-50 text-gray-700">
          <span>💧 Luftfeuchtigkeit:</span>
          <span className="text-crimson-700">{humidity}%</span>
        </div>
      </div>

      <div className="text-sm text-gray-500 mt-4">
        <b>Beschreibung:</b> {weatherDesc}
      </div>
    </div>
  );
}