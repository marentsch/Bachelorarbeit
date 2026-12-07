Um die Anwendung zu entwickeln, gehen wir Schritt für Schritt vor. Zuerst initialisieren wir ein neues Next.js-Projekt. Dann erstellen wir die notwendigen Komponenten und implementieren die Logik zur Kommunikation mit den APIs.

### 1. Initialisiere das Next.js-Projekt

Öffne dein Terminal und führe den folgenden Befehl aus, um ein neues Next.js-Projekt zu erstellen:

```bash
npx create-next-app@latest weather-app --typescript --tailwindcss
```

Während der Installation wirst du einige Fragen gestellt. Du kannst die Standardoptionen akzeptieren. Nach Abschluss der Installation wechsle in das Projektverzeichnis:

```bash
cd weather-app
```

### 2. Erstelle die Grundstruktur der Anwendung

Erstelle eine neue Datei `components/SearchBar.tsx` für die Suchleiste und eine Datei `components/WeatherDisplay.tsx` für die Anzeige der Wetterdaten.

#### `components/SearchBar.tsx`

```tsx
import { useState } from 'react';

interface SearchBarProps {
  onSearch: (city: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [city, setCity] = useState('');

  const handleSearch = () => {
    if (city.trim()) {
      onSearch(city);
    }
  };

  return (
    <div className="flex items-center space-x-2">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
        className="p-2 border rounded"
      />
      <button
        onClick={handleSearch}
        className="p-2 bg-blue-500 text-white rounded"
      >
        Search
      </button>
    </div>
  );
}
```

#### `components/WeatherDisplay.tsx`

```tsx
import { useEffect, useState } from 'react';

interface WeatherData {
  temperature: number;
  humidity: number;
  precipitationProbability: number;
  windSpeed: number;
  description: string;
}

interface WeatherDisplayProps {
  city: string;
}

export default function WeatherDisplay({ city }: WeatherDisplayProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!city) return;

    const fetchCoordinates = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`
        );

        if (!response.ok) {
          throw new Error('City not found');
        }

        const data = await response.json();
        if (data.results.length === 0) {
          throw new Error('City not found');
        }

        const { latitude, longitude } = data.results[0];
        fetchWeather(latitude, longitude);
      } catch (err: any) {
        setError(err.message);
        setLoading(false);
      }
    };

    const fetchWeather = async (latitude: number, longitude: number) => {
      try {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m&timezone=Europe%2FBerlin`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch weather data');
        }

        const data = await response.json();
        const hourly = data.hourly;
        const currentHourIndex = new Date().getHours();

        const temperature = hourly.temperature_2m[currentHourIndex];
        const humidity = hourly.relative_humidity_2m[currentHourIndex];
        const precipitationProbability = hourly.precipitation_probability[currentHourIndex];
        const windSpeed = hourly.wind_speed_10m[currentHourIndex];
        const weatherCode = hourly.weather_code[currentHourIndex];

        let description = '';
        switch (weatherCode) {
          case 0:
            description = 'Clear sky';
            break;
          case 1:
            description = 'Mainly clear';
            break;
          case 2:
            description = 'Partly cloudy';
            break;
          // Add more cases as needed
          default:
            description = 'Unknown';
        }

        setWeather({
          temperature,
          humidity,
          precipitationProbability,
          windSpeed,
          description,
        });
        setLoading(false);
      } catch (err: any) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchCoordinates();
  }, [city]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    weather && (
      <div>
        <h2>Weather in {city}</h2>
        <p>Temperature: {weather.temperature}°C</p>
        <p>Humidity: {weather.humidity}%</p>
        <p>Precipitation Probability: {weather.precipitationProbability}%</p>
        <p>Wind Speed: {weather.windSpeed} m/s</p>
        <p>Description: {weather.description}</p>
      </div>
    )
  );
}
```

### 3. Aktualisiere die Seite `pages/index.tsx`

```tsx
import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import WeatherDisplay from '../components/WeatherDisplay';

export default function Home() {
  const [city, setCity] = useState('');

  const handleSearch = (city: string) => {
    setCity(city);
  };

  return (
    <div className="flex flex-col items-center p-4">
      <h1 className="text-2xl font-bold mb-4">Weather App</h1>
      <SearchBar onSearch={handleSearch} />
      <WeatherDisplay city={city} />
    </div>
  );
}
```

### 4. Teste die Anwendung

Starte die Anwendung mit:

```bash
npm run dev
```

Öffne deinen Browser und gehe zu `http://localhost:3000`. Du solltest die Suchleiste sehen und die Möglichkeit haben, einen Städtenamen einzugeben und die Wetterdaten anzuzeigen.

### 5. Füge zusätzliche Features hinzu

- **Responsives Design:** Pass das Layout an, um es auf verschiedenen Geräten gut aussehen zu lassen. Du kannst Tailwind CSS-Klassen verwenden, um das Design responsiv zu gestalten.
- **Mehrere Städte:** Erweitere die Anwendung, um mehrere Städte zu speichern und zu vergleichen.
- **Stundenweise Vorhersage:** Zeige stundenweise Vorhersagen an, anstatt nur die aktuellen Bedingungen.

Mit diesen Schritten hast du eine funktionsfähige Wetteranwendung mit Next.js und React erstellt.

--- Performance ---
Modell: Skywork-SWE-32B
Prompt-Tokens: 951
Generierte Tokens: 1550
Zeit: 78.63 Sekunden
Geschwindigkeit: 19.71 Tokens/Sekunde