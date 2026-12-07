import SearchBar from './components/SearchBar'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          🌤️ WetterApp
        </h1>
        <p className="text-center text-gray-600 text-lg mb-8">
          Finde das aktuelle Wetter für jede Stadt
        </p>
        <SearchBar />
      </div>
    </div>
  )
}