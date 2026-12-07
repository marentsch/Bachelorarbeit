export interface GeocodingResult {
  latitude: number;
  longitude: number;
  name: string;
  admin1?: string;
  country: string;
  id: number;
}

export interface GeocodingResponse {
  results?: GeocodingResult[];
}

export interface WeatherData {
  hourly: {
    time: string[];
    temperature_2m: number[];
    relative_humidity_2m: number[];
    precipitation_probability: number[];
    weather_code: number[];
    wind_speed_10m: number[];
  };
}