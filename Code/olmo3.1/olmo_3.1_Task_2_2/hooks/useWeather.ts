import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import axios from "axios";

// Singleton-QueryClient (in next.config.js oder app/_app.tsx einbinden)
const queryClient = new QueryClient({
  staleTime: Infinity,
  retry: 3,
});

export function useWeather(city: CityResult | null) {
  const [weatherData, setWeatherData] = useState<WeatherDataHourly[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // City kann null sein, wenn nichts ausgewählt
  useEffect(() => {
    if (!city) {
      setWeatherData([]);
      setError("");
      setLoading(false);
      return;
    }
    // Parameter für Open-Meteo Forecast API
    const {
      latitude: lat,
      longitude: lon,
      name,
    } = city;
    setLoading(true);
    setError("");
    setWeatherData([]);

    useQuery(
      [`weather-${lat}-${lon}`],
      async () => {
        try {
          const response = await axios.get(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m&timezone=Europe/Berlin`
          );
          if (!response.data?.hour) return [];
          // Statt "data.hour" ist es bei Open-Meteo "data.hour" oder "data.list" je nach API-Version - hier nehmen wir data.hour
          const hourly = response.data.hour || response.data.list || [];
          // Open-Meteo gibt für jede Stunde ein Objekt mit den gewünschten Feldern zurück
          const weatherArr = hourly.map(hour => ({
            temperature_2m: hour?.temperature_2m,
            relative_humidity_2m: hour?.relative_humidity_2m,
            precipitation_probability: hour?.precipitation_probability,
            wind_speed_10m: hour?.wind_speed_10m,
            weather_code: hour?.weather_code,
            time: hour?.time, // required for displaying hour
          })) as WeatherDataHourly[];
          setWeatherData(weatherArr);
        } catch (e) {
          setError("Fehler beim Abruf der Wetterdaten.");
        } finally {
          setLoading(false);
        }
      },
      {
        refetchInterval: 30 * 60 * 1000, // 30 Minuten aktualisieren
        queryKey: `${city.name}-${city.latitude}-${city.longitude}`,
      }
    );
  }, [city, queryClient]);

  return { weatherData, loading, error };
}