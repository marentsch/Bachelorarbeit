'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-blue-600">
            Muster Kanzlei
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="#home" className="text-gray-600 hover:text-blue-600 transition">Home</Link>
            <Link href="#kanzlei" className="text-gray-600 hover:text-blue-600 transition">Kanzlei</Link>
            <Link href="#beratung" className="text-gray-600 hover:text-blue-600 transition">Beratungsschwerpunkte</Link>
            <Link href="#vita" className="text-gray-600 hover:text-blue-600 transition">Vita</Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-blue-600"
          >
            {isOpen ? '×' : '☰'}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden bg-white border-t space-y-1 py-2">
            <Link href="#home" className="block px-4 py-2 text-gray-600 hover:text-blue-600" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="#kanzlei" className="block px-4 py-2 text-gray-600 hover:text-blue-600" onClick={() => setIsOpen(false)}>Kanzlei</Link>
            <Link href="#beratung" className="block px-4 py-2 text-gray-600 hover:text-blue-600" onClick={() => setIsOpen(false)}>Beratungsschwerpunkte</Link>
            <Link href="#vita" className="block px-4 py-2 text-gray-600 hover:text-blue-600" onClick={() => setIsOpen(false)}>Vita</Link>
          </nav>
        )}
      </div>
    </header>
  )
}