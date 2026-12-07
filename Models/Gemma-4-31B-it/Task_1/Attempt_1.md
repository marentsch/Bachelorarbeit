Hier ist die vollständige Implementierung der Webseite für die „Muster Kanzlei“. 

Um das Projekt zu starten, führen Sie bitte zuerst den Befehl `npx create-next-app@latest` aus und wählen Sie folgende Optionen:
- Project name: `muster-kanzlei`
- TypeScript: `Yes`
- ESLint: `Yes`
- Tailwind CSS: `Yes`
- `src/` directory: `Yes`
- App Router: `Yes`
- Import alias: `Yes (@/*)`

Ersetzen Sie anschließend die Dateien im `src`-Verzeichnis durch den folgenden Code.

### Projektstruktur
```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── impressum/
│   │   └── page.tsx
│   └── datenschutz/
│       └── page.tsx
└── components/
    ├── Navbar.tsx
    └── Footer.tsx
```

---

### 1. `src/components/Navbar.tsx`
Die Navigationsleiste mit Smooth-Scrolling-Ankern für den Onepager-Effekt.

```tsx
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
```

### 2. `src/components/Footer.tsx`
Die Fußzeile mit Kontaktinformationen und rechtlichen Links.

```tsx
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontakt</h3>
            <p>Musterstraße 123</p>
            <p>12345 Musterstadt</p>
            <p className="mt-2">E-Mail: info@muster-kanzlei.de</p>
          </div>
          <div className="flex flex-col md:items-end space-y-2">
            <Link href="/impressum" className="hover:text-gray-400 transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="hover:text-gray-400 transition-colors">Datenschutz</Link>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Muster Kanzlei. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
```

### 3. `src/app/layout.tsx`
Das globale Layout, das Navbar und Footer umschließt.

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Muster Kanzlei | Kompetente Rechtsberatung",
  description: "Willkommen bei der Muster Kanzlei",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className="scroll-smooth">
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

### 4. `src/app/page.tsx`
Die Hauptseite (Onepager) mit allen geforderten Sektionen.

```tsx
export default function Home() {
  return (
    <div>
      {/* Home Section */}
      <section id="home" className="h-screen flex items-center justify-center bg-gradient-to-r from-blue-900 to-blue-700 text-white px-4">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Muster Kanzlei</h1>
          <p className="text-xl md:text-2xl font-light">Exzellente Beratung. Individuelle Lösungen. Höchste Diskretion.</p>
        </div>
      </section>

      {/* Kanzlei Section */}
      <section id="kanzlei" className="py-20 bg-white px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-blue-900">Über unsere Kanzlei</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Die Muster Kanzlei steht seit über einem Jahrzehnt für erstklassige rechtliche Unterstützung. 
            Wir verbinden traditionelle Werte der Rechtswissenschaft mit modernen Lösungsansätzen, 
            um unsere Mandanten in einer komplexen globalen Wirtschaftswelt sicher zu leiten. 
            Unser Fokus liegt auf einer transparenten Kommunikation und einer effizienten Fallbearbeitung.
          </p>
        </div>
      </section>

      {/* Beratungsschwerpunkte Section */}
      <section id="schwerpunkte" className="py-20 bg-gray-50 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-blue-900">Beratungsschwerpunkte</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "Zivilrecht & Vertragsgestaltung",
              "Gesellschafts- und Handelsrecht",
              "Arbeitsrecht für Arbeitgeber & Arbeitnehmer",
              "Steuerrechtliche Optimierung",
              "Immobilien- und Baurecht",
              "Digitalrecht & Datenschutz"
            ].map((punkt, index) => (
              <div key={index} className="flex items-center p-4 bg-white shadow-sm rounded-lg border-l-4 border-blue-900">
                <span className="text-gray-700 font-medium">{punkt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vita Section */}
      <section id="vita" className="py-20 bg-white px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-blue-900">Vita</h2>
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <div className="w-full md:w-1/3 bg-gray-200 h-64 rounded-lg flex items-center justify-center text-gray-500 italic">
              [Foto des Anwalts]
            </div>
            <div className="w-full md:w-2/3">
              <h3 className="text-2xl font-semibold mb-4">RA Max Mustermann</h3>
              <div className="space-y-4 text-gray-700">
                <p><strong>2015 - Heute:</strong> Gründung und Leitung der Muster Kanzlei</p>
                <p><strong>2010 - 2015:</strong> Associate Partner bei einer internationalen Großkanzlei</p>
                <p><strong>2005 - 2010:</strong> Studium der Rechtswissenschaften an der Universität Musterstadt (Prädikatsexamen)</p>
                <p><strong>Zusatzqualifikation:</strong> Fachanwalt für Handels- und Gesellschaftsrecht</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
```

### 5. `src/app/impressum/page.tsx`
Die separate Seite für das Impressum.

```tsx
export default function Impressum() {
  return (
    <div className="pt-24 pb-20 px-4 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-blue-900">Impressum</h1>
      <div className="space-y-4 text-gray-700">
        <p><strong>Muster Kanzlei</strong></p>
        <p>Inhaber: Max Mustermann</p>
        <p>Musterstraße 123, 12345 Musterstadt</p>
        <p>E-Mail: info@muster-kanzlei.de</p>
        <p>Steuernummer: 123/456/789</p>
        <p>Zuständige Aufsichtsbehörde: Rechtsanwaltskammer Musterstadt</p>
      </div>
    </div>
  );
}
```

### 6. `src/app/datenschutz/page.tsx`
Die separate Seite für den Datenschutz.

```tsx
export default function Datenschutz() {
  return (
    <div className="pt-24 pb-20 px-4 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-blue-900">Datenschutz</h1>
      <div className="space-y-4 text-gray-700">
        <p>Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst.</p>
        <h2 className="text-xl font-semibold mt-6">1. Datenerfassung</h2>
        <p>Wir erfassen personenbezogene Daten nur, sofern dies zur Bearbeitung Ihrer Anfrage oder zur Erfüllung eines Vertrages notwendig ist.</p>
        <h2 className="text-xl font-semibold mt-6">2. Ihre Rechte</h2>
        <p>Sie haben das Recht auf Auskunft, Berichtigung oder Löschung Ihrer bei uns gespeicherten Daten.</p>
      </div>
    </div>
  );
}
```

### Ausführung:
1. Ordner erstellen und `npx create-next-app@latest` ausführen.
2. Die oben genannten Dateien in die entsprechende Struktur kopieren.
3. Im Terminal im Projektordner ausführen:
   ```bash
   npm run dev
   ```
4. Die Webseite ist nun unter `http://localhost:3000` erreichbar.

--- Performance ---
Modell: gemma-4-31B-it
Prompt-Tokens: 473
Generierte Tokens: 2814
Zeit: 169.99 Sekunden
Geschwindigkeit: 16.55 Tokens/Sekunde