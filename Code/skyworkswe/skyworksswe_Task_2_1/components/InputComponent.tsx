import { ChangeEvent, FormEvent } from 'react';

interface InputProps {
  city: string;
  setCity: (city: string) => void;
  fetchWeather: () => void;
}

const InputComponent = ({ city, setCity, fetchWeather }: InputProps) => {
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCity(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    fetchWeather();
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        value={city}
        onChange={handleInputChange}
        placeholder="Stadt eingeben..."
        className="p-2 border rounded-l-md focus:outline-none"
      />
      <button
        type="submit"
        className="p-2 bg-blue-500 text-white rounded-r-md hover:bg-blue-700"
      >
        Suchen
      </button>
    </form>
  );
};

export default InputComponent;