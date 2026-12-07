// app/page.tsx
import { useEffect, useState } from "react";
import { useWeatherQuery } from "../lib/weatherClient";
import { useState as useS } from "react";

export default function Home() {
  const { data, isLoading, error, cities, selectCity } = useWeatherQuery<typeof data>();
  // Zustand für ausgewählte Stadt, wenn mehrere Treffer
  const [selectedCityIndex, setSelectedCityIndex] = useS<number | null>(null);

  // Wenn mehrere Städten gefunden, UI zur Auswahl anzeigen
  const citySelectionVisible = cities.length > 1;

  useEffect(() => {
    // Wenn ein City ausgewählt wurde, neu laden
    if (selectedCityIndex != null && cities[selectedCityIndex]) {
      selectCity(cities[selectedCityIndex]);
      setSelectedCityIndex(null); // nach neuem Laden neu auswählen
    }
  }, [selectedCityIndex, cities, selectCity]);

  const cityInputValue = React.useMemo(() => {
    // Wenn schon gesucht wurde, letzte Eingabe wiederholen
    if (data && data.location) {
      return data.location.name;
    }
    return "";
  }, [data?.location?.name]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setSelectedCityIndex(null); // bei neuem Suchen neu auswählen
    // Ladezustand wird von useWeatherQuery automatisch gehandhabt
  };

  const citySelectOptions = cities.map((city, idx) => (
    <option key={idx} value={idx}>
      {city.name} ({city.latitude}, {city.longitude})
    </option>
  ));

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-50 p-8">
      <div className="max-w-md mx-auto p-12 md:p-20 bg-white rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6">Wetter-App</h1>

        <form
          className="mb-8"
          onSubmit={handleSearch}
          autoComplete="off"
        >
          <div className="mb-3 flex items-center space-x-2">
            <input
              type="text"
              name="city"
              placeholder="Stadtname eingeben"
              value={cityInputValue}
              className="w-2/3 px-3 py-2 border border-gray-300 rounded"
              disabled={isLoading || error}
              autoFocus
            />
            <button
              type="submit"
              disabled={isLoading || error || !cityInputValue.trim()}
              className="w-1/3 px-4 py-2 bg-blue-500 text-white rounded focus:outline-none"
            >
              {isLoading ? "Laden..." : "Suchen"}
            </button>
          </div>

          {citySelectionVisible && (
            <div className="mb-4 flex justify-center">
              <label
                htmlFor="city-select"
                className="block mb-2 text-sm font-medium text-gray-600"
              >
                Mehrere Städte gefunden:
              </label>
              <select
                id="city-select"
                disabled={isLoading || error}
                onChange={(e) => {
                  const idx = Number(e.target.value);
                  if (!isNaN(idx) && idx >= 0 && idx < cities.length) {
                    setSelectedCityIndex(idx);
                  }
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded"
              >
                {citySelectOptions}
              </select>
            </div>
          )}
        </form>

        {error && (
          <div className="mt-4 text-red-600 text-xs">
            {error}
          </div>
        )}

        {isLoading && (
          <div className="mt-4 flex items-center justify-center">
            <span className="spin border-2 border-gray-400 h-6 w-6 rounded-full"></span>
            <span className="text-sm font-semibold text-gray-400">Lade Wetterdaten...</span>
          </div>
        )}

        {data && (
          <div className="mb-8 border-t px-0 border-gray-200">
            <h2 className="mb-2 text-lg font-bold text-gray-800">
              Wetter für {data.location.name} (
                {data.location.latitude}, {data.location.longitude}
              )
            </h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              <div>
                <strong>Temperatur</strong>
                <div className="flex items-center">
                  <span className="text-lg font-bold text-blue-500">
                    {`${Math.round(data.data.hourly[0].temperature)}°C`}
                  </span>
                  <div className="flex items-center space-x-1">
                    {data.data.hourly.map((h, i) => (
                      <span
                        key={i}
                        className={`text-xs text-gray-400 ${
                          i === 0 ? "text-blue-500" : ""
                        }`}
                      >
                        {`${Math.round(h.temperature)}°C`}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <strong>Luftfeuchtigkeit</strong>
                <div className="flex items-center">
                  <span className="text-lg font-bold text-green-500">
                    {`${data.data.hourly[0].humidity}%`}
                  </span>
                  <div className="flex items-center space-x-1">
                    {data.data.hourly.map((h) => (
                      <span
                        key={h}
                        className="text-xs text-gray-400"
                      >
                        {`${h.humidity}%`}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <strong>Niederschlagswahrscheinlichkeit</strong>
                <div className="flex items-center">
                  <span className="text-lg font-bold text-blue-500">
                    {`${data.data.hourly[0].precipitationProbability}%`}
                  </span>
                  <div className="flex items-center space-x-1">
                    {data.data.hourly.map((h) => (
                      <span
                        key={h}
                        className="text-xs text-gray-400"
                      >
                        {`${h.precipitationProbability}%`}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <strong>Windgeschwindigkeit</strong>
                <div className="flex items-center">
                  <span className="text-lg font-bold text-orange-500">
                    {`${data.data.hourly[0].windSpeed} m/s`}
                  </span>
                  <div className="flex items-center space-x-1">
                    {data.data.hourly.map((h) => (
                      <span
                        key={h}
                        className="text-xs text-gray-400"
                      >
                        {`${h.windSpeed} m/s`}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <strong>Beschreibung</strong>
                <p className="text-lg text-gray-600">{data.weather_description}</p>
              </div>
              <div>
                <strong>Wetter-Code</strong>
                <small className="text-gray-400">{data.data.hourly[0].weatherCode}</small>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Spin-Animation für Ladeindikator (in App oder global)
function Spin() {
  const [angle, setAngle] = React.useState(0);
  React.useEffect(() => {
    const interval = setInterval(() => {
      setAngle((a) => (a + 36) % 360);
    }, 100);
    return () => clearInterval(interval);
  }, []);
  return (
    <div
      style={{
        width: 12,
        height: 12,
        border: "2px solid #444",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
        // Overwrite mit JS
      }}
    >
      <div
        style={{
          width: 6,
          height: 6,
          border-radius: 50%,
          background: "currentColor",
          transform: `rotate(${angle}deg) translate(-50%, -50%)`,
        }}
      />
    </div>
  );
}
// Die Animation wird im CSS nicht verwendet, also direkt im JS gesteuert

// Füge Spin-Funktion im Home-Component ein:
// (Besser im Home-Component direkt als React-Komponente einbauen)
// Oder im globalen CSS eine @keyframes erstellen und dann:
// <div className="spin border-2 border-gray-400 h-6 w-6 rounded-full animate-spin"></div>
// Hier bleibt es für simplicity im JS.