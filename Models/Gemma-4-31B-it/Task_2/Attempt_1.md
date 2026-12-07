Hier ist die vollständige Umsetzung der Wetteranwendung gemäß deinen Anforderungen. 

Ich habe **Next.js (App Router)**, **TypeScript** und **Tailwind CSS** verwendet. Die Anwendung ist modular aufgebaut, responsiv und deckt alle funktionalen Anforderungen (Geocoding, Wetterdaten, Ladezustände, Fehlerhandling und Mehrfachauswahl von Städten) ab.

### Projektstruktur
```text
/
├── app/
│   ├── layout.tsx       # Root Layout
│   ├── page.tsx         # Hauptseite (Logik & UI)
│   └── globals.css      # Tailwind Styles
├── components/
│   ├── WeatherCard.tsx  # Darstellung der Wetterdaten
│   ├── CitySelector.tsx # Auswahl bei mehreren Treffern
│   └── SearchBar.tsx    # Eingabefeld & Button
└── types/
    └── weather.ts       # TypeScript Interfaces
```

### 1. Definition der Typen (`types/weather.ts`)
Zuerst definieren wir die Schnittstellen für die API-Antworten.

```typescript
export interface GeocodingResult {
  latitude: number;
  longitude: number;
  name: string;
  admin1?: string; // Bundesland/Region
  country: string;
}

export interface WeatherData {
  hourly: {
    time: string[];
    temperature_2m: number[];
    relative_humidity_2m: number[];
    precipitation_probability: number[];
    wind_speed_10m: number[];
    weather_code: number[];
  };
}

export interface WMOCode {
  [key: number]: { description: string; icon: string };
}

export const WMO_CODES: WMOCode = {
  0: { description: "Klarer Himmel", icon: "☀️" },
  1: { description: "Überwiegend klar", icon: "🌤️" },
  2: { description: "Teilweise bewölkt", icon: "⛅" },
  3: { description: "Bewölkt", icon: "☁️" },
  45: { description: "Nebel", icon: "🌫️" },
  51: { description: "Leichter Nieselregen", icon: "🌦️" },
  61: { description: "Leichter Regen", icon: "🌧️" },
  71: { description: "Leichter Schneefall", icon: "❄️" },
  80: { description: "Regenschauer", icon: "🚿" },
  95: { description: "Gewitter", icon: "⛈️" },
};
```

### 2. Die Hauptseite (`app/page.tsx`)
Hier findet die gesamte Logik für die API-Abfragen und das State-Management statt.

```tsx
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
```

### 3. Komponenten

#### `components/SearchBar.tsx`
```tsx
"use client";
import React, { useState } from 'react';

export default function SearchBar({ onSearch }: { onSearch: (val: string) => void }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) onSearch(input);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Stadt eingeben (z.B. Berlin)..."
        className="flex-1 p-3 rounded-lg border border-slate-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
      >
        Suche
      </button>
    </form>
  );
}
```

#### `components/CitySelector.tsx`
```tsx
import { GeocodingResult } from '@/types/weather';

export default function CitySelector({ cities, onSelect }: { cities: GeocodingResult[], onSelect: (c: GeocodingResult) => void }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4 text-slate-700">Mehrere Städte gefunden. Bitte wählen Sie eine aus:</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {cities.map((city, idx) => (
          <button
            key={idx}
            onClick={() => onSelect(city)}
            className="text-left p-3 border rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all text-slate-600"
          >
            <span className="font-medium">{city.name}</span>, {city.admin1}, {city.country}
          </button>
        ))}
      </div>
    </div>
  );
}
```

#### `components/WeatherCard.tsx`
Hier zeigen wir die Daten für die aktuelle Stunde an.

```tsx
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
```

### 4. Installation und Ausführung

Um die Anwendung lokal zu starten, befolge diese Schritte:

1. **Projekt erstellen:**
   ```bash
   npx create-next-app@latest weather-app --typescript --tailwind --eslint
   # Wähle: App Router (Yes), src directory (No), import alias (Yes - @/*)
   ```

2. **In das Verzeichnis wechseln:**
   ```bash
   cd weather-app
   ```

3. **Dateien erstellen:**
   Erstelle die oben genannten Ordner `types` und `components` und kopiere den Code in die jeweiligen Dateien.

4. **Anwendung starten:**
   ```bash
   npm run dev
   ```
   Die App ist nun unter `http://localhost:3000` erreichbar.

### Erläuterungen zur Umsetzung:
- **Fehlerbehandlung:** Durch `try-catch`-Blöcke und einen `error`-State wird verhindert, dass die App abstürzt. Fehlermeldungen werden benutzerfreundlich angezeigt.
- **Mehrfachauswahl:** Wenn die Geocoding-API mehr als ein Ergebnis liefert, wird die `CitySelector`-Komponente gerendert, bevor die Wetterdaten geladen werden.
- **Responsivität:** Dank Tailwind CSS (`grid-cols-1 sm:grid-cols-3` etc.) passt sich das Layout automatisch an mobile Geräte und Desktops an.
- **Next.js Standards:** Die Verwendung von `"use client"` an den Stellen, wo Interaktivität (useState, useEffect) benötigt wird, entspricht den Anforderungen des App Routers.

--- Performance ---
Modell: gemma-4-31B-it
Prompt-Tokens: 873
Generierte Tokens: 3171
Zeit: 194.69 Sekunden
Geschwindigkeit: 16.29 Tokens/Sekunde