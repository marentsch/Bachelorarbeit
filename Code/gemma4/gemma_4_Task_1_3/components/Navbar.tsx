"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Kanzlei", href: "#kanzlei" },
    { name: "Beratungsschwerpunkte", href: "#schwerpunkte" },
    { name: "Vita", href: "#vita" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
        <div className="text-2xl font-bold text-blue-600 uppercase tracking-tight">
          Muster Kanzlei
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-slate-600 hover:text-blue-600 transition-colors font-medium">
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          <div className="w-6 h-0.5 bg-slate-600 mb-1"></div>
          <div className="w-6 h-0.5 bg-slate-600 mb-1"></div>
          <div className="w-6 h-0.5 bg-slate-600"></div>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t py-4 px-4 flex flex-col space-y-4 shadow-lg">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-slate-600 block py-2">
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}