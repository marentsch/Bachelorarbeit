import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <head>
        <title>Wetteranwendung</title>
        <meta name="description" content="Suche das Wetter für jede Stadt" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-gradient-to-br from-blue-50 to-sky-100 min-h-screen">
        {children}
      </body>
    </html>
  )
}