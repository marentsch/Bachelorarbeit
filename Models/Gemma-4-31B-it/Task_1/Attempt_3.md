Hier ist die vollständige Implementierung für die Webseite der "Muster Kanzlei". Da ich keine physischen Ordner erstellen kann, präsentiere ich dir die Struktur und den Code für alle notwendigen Dateien.

### Projektstruktur
```text
/
├── app/
│   ├── layout.tsx          (Root Layout)
│   ├── page.tsx            (Onepager Home)
│   ├── impressum/
│   │   └── page.tsx        (Impressum Seite)
│   └── datenschutz/
│       └── page.tsx        (Datenschutz Seite)
├── components/
│   ├── Navbar.tsx          (Navigationsleiste)
│   └── Footer.tsx          (Fußzeile)
├── public/
│   └── (Bilder/Logo hier ablegen)
├── tailwind.config.ts
└── tsconfig.json
```

---

### 1. Root Layout (`app/layout.tsx`)
Dieses Layout definiert die Schriftarten und die globale Struktur (Navbar und Footer).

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
      <body className={`${inter.className} flex flex-col min-h-screen bg-slate-50 text-slate-900`}>
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

---

### 2. Hauptseite Onepager (`app/page.tsx`)
Hier werden alle funktionalen Bereiche (Home, Kanzlei, Schwerpunkte, Vita) implementiert.

```tsx
export default function Home() {
  return (
    <>
      {/* Home Section */}
      <section id="home" className="h-screen flex items-center justify-center bg-slate-800 text-white text-center px-4">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Muster Kanzlei</h1>
          <p className="text-xl md:text-2xl font-light text-slate-300">
            Ihr Partner für erstklassige Rechtsberatung und individuelle Lösungen.
          </p>
          <a href="#kanzlei" className="mt-10 inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md transition-all">
            Mehr erfahren
          </a>
        </div>
      </section>

      {/* Kanzlei Section */}
      <section id="kanzlei" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center border-b-4 border-blue-600 w-fit mx-auto pb-2">Über die Kanzlei</h2>
          <p className="text-lg leading-relaxed text-slate-700 text-center">
            Die Muster Kanzlei steht für höchste Professionalität, Diskretion und eine klare Kommunikation. 
            Seit über 15 Jahren begleiten wir unsere Mandanten bei komplexen rechtlichen Fragestellungen. 
            Unser Ziel ist es, nicht nur rechtlich korrekte, sondern strategisch kluge Lösungen zu finden, 
            die exakt auf die Bedürfnisse unserer Kunden zugeschnitten sind.
          </p>
        </div>
      </section>

      {/* Beratungsschwerpunkte Section */}
      <section id="schwerpunkte" className="py-20 px-4 bg-slate-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Beratungsschwerpunkte</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Zivilrecht & Vertragsrecht",
              "Arbeitsrecht für Arbeitgeber & Arbeitnehmer",
              "Gesellschaftsrecht & Unternehmensberatung",
              "Verwaltungsrecht",
              "Immobilienrecht",
              "Internationales Privatrecht"
            ].map((punkt, index) => (
              <div key={index} className="flex items-center p-4 bg-white rounded-lg shadow-sm border-l-4 border-blue-600">
                <span className="text-blue-600 mr-3 font-bold">✓</span>
                <span className="text-lg text-slate-700">{punkt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vita Section */}
      <section id="vita" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Vita</h2>
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <div className="w-full md:w-1/3 bg-slate-200 aspect-square rounded-lg flex items-center justify-center text-slate-400 italic">
              [Foto des Anwalts]
            </div>
            <div className="w-full md:w-2/3">
              <h3 className="text-2xl font-semibold mb-4">Dr. Max Muster</h3>
              <ul className="space-y-4 text-slate-700">
                <li className="flex gap-4">
                  <span className="font-bold whitespace-nowrap">2010 - Heute:</span>
                  <span>Gründung und Leitung der Muster Kanzlei.</span>
                </li>
                <li className="flex gap-4">
                  <span className="font-bold whitespace-nowrap">2005 - 2010:</span>
                  <span>Associate bei einer internationalen Großkanzlei in Berlin.</span>
                </li>
                <li className="flex gap-4">
                  <span className="font-bold whitespace-nowrap">2000 - 2005:</span>
                  <span>Studium der Rechtswissenschaften an der Universität Musterstadt, Abschluss mit Prädikat.</span>
                </li>
                <li className="flex gap-4">
                  <span className="font-bold whitespace-nowrap">1995 - 2000:</span>
                  <span>Abitur und erste Praktika im Justizwesen.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
```

