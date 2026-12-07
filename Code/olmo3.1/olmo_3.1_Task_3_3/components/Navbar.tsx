// components/Navbar.tsx
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<"aktiv" | "inaktiv" | null>(null);

  return (
    <nav className="bg-gray-50 shadow fixed top-0 left-0 z-50 w-full h-10 flex items-center justify-between px-4">
      <div className="flex items-center gap-4 text-lg font-bold text-white">
        <span>Kundenverwaltung</span>
        <span className="text-gray-500 ml-2">{pathname.startsWith("/dashboard") ? "Dashboard" : "Kunden"}</span>
      </div>
      <div className="flex gap-4 items-center">
        <button
          onClick={() => {
            setSearchTerm("");
            setFilterStatus(null);
          }}
          className="px-2 py-1 bg-white rounded border text-sm text-gray-600 hover:bg-gray-100"
        >
          ⟨ Zurück ⟩
        </button>
        <input
          type="search"
          placeholder="Suche nach Kundendaten..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-2/3 px-3 py-1 border border-gray-300 rounded"
          disabled={!pathname.startsWith("/kunden")}
        />
        <div className="flex gap-2">
          <label>
            Status:
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              disabled={!pathname.startsWith("/kunden")}
            >
              <option value=null>—</option>
              <option value="aktiv">Aktiv</option>
              <option value="inaktiv">Inaktiv</option>
            </select>
          </label>
        </div>
      </div>
      <div className="flex gap-4">
        <Link href="/dashboard" className="inline-block px-4 py-2 bg-gray-100 text-white rounded hover:bg-gray-200">
          Dashboard
        </Link>
        <Link href="/kunden" className="inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700">
          Kunden
        </Link>
      </div>
    </nav>
  );
}