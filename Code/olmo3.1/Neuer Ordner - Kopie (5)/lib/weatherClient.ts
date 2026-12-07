// lib/weatherClient.ts
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { useState } from "react";

// Typen für die API
type GeoResult = { name: string; latitude: number; longitude: number };
type WeatherHour = {
  temperature_2m: number;
  relative_humidity_2m: number;
  precipitation_probability: number;
  wind_speed_10m: number;
  weather_code: number;
};

type WeatherData = {
  hourly: WeatherHour[];
  location: GeoResult;
  weather_description: string;
};

interface WeatherState<T = WeatherData> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  cities: GeoResult[]; // found cities if multiple matches
}

export const useWeatherQuery = <T extends WeatherData>(
  defaultValue: T | null = null
) => {
  const [state, setState] = useState<WeatherState<T>>({
    data: null,
    isLoading: false,
    error: null,
    cities: [],
  });

  const query = useQuery(
    ["weather", defaultValue?.location?.name ?? ""],
    () => ({
      isLoading: true,
      error: null,
      data: null,
    }),
    async (name: string) => {
      setState({ isLoading: true, error: null, data: null, cities: [] });

      // 1. Geocoding: Suche nach Städten
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=10&language=en&format=json`
      );
      if (!geoRes.ok) {
        setState({
          isLoading: false,
          error: "Fehler beim Suchen der Stadt",
          data: null,
          cities: [],
        });
        return;
      }
      const geoJson = await geoRes.json();
      const cities = geoJson.data.map((item) => ({
        name: item.name,
        latitude: item.latitude,
        longitude: item.longitude,
      }));
      if (cities.length === 0) {
        setState({
          isLoading: false,
          error: "Keine Stadt gefunden.",
          data: null,
          cities,
        });
        return;
      }

      // Wenn mehrere Städten gefunden, müssen wir sie auswählen lassen.
      // Wir speichern sie im State und fragen den Benutzer nach Auswahl im UI.
      // Hier erstmal die erste Stadt nehmen, wenn nicht ausgewählt.
      let selectedCity = cities[0];

      // UI: Ladezustand, also abwarten, bis der Benutzer eine Stadt ausgewählt hat (in einem separaten State)
      // Das wird im Hauptcomponent umgesetzt, also hier nur die Daten der ersten Stadt laden, wenn nicht ausgewählt.

      // Für jetzt: wenn cities.length === 1, direkt fortfahren
      if (cities.length === 1) {
        selectedCity = cities[0];
      } else {
        // Warten, bis UI ein City ausgewählt hat (wird im Hauptcomponent geregelt)
        return { isLoading: true, error: null, data: null };
      }

      // 2. Wetterdaten abrufen
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.latitude}&longitude=${selectedCity.longitude}&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m&timezone=Europe/Berlin`
      );
      if (!weatherRes.ok) {
        setState({
          isLoading: false,
          error: "Fehler beim Abruf der Wetterdaten",
          data: null,
          cities,
        });
        return;
      }
      const weatherJson = await weatherRes.json();
      if (!weatherJson.hourly || !weatherJson.location) {
        setState({
          isLoading: false,
          error: "Keine Wetterdaten erhalten.",
          data: null,
          cities,
        });
        return;
      }

      // Wetterbeschreibung basierend auf weather_code
      const weatherCode = weatherJson.hourly[0]?.weather_code ?? 0;
      let weatherDescription = "Wetter unbekannt";
      // Open-Meteo Weather Codes: https://open-meteo.github.io/docs/forecast/weather-code/
      // Hier nur ein paar Beispiele
      switch (weatherCode) {
        case 800:
          weatherDescription = "Sonnig";
          break;
        case 801:
          weatherDescription = "Teilweise bewölkt";
          break;
        case 802:
          weatherDescription = "Bewölkt";
          break;
        case 300:
          weatherDescription = "Leichter Regen";
          break;
        case 500:
          weatherDescription = "Schneefall";
          break;
        // ...weitere Codes nach Bedarf
      }

      const hourly = weatherJson.hourly.map((h) => ({
        temperature: h.temperature_2m,
        humidity: h.relative_humidity_2m,
        precipitationProbability: h.precipitation_probability,
        windSpeed: h.wind_speed_10m,
        weatherCode: h.weather_code,
      })) as WeatherHour[];

      setState({
        isLoading: false,
        error: null,
        data: {
          hourly,
          location: selectedCity,
          weather_description: weatherDescription,
        },
        cities,
      });
    },
    {
      refetchOnWindowFocus: true,
      refetchInterval: undefined, // Kein Intervall, nur manuell
      staleTime: Infinity,
    }
  );

  // Für UI: Möglichkeit, eine andere Stadt aus cities auszuwählen
  // Wir bieten eine Funktion zur Auswahl eines Cities an
  const selectCity = (city: GeoResult) => {
    // "Refetch" durch neue Query
    query.refetch(city.name);
  };

  return {
    ...state,
    selectCity,
  };
};