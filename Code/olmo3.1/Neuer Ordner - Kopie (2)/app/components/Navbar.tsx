import { useState } from "react";
import Link from "next/link";

export default function Nav() {
  return (
    <nav className="bg-white shadow sticky top-0 z-50 w-full flex items-center justify-between px-4 py-2">
      <div className="flex items-center space-x-2">
        <img src="/logo.png" alt="Logo" className="h-10 w-10 mx-auto rounded-full" />
        <span className="font-bold text-lg text-gray-800">Muster Kanzlei</span>
      </div>
      <ul className="flex space-x-2">
        <Link href="/">Home</Link>
        <Link href="#kanzlei">Kanzlei</Link>
        <Link href="#beratung">Beratungsschwerpunkte</Link>
        <Link href="#vita">Vita</Link>
      </ul>
      {/* Alternativ: als Hash-Router-Links für Onepager */}
      {/* <Link href="#kanzlei" className="hover:underline">Kanzlei</Link> ... */}
    </nav>
  );
}