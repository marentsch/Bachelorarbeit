export interface GeocodingResult {
  latitude: number;
  longitude: number;
  name: string;
  admin1?: string; // Bundesland/Region
  country: string;
}

export interface WeatherData {
  hourly: {
    time: string[];
    temperature_2m: number[];
    relative_humidity_2m: number[];
    precipitation_probability: number[];
    wind_speed_10m: number[];
    weather_code: number[];
  };
}

export interface WMOCode {
  [key: number]: { description: string; icon: string };
}

export const WMO_CODES: WMOCode = {
  0: { description: "Klarer Himmel", icon: "☀️" },
  1: { description: "Überwiegend klar", icon: "🌤️" },
  2: { description: "Teilweise bewölkt", icon: "⛅" },
  3: { description: "Bewölkt", icon: "☁️" },
  45: { description: "Nebel", icon: "🌫️" },
  51: { description: "Leichter Nieselregen", icon: "🌦️" },
  61: { description: "Leichter Regen", icon: "🌧️" },
  71: { description: "Leichter Schneefall", icon: "❄️" },
  80: { description: "Regenschauer", icon: "🚿" },
  95: { description: "Gewitter", icon: "⛈️" },
};