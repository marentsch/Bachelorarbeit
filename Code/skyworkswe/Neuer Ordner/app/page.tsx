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