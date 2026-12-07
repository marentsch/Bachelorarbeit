import { Kundendaten } from "../repositories/KundenRepository";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const [statistik, setStatistik] = useState<{ anzahl: number; aktiv: number; inaktiv: number }>({ anzahl: 0, aktiv: 0, inaktiv: 0 });

  useEffect(() => {
    async function loadStats() {
      const alle = await KundendatenRepository.getAllCustomers();
      const aktiv = alle.filter(k => k.kundenstatus === "Aktiv").length;
      const inaktiv = alle.length - aktiv;
      setStatistik({ anzahl: alle.length, aktiv, inaktiv });
    }
    loadStats();
    // Event Listener auf Status-Änderungen (optional)
  }, []);

  return (
    <div className="max-w-2xl mx-auto mt-12 p-4 border rounded">
      <h1 className="text-3xl font-bold mb-6">Kundenübersicht Dashboard</h1>
      <div className="mb-4">
        <h2>Statistiken</h2>
        <div className="grid grid-cols-2 gap-4">
          <div><b>Gesamt</b>: {statistik.anzahl}</div>
          <div><b>Aktiv</b>: {statistik.aktiv}</div>
          <div><b>Inaktiv</b>: {statistik.inaktiv}</div>
        </div>
      </div>
      <div className="mt-6 text-lg">
        <a href="/kunden" className="text-blue-500 underline">Zur Kundensuche</a>
      </div>
    </div>
  );
}