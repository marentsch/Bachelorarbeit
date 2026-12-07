import React from "react";

export default function VitaSection() {
  return (
    <div className="mb-8 text-center">
      <h2 className="text-3xl font-bold mb-4">Unsere Person</h2>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <img src="/bilder/advokat.jpg" alt="Advokatin" className="w-40 h-40 rounded shadow" />
          <h3 className="text-xl font-bold">Dr. Anna Mustermann</h3>
        </div>
        <div className="p-6">
          <ul>
            <li><strong>Geburtsdatum:</strong> 01. Januar 1980</li>
            <li><strong>Ausbildung:</strong> Rechtsanwalt, Fachanwalt für Wirtschaftsrecht</li>
            <li><strong>Email:</strong> <a href="mailto:anna.mustermann@musterkanzlei.de">anna.mustermann@musterkanzlei.de</a></li>
            <li><strong>Anschrift:</strong> (siehe Fußzeile)</li>
          </ul>
          <p className="text-gray-600">
            Dr. Anna Mustermann hat mehr als 15 Jahre Erfahrung im Unternehmensrecht und berät mittelständische Unternehmen in allen rechtlichen Belangen.
          </p>
        </div>
      </div>
    </div>
  );
}