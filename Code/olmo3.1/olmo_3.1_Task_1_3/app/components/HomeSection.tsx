import React from "react";

export default function HomeSection() {
  return (
    <div className="mb-8 flex flex-col items-center gap-6">
      <h1 className="text-4xl font-bold mb-4 text-gray-900">Willkommen bei Muster Kanzlei</h1>
      <p className="text-gray-700 mb-4 max-w-2xl">
        Wir bieten Ihnen kompetente juristische Beratung für Unternehmen und Privatpersonen. Unser Team steht Ihnen bei allen rechtlichen Fragen und Herausforderungen zur Verfügung.
      </p>
    </div>
  );
}