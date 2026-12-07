Um die Aufgabe zu erfüllen, werde ich ein Next.js Projekt aufbauen, das die geforderten Funktionen umsetzt. Ich werde dabei TypeScript und Tailwind CSS verwenden. Da es sich um eine Onepager handelt (bis auf Impressum und Datenschutz), wird es sich hauptsächlich um eine einzige Seite handeln, die mit Hilfe von Scrollspy-Navigation gesteuert wird.

**Schritt 1: Setup des Next.js Projekts**

Zuerst erstellen wir ein neues Next.js Projekt. Da wir keine bestehende Next.js Struktur verwenden dürfen, führen wir folgende Befehle aus:

```bash
mkdir muster-kanzlei
cd muster-kanzlei
npx create-next-app@latest . --typescript
```

Im Anschluss installieren wir Tailwind CSS:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Anschließend fügen wir die Tailwind-Direktiven in `./src/app/globals.css` ein:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**Schritt 2: Erstellen der Seitenstruktur**

Wir beginnen mit dem Layout und der Navigationsleiste. In Next.js 13+ wird das Layout in `app/layout.tsx` definiert.

```tsx
// ./src/app/layout.tsx
import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Muster Kanzlei',
  description: 'Webseite der Muster Kanzlei',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body className={inter.className}>
        <header className="bg-gray-800 text-white p-4">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl">Muster Kanzlei</h1>
            <nav>
              <ul className="flex space-x-4">
                <li><a href="#home" className="hover:underline">Home</a></li>
                <li><a href="#kanzlei" className="hover:underline">Kanzlei</a></li>
                <li><a href="#beratungsschwerpunkte" className="hover:underline">Beratungsschwerpunkte</a></li>
                <li><a href="#vita" className="hover:underline">Vita</a></li>
              </ul>
            </nav>
          </div>
        </header>
        {children}
        <footer className="bg-gray-800 text-white text-center py-4 mt-8">
          <p>Muster Kanzlei GmbH | Beispielstraße 1 | 12345 Beispielstadt</p>
          <p>E-Mail: info@muster-kanzlei.de</p>
          <p>
            <a href="/impressum" className="mx-2 hover:underline">Impressum</a>
            <a href="/datenschutz" className="mx-2 hover:underline">Datenschutz</a>
          </p>
        </footer>
      </body>
    </html>
  )
}
```

**Schritt 3: Implementierung der Hauptseite**

Nun erstellen wir die Hauptseite in `./src/app/page.tsx`. Diese Seite enthält die verschiedenen Bereiche (Home, Kanzlei, Beratungsschwerpunkte, Vita) als einzelne Sections.

```tsx
// ./src/app/page.tsx
import { useEffect, useRef } from 'react';

export default function Home() {
  const sections = [
    { id: 'home', title: 'Willkommen bei Muster Kanzlei', content: 'Ihre beschäftigende Beschreibung hier einfügen...' },
    { id: 'kanzlei', title: 'Über uns', content: 'Einführender Text über die Muster Kanzlei...' },
    { id: 'beratungsschwerpunkte', title: 'Unsere Beratungsschwerpunkte', content: '• Punkt 1\n• Punkt 2\n• Punkt 3' },
    { id: 'vita', title: 'Lebenslauf', content: 'Lebenslauf der Person, die hinter der Kanzlei steht...' }
  ];

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      for (const section of sections) {
        const element = sectionRefs.current[section.id];
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            // Aktuelle Sektion markieren, falls gewünscht
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <main className="container mx-auto px-4 py-8">
      {sections.map(section => (
        <section key={section.id} id={section.id} ref={el => sectionRefs.current[section.id] = el} className="mb-12">
          <h2 className="text-3xl font-bold mb-4">{section.title}</h2>
          <div dangerouslySetInnerHTML={{ __html: section.content.replace(/\n/g, '<br>') }}></div>
        </section>
      ))}
    </main>
  );
}
```

**Schritt 4: Erstellen der statischen Seiten**

Für "Impressum" und "Datenschutz" erstellen wir separate Seiten. Diese werden als statische Inhalte bereitgestellt.

```tsx
// ./src/app/impressum/page.tsx
export default function Impressum() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1>Impressum</h1>
      <p>Impressum-Inhalt hier einfügen...</p>
    </main>
  );
}
```

```tsx
// ./src/app/datenschutz/page.tsx
export default function Datenschutz() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1>Datenschutz</h1>
      <p>Datenschutz-Inhalt hier einfügen...</p>
    </main>
  );
}
```

**Schritt 5: Testen und Optimieren**

Nachdem die Grundstruktur implementiert ist, sollten wir die Anwendung starten und testen:

```bash
npm run dev
```

Navigieren Sie zu `http://localhost:3000`, um die Seite anzuzeigen. Stellen Sie sicher, dass alle Links funktionieren und die Seite auf verschiedenen Geräten gut aussieht.

**Schritt 6: Finalisieren**

- Passen Sie die Inhalte (Texte, Bilder, etc.) an Ihre Bedürfnisse an.
- Optimieren Sie das Design und die Benutzererfahrung gemäß Ihren Vorstellungen.
- Stellen Sie sicher, dass alle technischen Anforderungen erfüllt sind (z.B. TypeScript, React, Tailwind CSS).

Mit diesen Schritten haben Sie eine fundierte Grundlage für die Webpräsenz der Muster Kanzlei geschaffen. Sie können nun weiterhin daran arbeiten, um sie individueller und ansprechender zu gestalten.

--- Performance ---
Modell: Skywork-SWE-32B
Prompt-Tokens: 536
Generierte Tokens: 1659
Zeit: 84.45 Sekunden
Geschwindigkeit: 19.64 Tokens/Sekunde