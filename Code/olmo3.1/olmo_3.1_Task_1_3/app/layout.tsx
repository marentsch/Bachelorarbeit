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