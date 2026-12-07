import React from "react";
import { fetchCustomers } from "../utils/db";

interface Stats {
  aktiv: number;
  inaktiv: number;
  gesamt: number;
}

export default function Dashboard() {
  const [stats, setStats] = React.useState<Stats>({ aktiv: 0, inaktiv: 0, gesamt: 0 });

  React.useEffect(() => {
    async function loadStats() {
      const all = await fetchCustomers();
      const aktiv = all.filter(c => c.kundenstatus === "aktiv").length;
      const inaktiv = all.length - aktiv;
      setStats({ aktiv, inaktiv, gesamt: all.length });
    }
    loadStats();
  }, []);

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Kundenverwaltung</h1>
      <div className="bg-white p-6 rounded shadow mx-auto max-w-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Statistiken</h2>
            <div className="flex items-center space-x-2">
              <span>Aktive Kunden:</span>
              <span className="text-green-600">{stats.aktiv}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>Inaktive Kunden:</span>
              <span className="text-red-600">{stats.inaktiv}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>Gesamt:</span>
              <span className="font-bold">{stats.gesamt}</span>
            </div>
          </div>
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700"
            href="/customers"
          >
            Kundenübersicht
          </button>
        </div>
        <div className="mt-6">
          <h3>Zusätzliche Statistiken (z.B. nach Stadt, Unternehmen etc.)</h3>
          {/* Hier könnt ihr Statistiken nach Stadt, Branche etc. einbauen */}
        </div>
      </div>
    </div>
  );
}