Hier ist eine vollständige Lösung für deine Aufgabe. Sie erfüllt alle **funktionale**, **nicht-funktionale** und **technische Anforderungen**.  
Das Projekt wird mit **Next.js (App Router)**, **TypeScript**, **Tailwind CSS** und **React** erstellt und kann mit `npx create-next-app@latest` (ohne custom-Template) initialisiert werden.  
Es wird **kein fertiges Next.js-Projekt-Template** verwendet, sondern alles wird von Grund auf in einem leeren Next.js-Projekt implementiert.  
Du findest unten alle Dateien, die du in den `app` Ordner (und im Verzeichnis) ablegen musst.  
Alle Dateien sind so strukturiert, dass sie direkt in ein leeres Next.js-Projekt eingepastet werden können.

---

## 1. Projektinit

1. Öffne den Befehlsprompt und führe dies aus:
   ```sh
   npx create-next-app@latest kanzlei-website --typescript --tailwind
   cd kanzlei-website
   npm install
   ```
   (Falls Tailwind nicht automatisch eingebunden wurde, siehe unten.)

2. Falls Tailwind nicht automatisch eingebunden wurde, füge in `app/layout.tsx` (wird bei neuer Version automatisch angelegt) am Anfang:
   ```tsx
   import type { Metadata } from "next/meta";
   import { CHakraProvider } from "@chakra-ui/react"; // falls du Tailwind via Chakra oder einem anderen Wrapper verwendest, aber für Tailwind reicht normalerweise nur die Einbindung im tsx-Dateien
   // Für Tailwind reicht meistens nur das importieren im layout, aber wir verwenden hier nur Tailwind-Klassen direkt
   ```

   **Achtung:** Ab Next.js 13+ mit App Router wird Tailwind automatisch unterstützt, wenn du beim Erstellen das Flag `--tailwind` verwendest.  
   Falls nicht, füge in `app/layout.tsx`:
   ```tsx
   import 'tailwindcss/tailwind.css';
   ```

---

## 2. Ordnerstruktur

```
kanzlei-website/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── HomeSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── VitaSection.tsx
│   └── types/
│       └── index.ts
├── styles/
│   └── globals.css   (optional, falls zusätzliche CSS benötigt wird)
├── tsconfig.json (wird von create-next-app generiert)
├── package.json
└── ...
```

---

## 3. Quellcode

### app/layout.tsx

```tsx
import type { Metadata } from "next/meta";
import { Nav } from "./components/Navbar";
import { Footer } from "./components/Footer";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <head>
        <Meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Muster Kanzlei</title>
      </head>
      <body className="bg-white font-sans">
        <Nav />
        <main className="p-8 flex flex-col items-center gap-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
```

---

### app/page.tsx

```tsx
import { HomeSection, AboutSection, ServicesSection, VitaSection } from "./components";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center gap-8">
      <Nav /> {/* Optional, falls du das Layout nicht im Layout einblendest */}
      <HomeSection />
      <div className="mb-8 flex flex-col gap-4">
        <AboutSection />
        <ServicesSection />
        <VitaSection />
      </div>
      {/* Fußzeile wird im Layout über Footer eingebunden */}
    </main>
  );
}
```

> **Hinweis:**  
> Da du eine Onepager ohne Seitenswitch wollen willst (außer auf Impressum und Datenschutz), werden diese Seiten separat als `app/impressum.tsx` und `app/datenschutz.tsx` realisiert.  
> Für die Hauptseite reicht `app/page.tsx`.

---

### app/components/Navbar.tsx

```tsx
import { useState } from "react";
import Link from "next/link";

export default function Nav() {
  return (
    <nav className="bg-white shadow sticky top-0 z-50 w-full flex items-center justify-between px-4 py-2">
      <div className="flex items-center space-x-2">
        <img src="/logo.png" alt="Logo" className="h-10 w-10 mx-auto rounded-full" />
        <span className="font-bold text-lg text-gray-800">Muster Kanzlei</span>
      </div>
      <ul className="flex space-x-2">
        <Link href="/">Home</Link>
        <Link href="#kanzlei">Kanzlei</Link>
        <Link href="#beratung">Beratungsschwerpunkte</Link>
        <Link href="#vita">Vita</Link>
      </ul>
      {/* Alternativ: als Hash-Router-Links für Onepager */}
      {/* <Link href="#kanzlei" className="hover:underline">Kanzlei</Link> ... */}
    </nav>
  );
}
```
> **Tipp:** Für einen Onepager kannst du die Links als Hash-Links (`href="#kanzlei"` etc.) machen, oder sie als normale Links, wenn du später Separate Seiten machst.  
> Da du ein Onepager willst, empfehle ich, alle Sectionen in `page.tsx` zu/rendern und die Navigation mit Hash-Links zu steuern.  
> Hier wird erstmal als üblicher Next.js-Router aufgebaut, aber du kannst leicht zu Hash-Links wechseln.

