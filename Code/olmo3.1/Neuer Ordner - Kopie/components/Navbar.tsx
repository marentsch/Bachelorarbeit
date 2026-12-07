import type { SiteMeta } from "../types";
import Link from "next/link";

export interface NavbarProps {
  siteTitle: string;
  sections: string[];
  currentSection: string;
}

export default function Navbar({ siteTitle, sections, currentSection }: NavbarProps) {
  return (
    <nav className="bg-white shadow-sm p-4 px-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between h-16">
        <img
          src="/logo.svg"
          alt={siteTitle}
          className="w-12 h-12 rounded-full mx-4"
        />
        <div className="space-x-2">
          <Link href="/" className="font-bold text-lg underline text-blue-500 transition">
            {siteTitle}
          </Link>
          <div className="flex space-x-1">
            {sections.map(section =>
              <Link
                key={section}
                href={section === "home" ? "/" : `/about#${section.toLowerCase()}`}
                className={currentSection === section ? "text-blue-700 font-bold" : "text-blue-500 hover:text-blue-700"}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </Link>
            )}
          </div>
        </div>
      </div>
      <ul className="py-2">
        {sections.map(section =>
          <li key={section} className="px-3 py-2 border-b">
            <Link
              href={section === "home" ? "/" : `/about#${section.toLowerCase()}`}
              className="text-blue-500 hover:text-blue-700"
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}