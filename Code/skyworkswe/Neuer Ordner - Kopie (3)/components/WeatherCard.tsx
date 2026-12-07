interface WeatherData {
  temperature_2m: number[];
  relative_humidity_2m: number[];
  precipitation_probability: number[];
  wind_speed_10m: number[];
  weather_code: number[];
}

interface CardProps {
  data: WeatherData;
}

const WeatherCard = ({ data }: CardProps) => {
  const currentHour = new Date().getHours();

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
      <h2 className="text-xl font-bold mb-4">Aktuelles Wetter</h2>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p>Temperatur:</p>
          <p>{data.temperature_2m[currentHour]} °C</p>
        </div>
        <div>
          <p>Luftfeuchtigkeit:</p>
          <p>{data.relative_humidity_2m[currentHour]} %</p>
        </div>
        <div>
          <p>Niederschlagswahrscheinlichkeit:</p>
          <p>{data.precipitation_probability[currentHour]} %</p>
        </div>
        <div>
          <p>Windgeschwindigkeit:</p>
          <p>{data.wind_speed_10m[currentHour]} km/h</p>
        </div>
      </div>
      <p className="mt-4">
        Beschreibung: {getWeatherDescription(data.weather_code[currentHour])}
      </p>
    </div>
  );
};

const getWeatherDescription = (code: number): string => {
  switch (code) {
    case 0:
      return 'Klar';
    case 1:
    case 2:
    case 3:
      return 'Leicht bewölkt';
    // Add more cases as needed
    default:
      return 'Unbekannt';
  }
};

export default WeatherCard;