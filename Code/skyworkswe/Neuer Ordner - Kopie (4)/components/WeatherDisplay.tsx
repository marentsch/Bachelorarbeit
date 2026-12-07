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