import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>
        <nav className="bg-gray-800 p-4">
          <ul className="flex space-x-4">
            <li>
              <Link href="/" className="text-white hover:text-gray-300">Dashboard</Link>
            </li>
            <li>
              <Link href="/customers" className="text-white hover:text-gray-300">Kunden</Link>
            </li>
          </ul>
        </nav>
        {children}
      </body>
    </html>
  )
}