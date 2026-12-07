import { useState } from 'react';
import axios from 'axios';
import InputComponent from '../components/InputComponent';
import WeatherCard from '../components/WeatherCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessages from '../components/ErrorMessages';

const Home = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    if (!city) {
      setError('Bitte geben Sie einen Städtenamen ein.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Fetch coordinates using Geocoding API
      const geoResponse = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`);
      
      if (geoResponse.data.results.length === 0) {
        throw new Error('Stadt nicht gefunden');
      }

      const { latitude, longitude } = geoResponse.data.results[0];

      // Fetch weather data using Weather API
      const weatherResponse = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m&timezone=Europe%2FBerlin`);

      setWeatherData(weatherResponse.data.hourly);
    } catch (err) {
      setError(err.message || 'Ein Fehler ist aufgetreten');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
      <InputComponent city={city} setCity={setCity} fetchWeather={fetchWeather} />
      {loading && <LoadingSpinner />}
      {error && <ErrorMessages error={error} />}
      {weatherData && <WeatherCard data={weatherData} />}
    </div>
  );
};

export default Home;