import Link from "next/link";
import { useState } from "react";

interface NavigationProps {
  activeSection?: string; // "home", "kanzlei", "services", "vita"
}

const sections = [
  { label: "Home", path: "/" },
  { label: "Kanzlei", path: "/" },
  { label: "Beratungsschwerpunkte", path: "#" },
  { label: "Vita", path: "#" },
  { label: "Impressum", path: "/impressum" },
  { label: "Datenschutz", path: "/datenschutz" },
];

export default function Navigation({ activeSection = "" }: NavigationProps) {
  return (
    <nav className="bg-gray-50 shadow fixed top-0 left-0 z-50 w-full h-8 flex items-center justify-between px-4">
      <div className="container mx-auto flex items-center space-x-4">
        <img
          src="/logo.svg"
          alt="Logo"
          className="h-12 w-12 rounded-full shadow-lg"
          // Ersetze durch dein eigenes Logo
        />
        <div className="flex items-center space-x-2">
          {sections.map((section, idx) => (
            <Link
              key={idx}
              href={section.path}
              className={`inline-block px-3 py-2 rounded bg-white text-gray-800 transition hover:bg-gray-100 ${activeSection === section.label.toLowerCase() ? "text-indigo-700 border indigo-500" : ""}`}
              onClick={(e) => {
                if (section.path.startsWith("/")) e.preventDefault(); // Verhindert Page-Reload für #-Links
              }}
            >
              {section.label}
            </Link>
          ))}
        </div>
      </div>
      {/* Mobile Menu (optional, für kleine Bildschirme) */}
      {window.innerWidth < 768 && (
        <div className="hidden md:flex flex-col items-center space-y-2">
          {sections.map((section) => (
            <Link
              key={idx}
              href={section.path}
              className="inline-block px-2 py-1 border text-gray-600 hover:text-indigo-400"
              onClick={(e) => {
                if (section.path.startsWith("/")) e.preventDefault();
              }}
            >
              {section.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}