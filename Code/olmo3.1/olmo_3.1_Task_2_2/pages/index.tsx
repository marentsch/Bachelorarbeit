import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SearchForm from "../components/SearchForm";
import WeatherDisplay from "../components/WeatherDisplay";
import { useWeather } from "../hooks/useWeather";
import { useState } from "react";

// Singleton QueryClient
const queryClient = new QueryClient({
  staleTime: Infinity,
  retry: 3,
});

function AppRoot() {
  const [selectedCity, setSelectedCity] = useState<CityResult | null>(null);
  const [foundCities, setFoundCities] = useState<CityResult[]>([]);
  const { weatherData, loading as weatherLoading, error as weatherError } = useWeather(selectedCity);

  // Suche nach Stadt
  const searchCity = async (query: string) => {
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=10&language=en&format=json`
      );
      const data = await res.json();
      const cities = data?.data?.map(item => ({
        name: item.name,
        latitude: item.lat,
        longitude: item.lon,
        country: item.country || "",
      })) || [];
      setFoundCities(cities);
      setSelectedCity(null); // Zurück auf keine Stadt gesetzt
    } catch (e) {
      alert("Fehler beim Suchen der Stadt.");
      setFoundCities([]);
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <div className="w-full max-w-2xl mx-auto p-8 rounded-lg shadow-lg bg-white">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Wetter-App</h1>
          <div className="flex gap-6">
            <SearchForm
              cities={foundCities}
              loading={!!loading}
              error={!!error}
              setCity={setSelectedCity}
              onSearch={searchCity}
            />
            {selectedCity ? (
              <WeatherDisplay
                city={selectedCity}
                weatherData={weatherData}
                loading={weatherLoading}
                error={weatherError}
              />
            ) : (
              <div className="mt-6 text-gray-500">Bitte eine Stadt auswählen oder suchen.</div>
            )}
          </div>
        </div>
      </div>
    </QueryClientProvider>
  );
}

export default AppRoot;