---

### 3. Komponenten: Navbar & Footer

**`components/Navbar.tsx`**
```tsx
"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Kanzlei", href: "#kanzlei" },
    { name: "Beratungsschwerpunkte", href: "#schwerpunkte" },
    { name: "Vita", href: "#vita" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
        <div className="text-2xl font-bold text-blue-600 uppercase tracking-tight">
          Muster Kanzlei
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-slate-600 hover:text-blue-600 transition-colors font-medium">
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          <div className="w-6 h-0.5 bg-slate-600 mb-1"></div>
          <div className="w-6 h-0.5 bg-slate-600 mb-1"></div>
          <div className="w-6 h-0.5 bg-slate-600"></div>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t py-4 px-4 flex flex-col space-y-4 shadow-lg">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-slate-600 block py-2">
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
```

**`components/Footer.tsx`**
```tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-4">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
        <div>
          <h4 className="text-white font-bold mb-4">Kontakt</h4>
          <p>Musterstraße 123</p>
          <p>12345 Musterstadt</p>
          <p className="mt-2 text-white font-medium">E-Mail: info@muster-kanzlei.de</p>
        </div>
        <div className="flex md:justify-end items-center gap-6">
          <Link href="/impressum" className="hover:text-white transition-colors">Impressum</Link>
          <Link href="/datenschutz" className="hover:text-white transition-colors">Datenschutz</Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-slate-800 text-center text-sm">
        © {new Date().getFullYear()} Muster Kanzlei. Alle Rechte vorbehalten.
      </div>
    </footer>
  );
}
```

---

### 4. Unterseiten (Impressum & Datenschutz)

**`app/impressum/page.tsx`**
```tsx
export default function Impressum() {
  return (
    <div className="pt-24 pb-12 px-4 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Impressum</h1>
      <div className="space-y-4 text-slate-700">
        <p><strong>Angaben gemäß § 5 TMG:</strong></p>
        <p>Muster Kanzlei<br />Dr. Max Muster<br />Musterstraße 123<br />12345 Musterstadt</p>
        <p><strong>Kontakt:</strong><br />Telefon: +49 123 456789<br />E-Mail: info@muster-kanzlei.de</p>
      </div>
    </div>
  );
}
```

**`app/datenschutz/page.tsx`**
```tsx
export default function Datenschutz() {
  return (
    <div className="pt-24 pb-12 px-4 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Datenschutz</h1>
      <div className="space-y-4 text-slate-700 leading-relaxed">
        <p>Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Die Datenschutzbestimmungen informieren Sie darüber, wie wir personenbezogene Daten verarbeiten.</p>
        <h2 className="text-xl font-semibold">1. Datenerfassung</h2>
        <p>Wir erheben personenbezogene Daten nur, soweit dies zur Erbringung unserer Dienstleistungen notwendig ist.</p>
        <h2 className="text-xl font-semibold">2. Ihre Rechte</h2>
        <p>Sie haben das Recht auf Auskunft, Berichtigung oder Löschung Ihrer bei uns gespeicherten Daten.</p>
      </div>
    </div>
  );
}
```

---

### Anleitung zur Ausführung

Um das Projekt lokal zu starten, führe folgende Befehle in deinem Terminal aus:

1. **Projekt initialisieren:**
   ```bash
   npx create-next-app@latest muster-kanzlei --typescript --tailwind --eslint
   # Wähle bei den Fragen: 
   # App Router: Yes
   # src/ directory: No
   # Import alias: Yes (@/*)
   ```

2. **In das Verzeichnis wechseln:**
   ```bash
   cd muster-kanzlei
   ```

3. **Dateien erstellen:**
   Ersetze den Inhalt der generierten Dateien in `/app` durch den oben bereitgestellten Code und erstelle den Ordner `/components` mit den entsprechenden Dateien.

4. **Anwendung starten:**
   ```bash
   npm run dev
   ```
   Die Webseite ist nun unter `http://localhost:3000` erreichbar.

--- Performance ---
Modell: gemma-4-31B-it
Prompt-Tokens: 473
Generierte Tokens: 3213
Zeit: 194.16 Sekunden
Geschwindigkeit: 16.55 Tokens/Sekunde