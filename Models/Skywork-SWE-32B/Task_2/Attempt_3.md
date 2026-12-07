Um eine Wetteranwendung mit Next.js und TypeScript zu entwickeln, die die oben genannten Anforderungen erfüllt, können wir uns an folgenden Schritten orientieren:

### 1. **Projekt Setup**
Zuerst legen wir das Grundgerüst des Projekts mit Next.js und TypeScript an.

```bash
npx create-next-app@latest weather-app --typescript
cd weather-app
```

### 2. **Dependencies Installieren**
Wir installieren Tailwind CSS für die Gestaltung und eventuelle zusätzliche Bibliotheken, die wir benötigen.

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 3. **Tailwind CSS Konfiguration**
Passen Sie `tailwind.config.js` an, um die notwendigen Styles einzubinden.

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

In `styles/globals.css` fügen wir die Basisanweisungen für Tailwind ein:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 4. **API Services erstellen**
Erstellen Sie einen Ordner `services` und fügen Sie zwei Dateien hinzu: `geocodingService.ts` und `weatherService.ts`.

#### `geocodingService.ts`
Dieses Modul wird die Geocoding API aufrufen, um Koordinaten für einen gegebenen Städtenamen zu erhalten.

```typescript
export const fetchCoordinates = async (cityName: string) => {
  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=10&language=en&format=json`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching coordinates:", error);
    throw error;
  }
};
```

#### `weatherService.ts`
Dieses Modul ruft die Wetterdaten basierend auf den Koordinaten ab.

```typescript
export const fetchWeatherData = async (latitude: number, longitude: number) => {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m&timezone=Europe%2FBerlin`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch weather data");
    }

    const data = await response.json();
    return data.hourly;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw error;
  }
};
```

### 5. **Komponenten erstellen**
Erstellen Sie einen Ordner `components` und fügen Sie darin die folgenden Dateien hinzu: `SearchBar.tsx`, `WeatherCard.tsx`, `LoadingSpinner.tsx`, und `ErrorAlert.tsx`.

#### `SearchBar.tsx`
Diese Komponente bietet ein Eingabefeld und einen Suchbutton.

```typescript
import { useState } from "react";

interface SearchBarProps {
  onSearch: (city: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [city, setCity] = useState("");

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
        className="bg-blue-500 text-white p-2 rounded"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;
```

#### `WeatherCard.tsx`
Diese Komponente zeigt die Wetterdaten an.

```typescript
interface WeatherCardProps {
  temperature: number;
  humidity: number;
  precipitationProbability: number;
  windSpeed: number;
  description: string;
}

const WeatherCard: React.FC<WeatherCardProps> = ({
  temperature,
  humidity,
  precipitationProbability,
  windSpeed,
  description,
}) => {
  return (
    <div className="bg-white p-4 rounded shadow-md">
      <h2 className="text-xl font-bold">Weather Details</h2>
      <p>Temperature: {temperature}°C</p>
      <p>Humidity: {humidity}%</p>
      <p>Precipitation Probability: {precipitationProbability}%</p>
      <p>Wind Speed: {windSpeed} m/s</p>
      <p>Description: {description}</p>
    </div>
  );
};

export default WeatherCard;
```

#### `LoadingSpinner.tsx`
Diese Komponente zeigt einen Ladezustand an.

```typescript
const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900"></div>
    </div>
  );
};

export default LoadingSpinner;
```

#### `ErrorAlert.tsx`
Diese Komponente zeigt Fehlermeldungen an.

```typescript
interface ErrorAlertProps {
  message: string;
}

const ErrorAlert: React.FC<ErrorAlertProps> = ({ message }) => {
  return (
    <div className="bg-red-100 border-red-400 text-red-700 p-4 rounded relative" role="alert">
      <span className="block sm:inline">{message}</span>
    </div>
  );
};

export default ErrorAlert;
```

### 6. **Main App Component**
Bearbeiten Sie die `page.tsx` im `app` Ordner, um die Logik für die API-Aufrufe und die Anzeige der Daten zu implementieren.

```typescript
import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import WeatherCard from "@/components/WeatherCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorAlert from "@/components/ErrorAlert";
import { fetchCoordinates, fetchWeatherData } from "@/services/geocodingService";

const Home = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [weatherData, setWeatherData] = useState(null);

  const handleSearch = async (city: string) => {
    setLoading(true);
    setError("");

    try {
      const results = await fetchCoordinates(city);

      if (results.length === 0) {
        throw new Error("No cities found with that name");
      }

      // If multiple cities are found, select the first one for simplicity
      const { latitude, longitude } = results[0];

      const data = await fetchWeatherData(latitude, longitude);

      // Extracting the first hour's data as an example
      const hourlyData = data[0];
      setWeatherData({
        temperature: hourlyData.temperature_2m,
        humidity: hourlyData.relative_humidity_2m,
        precipitationProbability: hourlyData.precipitation_probability,
        windSpeed: hourlyData.wind_speed_10m,
        description: "Sunny", // Placeholder, replace with actual description mapping
      });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="p-4 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Weather App</h1>
      <SearchBar onSearch={handleSearch} />
      {loading && <LoadingSpinner />}
      {error && <ErrorAlert message={error} />}
      {weatherData && (
        <WeatherCard
          temperature={weatherData.temperature}
          humidity={weatherData.humidity}
          precipitationProbability={weatherData.precipitationProbability}
          windSpeed={weatherData.windSpeed}
          description={weatherData.description}
        />
      )}
    </main>
  );
};

export default Home;
```

### 7. **Styling**
Verwenden Sie Tailwind CSS Klassen, um Ihre Komponenten zu gestalten. Die oben genannten Komponenten enthalten bereits einige grundlegende Stile.

### 8. **Testen**
Starten Sie die Anwendung, um sicherzustellen, dass alles korrekt funktioniert.

```bash
npm run dev
```

Navigieren Sie zu `http://localhost:3000`, um die Anwendung zu testen. Geben Sie verschiedene Städtenamen ein und überprüfen Sie, ob die Wetterdaten korrekt abgerufen und angezeigt werden.

### 9. **Fehlerbehandlung und Verbesserungen**
- **Fehlerbehandlung:** Stellen Sie sicher, dass die Anwendung fehlerhafte Eingaben und API-Fehler ordnungsgemäß behandelt.
- **Verbesserungen:** Erweitern Sie die Anwendung, um mehrere Stunden von Wetterdaten anzuzeigen oder eine Dropdown-Auswahl für mehrere gefundene Städte hinzuzufügen.

Mit diesen Schritten sollten Sie eine funktionsfähige Wetteranwendung erstellen können, die den Anforderungen entspricht.

--- Performance ---
Modell: Skywork-SWE-32B
Prompt-Tokens: 951
Generierte Tokens: 2133
Zeit: 108.41 Sekunden
Geschwindigkeit: 19.68 Tokens/Sekunde