import type { SiteMeta, ContactInfo } from "../types";
import Navbar from "./Navbar";
import Footer from "./Footer";

export interface LayoutProps {
  children: React.ReactNode;
  siteTitle: string;
  siteMeta: SiteMeta;
  contactInfo: ContactInfo;
  currentSection: string;
}

export default function Layout({
  children,
  siteTitle,
  siteMeta,
  contactInfo,
  currentSection,
}: LayoutProps) {
  return (
    <html lang="de">
      <head>
        <title>{siteTitle}</title>
        <meta name="description" content={siteMeta.description} />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
      </head>
      <body className="min-h-screen">
        <Navbar
          siteTitle={siteTitle}
          sections=["Home", "Kanzlei", "Beratungsschwerpunkte", "Vita"]
          currentSection={currentSection}
        />
        <main className="p-8 flex flex-col gap-8">
          {children}
        </main>
        <Footer contactInfo={contactInfo} />
      </body>
    </html>
  );
}