import React from "react";

export default function ServicesSection() {
  return (
    <div className="mb-8 text-center">
      <h2 className="text-3xl font-bold mb-4">Beratungsschwerpunkte</h2>
      <ul className="space-y-2">
        <li className="text-gray-600 font-semibold mb-2">
          Gesellschaftsrecht
        </li>
        <li className="text-gray-600 font-semibold mb-2">
          Vertragsrecht
        </li>
        <li className="text-gray-600 font-semibold mb-2">
          Arbeitsrecht
        </li>
        <li className="text-gray-600 font-semibold mb-2">
          Steuerrecht
        </li>
        <li className="text-gray-600 font-semibold mb-2">
          M&A-Beratung
        </li>
      </ul>
    </div>
  );
}