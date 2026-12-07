import React from "react";

type WeatherProps = {
  city?: CityResult;
  weatherData?: WeatherDataHourly[];
  error?: string;
  loading?: boolean;
};

export default function WeatherDisplay({ city, weatherData, error = "", loading = false }: WeatherProps) {
  if (!city) return <div className="text-gray-500 mt-6">Keine Stadt ausgewählt.</div>;

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg mx-auto max-w-md">
      <h2 className="text-2xl font-bold text-center mb-6">{city.name}, {city.country || ""}</h2>
      {loading && <div className="text-gray-600 text-center mt-4">{error || "Wetterdaten werden geladen..."}</div>}
      {error && <div className="text-red-600 text-sm text-center mt-3">{error}</div>}
      {!loading && weatherData && (
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
          <div className="p-4 bg-gray-50 rounded">
            <h3 className="text-lg font-semibold mb-2">Kurze Beschreibung</h3>
            <div className="text-gray-700 mb-2">
              {/* Wettercode zu Beschreibung mappen */}
              const weatherMap = {
                800: "Sonnig",
                801: "Teilweise bewölkt",
                802: "Bewölkt",
                803: "Leicht bewölkt",
                900: "Einfach bewölkt",
                901: "Stark bewölkt",
                902: "Überwölbt",
                903: "Gestört",
                904: "Schneidend",
                905: "Niederschlag",
                906: "Starkregnerisch",
                907: "Schneestürmisch",
                908: "Gestört",
                950: "Schneefall",
                951: "Leichter Schneefall",
                952: "Schneeschauer",
              };
              const code = weatherData[0]?.weather_code || 0;
              const desc = weatherMap[code] || "Unbekannt";
              return <p className="text-sm text-gray-600 mb-1">{desc}</p>;
            }
            <div className="flex items-baseline gap-2 mb-2">
              <span>
                <strong>Temperatur:</strong>
                {weatherData[0]?.temperature_2m || "–"}
                <span className="text-blue-500">°C</span>
              </span>
              <span>
                <strong>Luftfeuchtigkeit:</strong>
                {weatherData[0]?.relative_humidity_2m || "–"} %
              </span>
              <span>
                <strong>Niederschlagswahrscheinlichkeit:</strong>
                {weatherData[0]?.precipitation_probability || "–"} %
              </span>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span>
                <strong>Windgeschwindigkeit:</strong>
                {weatherData[0]?.wind_speed_10m || "–"}
                <span className="text-blue-500">m/s</span>
              </span>
            </div>
          </div>
          {/* Stündliche Werte in einer Tabelle */}
          <div className="p-4 bg-gray-100 rounded">
            <h3 className="text-lg font-semibold mb-2">Stündliche Werte</h3>
            <table className="min-w-full border border-gray-300 divide-y divide-gray-100">
              <thead>
                <tr>
                  <th>Stunde</th>
                  <th>Temperatur (°C)</th>
                  <th>Luftfeuchtigkeit (%)</th>
                  <th>Niederschlag (%)</th>
                  <th>Wind (m/s)</th>
                </tr>
              </thead>
              <tbody>
                {weatherData.map((hour, idx) => (
                  <tr key={idx}>
                    <td className="px-2">{new Date(hour.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                    <td>{hour.temperature_2m || "–"}</td>
                    <td>{hour.relative_humidity_2m || "–"}</td>
                    <td>{hour.precipitation_probability || "–"}</td>
                    <td>{hour.wind_speed_10m || "–"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}