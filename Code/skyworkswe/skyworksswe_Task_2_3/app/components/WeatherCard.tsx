interface WeatherCardProps {
  temperature: number;
  humidity: number;
  precipitationProbability: number;
  windSpeed: number;
  description: string;
}

const WeatherCard: React.FC<WeatherCardProps> = ({
  temperature,
  humidity,
  precipitationProbability,
  windSpeed,
  description,
}) => {
  return (
    <div className="bg-white p-4 rounded shadow-md">
      <h2 className="text-xl font-bold">Weather Details</h2>
      <p>Temperature: {temperature}°C</p>
      <p>Humidity: {humidity}%</p>
      <p>Precipitation Probability: {precipitationProbability}%</p>
      <p>Wind Speed: {windSpeed} m/s</p>
      <p>Description: {description}</p>
    </div>
  );
};

export default WeatherCard;