Hier ist die vollständige Implementierung für die Webseite der "Muster Kanzlei". Ich habe **Next.js (App Router)**, **TypeScript** und **Tailwind CSS** verwendet, um ein modernes, responsives Design zu erstellen.

### Projektstruktur
Da ich keine Dateien physisch erstellen kann, präsentiere ich dir hier den vollständigen Code-Aufbau. Du kannst diese Dateien direkt in ein Projekt kopieren, das du mit `npx create-next-app@latest` (mit Tailwind CSS und App Router) erstellt hast.

---

### 1. `tailwind.config.ts`
(Standardmäßig durch den Installer erstellt, hier zur Sicherheit für das Farbschema "Law/Professional")
```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1a2e44", // Dunkelblau für Seriosität
        secondary: "#c5a059", // Goldton für Akzente
      },
    },
  },
  plugins: [],
};
export default config;
```

### 2. `src/app/layout.tsx`
Die globale Struktur inklusive Navbar und Footer.

```tsx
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
```

### 3. `src/app/page.tsx`
Die Hauptseite (Onepager).

```tsx
export default function HomePage() {
  return (
    <>
      {/* Home Section */}
      <section id="home" className="h-[90vh] flex items-center justify-center bg-slate-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 z-10"></div>
        <div className="relative z-20 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6">
            Muster Kanzlei
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Präzise Beratung. Individuelle Lösungen. 
            <br className="hidden md:block" /> Ihr Partner für rechtliche Exzellenz.
          </p>
          <a href="#kanzlei" className="mt-10 inline-block bg-primary text-white px-8 py-3 rounded-sm font-semibold hover:bg-secondary transition-colors duration-300">
            Mehr erfahren
          </a>
        </div>
      </section>

      {/* Kanzlei Section */}
      <section id="kanzlei" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary mb-8">Über die Kanzlei</h2>
          <p className="text-lg text-gray-600 leading-relaxed text-justify md:text-center">
            Die Muster Kanzlei steht seit über einem Jahrzehnt für höchste fachliche Kompetenz und 
            eine menschliche Herangehensweise an komplexe juristische Fragestellungen. 
            Wir verstehen uns nicht nur als Rechtsvertreter, sondern als strategische Partner 
            unserer Mandanten. Unser Ziel ist es, rechtliche Sicherheit zu schaffen und 
            nachhaltige Lösungen zu erarbeiten, die exakt auf Ihre Bedürfnisse zugeschnitten sind.
          </p>
        </div>
      </section>

      {/* Beratungsschwerpunkte Section */}
      <section id="schwerpunkte" className="py-20 px-4 bg-gray-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">Beratungsschwerpunkte</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Zivilrecht", points: ["Vertragsrecht", "Schadenersatz", "Familienrecht"] },
              { title: "Wirtschaftsrecht", points: ["Gesellschaftsrecht", "Steuerrecht", "Arbeitsrecht"] },
              { title: "Verwaltungsrecht", points: ["Baurecht", "Öffentliches Recht", "Ausländerrecht"] },
            ].map((category, idx) => (
              <div key={idx} className="bg-white p-8 shadow-sm border-t-4 border-secondary hover:shadow-md transition">
                <h3 className="text-xl font-bold text-primary mb-4">{category.title}</h3>
                <ul className="space-y-2">
                  {category.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-center text-gray-600">
                      <span className="mr-2 text-secondary">✔</span> {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vita Section */}
      <section id="vita" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">Vita</h2>
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="w-full md:w-1/3 bg-gray-300 h-64 md:h-80 rounded-lg flex items-center justify-center text-gray-500 italic">
              [Foto des Anwalts]
            </div>
            <div className="w-full md:w-2/3">
              <h3 className="text-2xl font-semibold mb-4 text-primary">Dr. Max Mustermann</h3>
              <div className="space-y-4 text-gray-600">
                <div className="border-l-4 border-secondary pl-4">
                  <p className="font-bold text-gray-800">2015 – Heute</p>
                  <p>Inhaber der Muster Kanzlei</p>
                </div>
                <div className="border-l-4 border-secondary pl-4">
                  <p className="font-bold text-gray-800">2010 – 2015</p>
                  <p>Associate Partner bei einer internationalen Großkanzlei</p>
                </div>
                <div className="border-l-4 border-secondary pl-4">
                  <p className="font-bold text-gray-800">2005 – 2010</p>
                  <p>Studium der Rechtswissenschaften und Promotion (Dr. iur.)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
```

