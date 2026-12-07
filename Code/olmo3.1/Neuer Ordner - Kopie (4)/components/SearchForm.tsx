import React, { useState } from "react";
import { useForm } from "react-hook-form";

export interface SearchFormProps {
  cities?: CityResult[];
  loading?: boolean;
  error?: string;
  setCity?: (city: CityResult) => void;
}

export default function SearchForm({
  cities = [],
  loading = false,
  error = "",
  setCity,
}: SearchFormProps) {
  const [searchValue, setSearchValue] = useState("");
  const { control, handleSubmit, formState: { errors } } = useForm({
    mode: "onChange", // Validierung beim Eingabe
  });

  const onSubmit = (data) => {
    const city = cities?.find(c => c.name.toLowerCase() === data.city.toLowerCase());
    if (city) {
      setCity(city);
    } else {
      error && alert("Keine Stadt gefunden.");
    }
  };

  const handleSearch = () => {
    if (!searchValue.trim()) return;
    // Suche nach Stadt via Geocoding API
    fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchValue)}&count=5&language=en&format=json`
    )
      .then(res => res.json())
      .then(data => {
        const foundCities = data?.data?.map(item => ({
          name: item.name,
          latitude: item.lat,
          longitude: item.lon,
        })) || [];
        setSearchValue("");
        // State wird über Parent (z.B. via Zustand) aktualisiert, hier nur lokal
        // In einer vollständigen Implementierung würde das State über den Kontext gehandhabt werden.
        if (foundCities.length > 0) {
          cities?.splice(0, cities.length, ...foundCities);
        } else {
          error && alert("Keine Stadt gefunden.");
        }
      })
      .catch(() => {
        error && error = "Fehler beim Suchen der Stadt.";
        loading && setLoading(false);
      });
  };

  return (
    <form
      className="max-w-lg mx-auto p-8 flex flex-col items-center gap-4"
      onSubmit={handleSubmit(onSubmit)}
      data-testid="search-form"
    >
      <div className="mb-4">
        <label htmlFor="city" className="block text-lg font-medium text-gray-700">Stadt eingeben</label>
        <input
          type="text"
          id="city"
          name="city"
          placeholder="z.B. Berlin"
          value={searchValue}
          onChange={e => {
            control.setValue(e.target.value);
          }}
          className="p-2 border border-gray-300 rounded w-full"
          required
        />
      </div>
      {error && <div className="text-red-600 text-sm text-center mt-2">{error}</div>}
      <button
        type="submit"
        disabled={!!loading || !searchValue.trim() || (!cities?.length)}
        className="px-4 py-2 bg-blue-500 text-white rounded shadow hover:bg-blue-600"
        loading={loading}
      >
        {loading ? "Suchen..." : "Stadt suchen"}
      </button>
      <div className="mt-4 flex gap-2">
        {cities.map((city, idx) => (
          <button
            key={idx}
            type="button"
            className="px-2 py-1 border border-gray-400 rounded text-sm font-medium cursor-pointer transition hover:bg-gray-100"
            onClick={() => setCity(city)}
          >
            {city.name}
          </button>
        ))}
      </div>
    </form>
  );
}