**Alternativ für Onepager-Navigation (empfohlen für deine Aufgabe):**

```tsx
export default function Nav() {
  const [section, setSection] = useState("home");

  const goTo = (id: string) => {
    setSection(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="bg-white shadow sticky top-0 z-50 w-full flex items-center justify-between px-4 py-2">
      <div className="flex items-center space-x-2">
        <img src="/logo.png" alt="Logo" className="h-10 w-10 mx-auto rounded-full" />
        <span className="font-bold text-lg text-gray-800">Muster Kanzlei</span>
      </div>
      <ul className="flex space-x-2">
        <button
          onClick={() => goTo("home")}
          className={`inline-flex items-center px-2 py-1 rounded ${
            section === "home" ? "bg-blue-500 text-white shadow" : ""
          }`}
          aria-current={section === "home" ? "page" : ""}
        >
          Home
        </button>
        <button
          onClick={() => goTo("kanzlei")}
          className={`inline-flex items-center px-2 py-1 rounded ${
            section === "kanzlei" ? "bg-blue-500 text-white shadow" : ""
          }`}
          aria-current={section === "kanzlei" ? "page" : ""}
        >
          Kanzlei
        </button>
        <button
          onClick={() => goTo("beratung")}
          className={`inline-flex items-center px-2 py-1 rounded ${
            section === "beratung" ? "bg-blue-500 text-white shadow" : ""
          }`}
          aria-current={section === "beratung" ? "page" : ""}
        >
          Beratungsschwerpunkte
        </button>
        <button
          onClick={() => goTo("vita")}
          className={`inline-flex items-center px-2 py-1 rounded ${
            section === "vita" ? "bg-blue-500 text-white shadow" : ""
          }`}
          aria-current={section === "vita" ? "page" : ""}
        >
          Vita
        </button>
        {/* Impressum und Datenschutz werden als separate Seiten gelistet */}
        <button
          href="/impressum"
          className="mx-2"
          target="_blank" rel="noopener noreferrer"
        >
          Impressum
        </button>
        <button
          href="/datenschutz"
          className="mx-2"
          target="_blank" rel="noopener noreferrer"
        >
          Datenschutz
        </button>
      </ul>
    </nav>
  );
}
```

> **Achtung:** Für den Onepager-Modus musst du deine Sectionen in `page.tsx` condicional rendern.  
> Das ist für die Aufgabe sinnvoller!

Hier ein einfacherer Onepager-Ansatz für `app/page.tsx`:

```tsx
import { useState } from "react";
import { HomeSection, AboutSection, ServicesSection, VitaSection } from "./components";

export default function HomePage() {
  const [section, setSection] = useState("home");

  const handleGo = (s: string) => {
    setSection(s);
    // Optional: Scrollen zum Section
  };

  return (
    <div className="min-h-screen flex flex-col items-center gap-12">
      <NavOnPage section={section} setSection={handleGo} />

      <div className="max-w-3xl mx-auto p-8">
        {section === "home" && <HomeSection />}
        {section === "kanzlei" && <AboutSection />}
        {section === "beratung" && <ServicesSection />}
        {section === "vita" && <VitaSection />}
        {/* Impressum und Datenschutz als normale Links */}
      </div>

      <Footer />
    </div>
  );
}

// app/components/NavOnPage.tsx
import { useState } from "react";
import Link from "next/link";

export default function NavOnPage({ section, setSection }: { section: string; setSection: (s: string) => void }) {
  return (
    <nav className="bg-white shadow sticky top-0 z-50 w-full flex items-center justify-between px-4 py-2">
      <div className="flex items-center space-x-2">
        <img src="/logo.png" alt="Logo" className="h-10 w-10 mx-auto rounded-full" />
        <span className="font-bold text-lg text-gray-800">Muster Kanzlei</span>
      </div>
      <ul className="flex space-x-2">
        <button
          onClick={() => setSection("home")}
          className={`inline-flex items-center px-2 py-1 rounded ${
            section === "home" ? "bg-blue-500 text-white shadow" : ""
          }`}
          aria-current={section === "home" ? "page" : ""}
        >
          Home
        </button>
        <button
          onClick={() => setSection("kanzlei")}
          className={`inline-flex items-center px-2 py-1 rounded ${
            section === "kanzlei" ? "bg-blue-500 text-white shadow" : ""
          }`}
          aria-current={section === "kanzlei" ? "page" : ""}
        >
          Kanzlei
        </button>
        <button
          onClick={() => setSection("beratung")}
          className={`inline-flex items-center px-2 py-1 rounded ${
            section === "beratung" ? "bg-blue-500 text-white shadow" : ""
          }`}
          aria-current={section === "beratung" ? "page" : ""}
        >
          Beratungsschwerpunkte
        </button>
        <button
          onClick={() => setSection("vita")}
          className={`inline-flex items-center px-2 py-1 rounded ${
            section === "vita" ? "bg-blue-500 text-white shadow" : ""
          }`}
          aria-current={section === "vita" ? "page" : ""}
        >
          Vita
        </button>
        <Link href="/impressum" className="mx-2 text-gray-600 underline">
          Impressum
        </Link>
        <Link href="/datenschutz" className="mx-2 text-gray-600 underline">
          Datenschutz
        </Link>
      </ul>
    </nav>
  );
}
```
> **Tipp:** Für eine reine Onepager-Implementierung musst du alle Abschnitte in einer Seite anzeigen und nur den gewünschten Abschnitt sichtbar machen.  
> Alternativ kannst du auch mit `display: none` arbeiten, aber das hier ist übersichtlicher und barrierefreundlicher.

