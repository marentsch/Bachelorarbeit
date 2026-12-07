import SearchBar from '../components/SearchBar'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-white text-center mb-8">
          Wetter App
        </h1>
        <SearchBar />
      </div>
    </div>
  )
}