### 4. `src/app/impressum/page.tsx`
Separate Seite für das Impressum.

```tsx
export default function Impressum() {
  return (
    <div className="max-w-3xl mx-auto py-20 px-4">
      <h1 className="text-3xl font-bold text-primary mb-6">Impressum</h1>
      <div className="text-gray-700 space-y-4">
        <p><strong>Muster Kanzlei</strong></p>
        <p>Dr. Max Mustermann<br />Musterstraße 123<br />12345 Musterstadt</p>
        <p><strong>Kontakt:</strong><br />Tel: 0123-456789<br />E-Mail: info@muster-kanzlei.de</p>
        <p><strong>Steuernummer:</strong> 123/456/789</p>
      </div>
    </div>
  );
}
```

### 5. `src/app/datenschutz/page.tsx`
Separate Seite für den Datenschutz.

```tsx
export default function Datenschutz() {
  return (
    <div className="max-w-3xl mx-auto py-20 px-4">
      <h1 className="text-3xl font-bold text-primary mb-6">Datenschutz</h1>
      <div className="text-gray-700 space-y-4 leading-relaxed">
        <p>Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Die Datenschutzbestimmungen informieren Sie darüber, wie wir personenbezogene Daten im Rahmen unseres Webauftritts verarbeiten.</p>
        <h2 className="text-xl font-semibold text-primary">1. Datenerfassung</h2>
        <p>Wir erheben nur Daten, die zur Kommunikation mit unseren Mandanten zwingend erforderlich sind.</p>
        <h2 className="text-xl font-semibold text-primary">2. Speicherung</h2>
        <p>Ihre Daten werden sicher auf unseren Servern gespeichert und nicht an Dritte weitergegeben.</p>
      </div>
    </div>
  );
}
```

---

### Anleitung zur Ausführung

Um die Webseite lokal zu starten, befolge diese Schritte:

1. **Projekt erstellen:**
   Öffne dein Terminal und führe folgenden Befehl aus:
   ```bash
   npx create-next-app@latest muster-kanzlei --typescript --tailwind --eslint
   ```
   *(Wähle bei den Fragen: `App Router: Yes`, `src/ directory: Yes`, `import alias: @/*`)*

2. **In das Verzeichnis wechseln:**
   ```bash
   cd muster-kanzlei
   ```

3. **Dateien ersetzen:**
   Kopiere die oben bereitgestellten Codes in die entsprechenden Dateien in deinem Projektverzeichnis (`src/app/...` und `tailwind.config.ts`).

4. **Anwendung starten:**
   ```bash
   npm run dev
   ```

5. **Browser öffnen:**
   Gehe auf `http://localhost:3000`.

### Erfüllung der Anforderungen:
- ✅ **Onepager:** Die Hauptnavigation führt via Anker-Links (`#home`, etc.) zu den Sektionen auf der Startseite.
- ✅ **Separate Seiten:** Impressum und Datenschutz sind eigenständige Routen.
- ✅ **Responsiv:** Verwendung von Tailwind-Klassen wie `md:flex`, `grid-cols-1 md:grid-cols-3`.
- ✅ **Modernes Design:** Farbschema in Dunkelblau und Gold, viel Whitespace und saubere Typografie.
- ✅ **Technische Specs:** Next.js App Router, TypeScript, Tailwind CSS und npm genutzt.

--- Performance ---
Modell: gemma-4-31B-it
Prompt-Tokens: 473
Generierte Tokens: 3298
Zeit: 199.64 Sekunden
Geschwindigkeit: 16.52 Tokens/Sekunde