import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="#" className="flex items-center space-x-3">
            <span className="text-xl font-bold text-blue-600">Muster Kanzlei</span>
          </Link>
          <nav className="hidden md:flex space-x-8">
            <Link href="#home" className="text-gray-600 hover:text-blue-600 transition">Home</Link>
            <Link href="#kanzlei" className="text-gray-600 hover:text-blue-600 transition">Kanzlei</Link>
            <Link href="#beratung" className="text-gray-600 hover:text-blue-600 transition">Beratungsschwerpunkte</Link>
            <Link href="#vita" className="text-gray-600 hover:text-blue-600 transition">Vita</Link>
          </nav>
        </div>
      </div>
    </header>
  )
}