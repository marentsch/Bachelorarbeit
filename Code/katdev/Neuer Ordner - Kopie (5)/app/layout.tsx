import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <head>
        <title>WetterApp - Aktuelle Wetterdaten</title>
        <meta name="description" content="Erfahre das Wetter für jede Stadt weltweit" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}