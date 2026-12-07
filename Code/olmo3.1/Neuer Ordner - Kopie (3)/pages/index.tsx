import { useWeather } from "../hooks/useWeather";
import SearchForm from "../components/SearchForm";
import WeatherDisplay from "../components/WeatherDisplay";

export default function Home() {
  const [city, setCity] = useState<string>("");
  const { weather, isLoading, error } = useWeather(city);

  const handleSearch = (query: string) => {
    setCity(query);
  };

  return (
    <div className="container mx-auto p-8">
      <SearchForm
        onSearch={handleSearch}
        error={error}
      />
      <div className="mt-8">
        <WeatherDisplay
          city={city}
          weather={weather}
          isLoading={isLoading}
          error={error}
        />
      </div>
    </div>
  );
}