import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-6 flex items-center justify-between">
        <div>
          <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
        </div>
        <nav>
          <ul className="flex space-x-4">
            <li><Link href="#home" className="text-gray-900 hover:text-blue-600">Home</Link></li>
            <li><Link href="#about" className="text-gray-900 hover:text-blue-600">Kanzlei</Link></li>
            <li><Link href="#services" className="text-gray-900 hover:text-blue-600">Beratungsschwerpunkte</Link></li>
            <li><Link href="#vita" className="text-gray-900 hover:text-blue-600">Vita</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;