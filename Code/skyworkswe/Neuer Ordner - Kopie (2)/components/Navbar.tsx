import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-blue-500 p-4">
      <div className="container mx-auto flex items-center justify-between">
        <div>
          <Link href="/">
            <a className="text-white font-bold text-xl">Muster Kanzlei</a>
          </Link>
        </div>
        <ul className="flex space-x-4">
          <li><Link href="#home"><a className="text-white">Home</a></Link></li>
          <li><Link href="#kanzlei"><a className="text-white">Kanzlei</a></Link></li>
          <li><Link href="#beratungsschwerpunkte"><a className="text-white">Beratungsschwerpunkte</a></Link></li>
          <li><Link href="#vita"><a className="text-white">Vita</a></Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;