// Optional: Typisierung für die Wetterdaten
export interface WeatherDataHourly {
  temperature_2m: number; // in °C
  relative_humidity_2m: number; // in %
  precipitation_probability: number; // in %
  wind_speed_10m: number; // in m/s
  weather_code: number;
}

export interface CityResult {
  name: string;
  latitude: number;
  longitude: number;
}