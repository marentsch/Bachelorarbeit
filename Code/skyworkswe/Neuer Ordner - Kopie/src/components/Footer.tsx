const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="container mx-auto px-4 text-center">
        <p>Adresse: Musterstraße 1, 12345 Musterstadt</p>
        <p>E-Mail: kontakt@muster-kanzlei.de</p>
        <p>
          <a href="/impressum" className="text-white hover:text-blue-300">Impressum</a> | 
          <a href="/datenschutz" className="text-white hover:text-blue-300">Datenschutz</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;