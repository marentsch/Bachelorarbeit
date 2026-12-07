'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          Kundenverwaltung
        </Link>

        <nav className="hidden md:flex space-x-6">
          <Link href="/" className="hover:text-blue-200">
            Dashboard
          </Link>
          <Link href="/customers" className="hover:text-blue-200">
            Kunden
          </Link>
        </nav>

        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>

        {isOpen && (
          <nav className="md:hidden absolute top-16 left-0 right-0 bg-blue-600 flex justify-center space-x-6 p-4">
            <Link href="/" className="hover:text-blue-200" onClick={() => setIsOpen(false)}>
              Dashboard
            </Link>
            <Link href="/customers" className="hover:text-blue-200" onClick={() => setIsOpen(false)}>
              Kunden
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}