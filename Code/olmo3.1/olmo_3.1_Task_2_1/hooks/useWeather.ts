import { useState, useEffect } from "react";
import axios from "axios";

// API Endpunkte
const GEOCODING_API = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_API = "https://api.open-meteo.com/v1/forecast";

type GeocodeResult = {
  data: { name: string; latitude: number; longitude: number };
}[];

interface WeatherResponse {
  hourly: {
    temperature_2m: number[];
    relative_humidity_2m: number[];
    precipitation_probability: number[];
    wind_speed_10m: number[];
    weather_code: number[];
  };
  timezone: string;
}

export type WeatherData = {
  temperature_2m: number;
  relative_humidity_2m: number;
  precipitation_probability: number;
  wind_speed_10m: number;
  weather_code: number;
  weather_description: string;
};

export function useWeather(city: string) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!city) {
      setWeather(null);
      setError(null);
      return;
    }
    setIsLoading(true);
    setError(null);

    const fetchWeather = async () => {
      // 1. Geocoding
      try {
        const georesponse = await axios.get<GEOCODING_API_RESPONSE>(
          GEOCODING_API,
          {
            params: {
              name: city,
              count: 10,
              language: "en",
              format: "json",
            },
          },
          { timeout: 8000 }
        );
        if (!georesponse.data || georesponse.data.length === 0) {
          throw new Error("Keine Stadt gefunden.");
        }
        const { latitude, longitude } = georesponse.data[0].geometry; // Korrektur: Open-Meteo gibt 'geometry' mit 'lat', 'lon'
        // Falls 'geometry' nicht vorhanden, dann direct aus 'data[0]'
        if (!latitude || !longitude) {
          const { lat, lon } = georesponse.data[0];
          latitude = lat as number;
          longitude = lon as number;
        }
      } catch (e) {
        setError("Fehler beim Suchen der Stadt.");
        setIsLoading(false);
        return;
      }

      // 2. Wetterabfrage (Timezone bleibt Europe/Berlin)
      try {
        const response = await axios.get<WeatherResponse>(
          WEATHER_API,
          {
            params: {
              latitude,
              longitude,
              hourly:
                "temperature_2m,relative_humidity_2m,precipitation_probability,wind_speed_10m,weather_code",
              timezone: "Europe/Berlin", // bleibt konstant
            },
            timeout: 10000,
          }
        );
        if (!response.data.hourly) {
          throw new Error("Keine Wetterdaten erhalten.");
        }
        // Hole aktuelle Stunde (index 0)
        const now = response.data.hourly[0];
        const weatherDesc = (WEATHER_CODE_MAP as any)[now.weather_code] || "Unbekannt";

        setWeather({
          temperature_2m: now.temperature_2m,
          relative_humidity_2m: now.relative_humidity_2m,
          precipitation_probability: now.precipitation_probability,
          wind_speed_10m: now.wind_speed_10m,
          weather_code: now.weather_code,
          weather_description: weatherDesc,
        });
      } catch (err) {
        setError("Fehler beim Abruf der Wetterdaten.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  return { weather, isLoading, error };
}

// Hilfs-Map für Wettercodes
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