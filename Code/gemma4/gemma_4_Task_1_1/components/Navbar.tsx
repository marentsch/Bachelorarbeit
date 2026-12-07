import Link from 'next/link';

const Navbar = () => {
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Kanzlei', href: '#kanzlei' },
    { name: 'Beratungsschwerpunkte', href: '#schwerpunkte' },
    { name: 'Vita', href: '#vita' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 font-bold text-xl text-blue-900">
            Muster Kanzlei
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-600 hover:text-blue-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
          {/* Mobile Menu Icon (Simplifiziert) */}
          <div className="md:hidden text-gray-600 font-bold">☰</div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;