// Optional: Typisierung für Open-Meteo Geocoding API Antwort
interface GeoCodingResult {
  data: {
    name: string;
    geometry: { lat: number; lon: number; };
  }[];
}

interface WeatherHourlyItem {
  temperature_2m: number;
  relative_humidity_2m: number;
  precipitation_probability: number;
  wind_speed_10m: number;
  weather_code: number;
}