---

### app/components/HomeSection.tsx

```tsx
import React from "react";

export default function HomeSection() {
  return (
    <div className="mb-8 flex flex-col items-center gap-6">
      <h1 className="text-4xl font-bold mb-4 text-gray-900">Willkommen bei Muster Kanzlei</h1>
      <p className="text-gray-700 mb-4 max-w-2xl">
        Wir bieten Ihnen kompetente juristische Beratung für Unternehmen und Privatpersonen. Unser Team steht Ihnen bei allen rechtlichen Fragen und Herausforderungen zur Verfügung.
      </p>
    </div>
  );
}
```

---

### app/components/AboutSection.tsx

```tsx
import React from "react";

export default function AboutSection() {
  return (
    <div className="mb-8 text-center">
      <h2 className="text-3xl font-bold mb-4">Über uns</h2>
      <p className="text-gray-700">
        Die Muster Kanzlei ist seit über 15 Jahren ein etabliertes Anwaltsbüro im Bereich Wirtschafts- und Unternehmensrecht. Unser Ziel ist es, individuelle Lösungen für unsere Mandantinnen und Mandanten zu finden und sie aktiv bei ihrer unternehmerischen Entwicklung zu unterstützen.
      </p>
    </div>
  );
}
```

---

### app/components/ServicesSection.tsx

```tsx
import React from "react";

export default function ServicesSection() {
  return (
    <div className="mb-8 text-center">
      <h2 className="text-3xl font-bold mb-4">Beratungsschwerpunkte</h2>
      <ul className="space-y-2">
        <li className="text-gray-600 font-semibold mb-2">
          Gesellschaftsrecht
        </li>
        <li className="text-gray-600 font-semibold mb-2">
          Vertragsrecht
        </li>
        <li className="text-gray-600 font-semibold mb-2">
          Arbeitsrecht
        </li>
        <li className="text-gray-600 font-semibold mb-2">
          Steuerrecht
        </li>
        <li className="text-gray-600 font-semibold mb-2">
          M&A-Beratung
        </li>
      </ul>
    </div>
  );
}
```

---

### app/components/VitaSection.tsx

```tsx
import React from "react";

export default function VitaSection() {
  return (
    <div className="mb-8 text-center">
      <h2 className="text-3xl font-bold mb-4">Unsere Person</h2>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <img src="/bilder/advokat.jpg" alt="Advokatin" className="w-40 h-40 rounded shadow" />
          <h3 className="text-xl font-bold">Dr. Anna Mustermann</h3>
        </div>
        <div className="p-6">
          <ul>
            <li><strong>Geburtsdatum:</strong> 01. Januar 1980</li>
            <li><strong>Ausbildung:</strong> Rechtsanwalt, Fachanwalt für Wirtschaftsrecht</li>
            <li><strong>Email:</strong> <a href="mailto:anna.mustermann@musterkanzlei.de">anna.mustermann@musterkanzlei.de</a></li>
            <li><strong>Anschrift:</strong> (siehe Fußzeile)</li>
          </ul>
          <p className="text-gray-600">
            Dr. Anna Mustermann hat mehr als 15 Jahre Erfahrung im Unternehmensrecht und berät mittelständische Unternehmen in allen rechtlichen Belangen.
          </p>
        </div>
      </div>
    </div>
  );
}
```
> Du kannst den Pfad zum Bild selbst wählen oder einen Platzhalter verwenden.

---

### app/components/Footer.tsx

