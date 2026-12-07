import { useState } from "react";

export default function HeroSection() {
  return (
    <section className="mb-12 flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl md:text-6xl font-bold mb-4 text-indigo-700">
        Muster Kanzlei – Ihre Experten für unternehmerisches Recht
      </h1>
      <p className="text-lg md:text-xl text-gray-600 mb-4">
        Individuelle Lösungen für Ihr Unternehmen – Von Gründung bis zur Expansion.
      </p>
    </section>
  );
}