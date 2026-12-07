// components/Footer.tsx
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-4">
      <div className="container mx-auto text-center">
        <p>Adresse: Beispielstraße 1, 12345 Beispielstadt</p>
        <p>E-Mail: kontakt@muster-kanzlei.de</p>
        <div className="mt-4">
          <Link href="/impressum"><a className="text-blue-400">Impressum</a></Link> | 
          <Link href="/datenschutz"><a className="text-blue-400">Datenschutz</a></Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;