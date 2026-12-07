import './globals.css'

export const metadata = {
  title: 'Muster Kanzlei | Rechtliche Beratung',
  description: 'Ihre vertrauenswürdige Kanzlei für umfassende rechtliche Dienstleistungen.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body>
        {children}
      </body>
    </html>
  )
}