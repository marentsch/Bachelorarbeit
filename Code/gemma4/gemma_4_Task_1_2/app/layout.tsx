import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Muster Kanzlei | Kompetente Rechtsberatung",
  description: "Ihr Partner für rechtliche Beratung und Vertretung",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className="scroll-smooth">
      <body className={`${inter.className} bg-gray-50 text-gray-900 flex flex-col min-h-screen`}>
        {/* Navigation */}
        <nav className="fixed w-full z-50 bg-primary text-white shadow-md">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="text-xl font-bold tracking-wider">
              <Link href="/">MUSTER <span className="text-secondary">KANZLEI</span></Link>
            </div>
            <div className="hidden md:flex space-x-8 font-medium">
              <a href="#home" className="hover:text-secondary transition">Home</a>
              <a href="#kanzlei" className="hover:text-secondary transition">Kanzlei</a>
              <a href="#schwerpunkte" className="hover:text-secondary transition">Beratungsschwerpunkte</a>
              <a href="#vita" className="hover:text-secondary transition">Vita</a>
            </div>
            {/* Mobile Menu Trigger (Simplified) */}
            <div className="md:hidden text-sm font-bold">MENÜ</div>
          </div>
        </nav>

        <main className="flex-grow pt-16">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-primary text-white py-10 border-t-4 border-secondary">
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Kontakt</h3>
              <p>Musterstraße 123</p>
              <p>12345 Musterstadt</p>
              <p className="mt-2">E-Mail: <a href="mailto:info@muster-kanzlei.de" className="text-secondary hover:underline">info@muster-kanzlei.de</a></p>
            </div>
            <div className="flex flex-col md:items-end space-y-2">
              <h3 className="text-lg font-semibold mb-2">Rechtliches</h3>
              <Link href="/impressum" className="hover:text-secondary transition">Impressum</Link>
              <Link href="/datenschutz" className="hover:text-secondary transition">Datenschutz</Link>
            </div>
          </div>
          <div className="text-center text-gray-400 text-sm mt-8">
            &copy; {new Date().getFullYear()} Muster Kanzlei. Alle Rechte vorbehalten.
          </div>
        </footer>
      </body>
    </html>
  );
}