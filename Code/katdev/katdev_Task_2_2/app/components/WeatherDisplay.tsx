interface WeatherDisplayProps {
  data: {
    time: string[];
    temperature_2m: number[];
    relative_humidity_2m: number[];
    precipitation_probability: number[];
    wind_speed_10m: number[];
    weather_code: number[];
  };
  location: {
    name: string;
    country: string;
  };
}

export default function WeatherDisplay({ data, location }: WeatherDisplayProps) {
  const currentData = {
    temperature: data.temperature_2m[0],
    humidity: data.relative_humidity_2m[0],
    precipitation: data.precipitation_probability[0],
    windSpeed: data.wind_speed_10m[0],
    weatherCode: data.weather_code[0],
  };

  const weatherDescription = getWeatherDescription(currentData.weatherCode);

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-6 md:p-8">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            {location.name}
          </h1>
          <p className="text-gray-600">{location.country}</p>
        </div>
        <div className="text-right">
          <p className="text-4xl font-bold text-blue-600">{currentData.temperature.toFixed(1)}°C</p>
          <p className="text-sm text-gray-500">{weatherDescription}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <h3 className="text-sm font-medium text-gray-600">Luftfeuchtigkeit</h3>
          <p className="text-lg font-semibold text-gray-800">{currentData.humidity}%</p>
        </div>

        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <h3 className="text-sm font-medium text-gray-600">Niederschlag</h3>
          <p className="text-lg font-semibold text-gray-800">{currentData.precipitation}%</p>
        </div>

        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <h3 className="text-sm font-medium text-gray-600">Windgeschwindigkeit</h3>
          <p className="text-lg font-semibold text-gray-800">{currentData.windSpeed.toFixed(1)} km/h</p>
        </div>

        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <h3 className="text-sm font-medium text-gray-600">Zeitzone</h3>
          <p className="text-lg font-semibold text-gray-800">Europe/Berlin</p>
        </div>
      </div>
    </div>
  );
}

function getWeatherDescription(weatherCode: number): string {
  const descriptions: { [key: number]: string } = {
    0: "Klar",
    1: "Wolkenlos",
    2: "Wenig bewölkt",
    3: "Leicht bewölkt",
    45: "Nebel",
    48: "Nebel mit Regen",
    51: "Leichter Regen",
    53: "Mittlerer Regen",
    55: "Starker Regen",
    56: "Leichter Schneeregen",
    57: "Starker Schneeregen",
    61: "Leichter Regen",
    63: "Mittlerer Regen",
    65: "Starker Regen",
    66: "Leichter Schneefall",
    67: "Starker Schneefall",
    71: "Leichter Schneefall",
    73: "Mittlerer Schneefall",
    75: "Starker Schneefall",
    77: "Schneegries",
    80: "Leichte Regenschauer",
    81: "Mittlere Regenschauer",
    82: "Starkregenschauer",
    85: "Leichte Schneeschauer",
    86: "Starke Schneeschauer",
    95: "Gewitter",
    96: "Gewitter mit leichtem Hagel",
    99: "Gewitter mit starkem Hagel",
  };

  return descriptions[weatherCode] || "Unbekanntes Wetter";
}