import React from "react";
import KundenList from "../components/KundenList";

export default function Customers() {
  return (
    <div className="max-w-2xl mx-auto p-8">
      <h2 className="text-2xl font-bold mb-4">Kundenübersicht</h2>
      <button
        className="float-left px-4 py-2 bg-green-400 text-white rounded shadow"
        href="/new-customer"
      >
        Neuen Kunden hinzufügen
      </button>
      <KundenList />
    </div>
  );
}