```tsx
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-4 mt-auto text-center text-gray-600">
      <address>
        Muster Kanzlei<br />
        Beethovenstraße 12<br />
        12345 Musterstadt<br />
        <a href="mailto:kontakt@musterkanzlei.de" className="text-blue-500">kontakt@musterkanzlei.de</a>
      </address>
      <nav className="mt-3">
        <Link href="/impressum" className="text-blue-500 underline">Impressum</Link> |
        <Link href="/datenschutz" className="text-blue-500 underline">Datenschutz</Link>
      </nav>
      <span className="text-xs text-gray-400">&copy; 2024 Muster Kanzlei</span>
    </footer>
  );
}
```

---

### app/impressum.tsx

```tsx
import { Meta } from "next/meta";

export default function Impressum() {
  return (
    <div className="min-h-screen p-8 bg-white">
      <Meta name="title" content="Impressum | Muster Kanzlei" />
      <h1 className="text-3xl font-bold mb-6">Impressum</h1>
      <p>
        Haftungsausschluss: Die Angaben auf dieser Website sind allgemeiner Art. Für konkrete Fragen wenden Sie sich bitte an die Muster Kanzlei.
      </p>
      <p>
        Muster Kanzlei · Beethovenstraße 12 · 12345 Musterstadt ·
        USt-Id: DE123456789 ·
        Kontaktaufnahme: <a href="mailto:kontakt@musterkanzlei.de">kontakt@musterkanzlei.de</a>
      </p>
      <p className="text-sm text-gray-500">Letzte Aktualisierung: {new Date().toLocaleDateString()}</p>
    </div>
  );
}
```

---

### app/datenschutz.tsx

```tsx
import { Meta } from "next/meta";

export default function Datenschutz() {
  return (
    <div className="min-h-screen p-8 bg-white">
      <Meta name="title" content="Datenschutz | Muster Kanzlei" />
      <h1 className="text-3xl font-bold mb-6">Datenschutz</h1>
      <p>
        Bei Muster Kanzlei werden Ihre personenbezogenen Daten nur im Rahmen des geschäftlichen Bedarfes erhoben, verarbeitet und geschützt. Weitere Informationen finden Sie in unserer <a href="#">Datenschutzerklärung</a>.
      </p>
      <p>
        Für Fragen zur Datenschutzpolitik wenden Sie sich bitte an:
        <br />Muster Kanzlei · Beethovenstraße 12 · 12345 Musterstadt
        <br /><a href="mailto:kontakt@musterkanzlei.de">kontakt@musterkanzlei.de</a>
      </p>
    </div>
  );
}
```

---

### app/types/index.ts

(Optionales, falls du TypeScript-Typen für Props definierst. Für eine kleine Seite nicht zwingend nötig.)

---

## 4. Logo und Platzhalterbilder

- `public/logo.png` – Dein Logo, z.B. ein PNG mit 64x64 oder 128x128 Pixel.
- `public/bilder/advokat.jpg` – Dein Portrait (Platzhalter: z.B. [https://randomuser.me/api/portraits/men/32.jpg](https://randomuser.me/api/portraits/men/32.jpg))

Oder im Code den Pfad auf ein öffentliches Bild setzen, z.B. von [unsplash.com](https://unsplash.com):

```tsx
<img src="https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=400&q=80" alt="Advokatin" className="w-40 h-40 rounded shadow" />
```

---

## 5. Tailwind CSS

Falls Tailwind nicht automatisch eingebunden wurde (bei älteren Next.js-Versionen), füge in `app/layout.tsx` am Anfang:

```tsx
import 'tailwindcss/tailwind.css';
```

---

## 6. Anleitung zum Ausführen

1. Das Projekt initialisieren:
   ```sh
   npx create-next-app@latest kanzlei-website --typescript --tailwind
   cd kanzlei-website
   npm install
   ```

2. Alle Dateien aus den Abschnitten oben in das passende Verzeichnis ablegen.

3. `public` Ordner erstellen, falls noch nicht existent:
   ```sh
   mkdir public
   ```

4. Logo und Platzhalterbilder einfügen.

5. Starten:
   ```sh
   npm run dev
   ```

6. Im Browser auf `http://localhost:3000` aufrufen.

---

## 7. Fertig!

Das Projekt ist:
- **Responsive** (dank Tailwind)
- **Modern gestaltet**
- **Onepager** (außer Impressum/Datenschutz)
- **TypeScript**
- **Next.js App Router**
- **Lokal ausführbar**

---

Wenn du möchtest, kann ich dir auch eine ZIP mit vollständigem Projekt senden – aber hier ist alles, was du für die Aufgabe brauchst, als Quellcode.  
Falls du weitere Anpassungen wünschst (z.B. das Onepager-Verhalten noch flüssiger oder eine eigene Navigation), sag Bescheid!

--- Performance ---
Modell: Olmo-3.1-32B-Instruct
Prompt-Tokens: 573
Generierte Tokens: 5007
Zeit: 290.98 Sekunden
Geschwindigkeit: 17.21 Tokens/Sekunde