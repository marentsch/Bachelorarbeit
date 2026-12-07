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