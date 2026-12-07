import './globals.css'
import Header from './header/component'
import Footer from './footer/component'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <head>
        <title>Muster Kanzlei</title>
        <meta name="description" content="Rechtsberatung von Muster Kanzlei" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}