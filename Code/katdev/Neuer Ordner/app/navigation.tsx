'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="logo">Muster Kanzlei</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <Link href="#home" className="text-gray-600 hover:text-blue-600">Home</Link>
            <Link href="#kanzlei" className="text-gray-600 hover:text-blue-600">Kanzlei</Link>
            <Link href="#beratung" className="text-gray-600 hover:text-blue-600">Beratungsschwerpunkte</Link>
            <Link href="#vita" className="text-gray-600 hover:text-blue-600">Vita</Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-900"
            >
              {isOpen ? '×' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white py-2 space-y-1">
            <Link href="#home" className="block px-4 py-2 text-gray-600 hover:text-blue-600">Home</Link>
            <Link href="#kanzlei" className="block px-4 py-2 text-gray-600 hover:text-blue-600">Kanzlei</Link>
            <Link href="#beratung" className="block px-4 py-2 text-gray-600 hover:text-blue-600">Beratungsschwerpunkte</Link>
            <Link href="#vita" className="block px-4 py-2 text-gray-600 hover:text-blue-600">Vita</Link>
          </div>
        )}
      </div>
    </nav>
  )
}