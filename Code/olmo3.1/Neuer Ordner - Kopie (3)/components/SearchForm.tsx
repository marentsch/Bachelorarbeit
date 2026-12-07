import { useState } from "react";

type Props = {
  onSearch: (query: string) => void;
  error?: string;
};

export default function SearchForm(props: Props) {
  const [query, setQuery] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      if (props.error) props.error = "Bitte einen Stadtname eingeben.";
      return;
    }
    props.onSearch(query.trim());
    setQuery("");
  };

  return (
    <form
      className="space-y-2 flex items-center justify-center"
      onSubmit={handleSubmit}
      autocomplete="off"
    >
      <div className="mb-2">
        <label htmlFor="city" className="block mb-1 font-medium text-gray-700">Stadt:</label>
        <input
          type="text"
          id="city"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="z.B. Berlin"
          className="p-2 pl-5 rounded border border-gray-300 w-full max-w-md"
          autoFocus
        />
      </div>
      <button
        type="submit"
        className="w-full px-6 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 focus:outline-none transition"
        disabled={!query.trim()}
      >
        Wetter abfragen
      </button>
      {props.error && <div className="text-red-600 text-sm text-center my-2">{props.error}</div>}
    </form>
  );
}