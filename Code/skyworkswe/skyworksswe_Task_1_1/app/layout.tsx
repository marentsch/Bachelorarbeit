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