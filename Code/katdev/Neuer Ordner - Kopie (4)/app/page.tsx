import SearchBar from './components/SearchBar';
import WeatherDisplay from './components/WeatherDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorDisplay from './components/ErrorDisplay';
import { searchCity, getWeatherData } from './utils/api';

export default function Home() {
  const [cityName, setCityName] = useState('');
  const [locations, setLocations] = useState<any[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<any>(null);
  const [weatherData, setWeatherData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (inputCity: string) => {
    setLoading(true);
    setError('');
    setLocations([]);
    setWeatherData(null);

    try {
      const results = await searchCity(inputCity);
      if (results.length === 0) {
        setError('Keine Städte gefunden. Bitte versuchen Sie es erneut.');
        return;
      }

      setLocations(results);
      if (results.length === 1) {
        // Automatisch auswählen, wenn nur eine Stadt gefunden wurde
        handleLocationSelect(results[0]);
      }
    } catch (err) {
      setError('Fehler bei der Stadt-Suche. Bitte überprüfen Sie die Schreibweise.');
    } finally {
      setLoading(false);
    }
  };

  const handleLocationSelect = async (location: any) => {
    setSelectedLocation(location);
    setError('');

    try {
      const data = await getWeatherData(location.latitude, location.longitude);
      setWeatherData(data);
    } catch (err) {
      setError('Fehler beim Abrufen der Wetterdaten. Bitte versuchen Sie es erneut.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 py-8 px-4">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Wetteranwendung
        </h1>

        <SearchBar onSearch={handleSearch} />

        {loading && <LoadingSpinner />}

        {error && <ErrorDisplay message={error} />}

        {locations.length > 1 && !loading && !error && (
          <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Mehrere Städte gefunden:</h2>
            <div className="space-y-2">
              {locations.map((loc, index) => (
                <button
                  key={index}
                  onClick={() => handleLocationSelect(loc)}
                  className="w-full text-left p-3 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                >
                  {loc.name}, {loc.country}
                </button>
              ))}
            </div>
          </div>
        )}

        {weatherData && selectedLocation && (
          <WeatherDisplay
            data={weatherData}
            location={selectedLocation}
          />
        )}
      </div>

      <footer className="bg-white border-t py-4 text-center text-sm text-gray-500">
        <p>&copy; 2025 Wetteranwendung. API: Open-Meteo</p>
      </footer>
    </div>
  );
}