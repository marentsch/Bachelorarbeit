// API-Funktionen für Geocoding und Wetterdaten

export interface Location {
  latitude: number;
  longitude: number;
  name: string;
  country: string;
}

export interface WeatherData {
  time: string[];
  temperature_2m: number[];
  relative_humidity_2m: number[];
  precipitation_probability: number[];
  wind_speed_10m: number[];
  weather_code: number[];
}

export const searchCity = async (cityName: string): Promise<Location[]> => {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=10&language=en&format=json`
  );
  
  if (!response.ok) {
    throw new Error('Stadt nicht gefunden');
  }

  const data = await response.json();
  return data.results?.map((result: any) => ({
    latitude: result.latitude,
    longitude: result.longitude,
    name: result.name,
    country: result.country,
  })) || [];
};

export const getWeatherData = async (latitude: number, longitude: number): Promise<WeatherData> => {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m&timezone=Europe%2FBerlin`
  );

  if (!response.ok) {
    throw new Error('Wetterdaten konnten nicht abgerufen werden');
  }

  const data = await response.json();
  return {
    time: data.hourly.time,
    temperature_2m: data.hourly.temperature_2m,
    relative_humidity_2m: data.hourly.relative_humidity_2m,
    precipitation_probability: data.hourly.precipitation_probability,
    wind_speed_10m: data.hourly.wind_speed_10m,
    weather_code: data.hourly.weather_code,
  };
};

// Wettercode zu Beschreibung
export const getWeatherDescription = (weatherCode: number): string => {
  const descriptions: { [key: number]: string } = {
    0: "Klar",
    1: "Wolkenlos",
    2: "Wenig bewölkt",
    3: "Leicht bewölkt",
    45: "Nebel",
    48: "Nebel mit Regen",
    51: "Leichter Regen",
    53: "Mittlerer Regen",
    55: "Starker Regen",
    56: "Leichter Schneeregen",
    57: "Starker Schneeregen",
    61: "Leichter Regen",
    63: "Mittlerer Regen",
    65: "Starker Regen",
    66: "Leichter Schneefall",
    67: "Starker Schneefall",
    71: "Leichter Schneefall",
    73: "Mittlerer Schneefall",
    75: "Starker Schneefall",
    77: "Schneegries",
    80: "Leichte Regenschauer",
    81: "Mittlere Regenschauer",
    82: "Starkregenschauer",
    85: "Leichte Schneeschauer",
    86: "Starke Schneeschauer",
    95: "Gewitter",
    96: "Gewitter mit leichtem Hagel",
    99: "Gewitter mit starkem Hagel",
  };

  return descriptions[weatherCode] || "Unbekanntes Wetter";
};