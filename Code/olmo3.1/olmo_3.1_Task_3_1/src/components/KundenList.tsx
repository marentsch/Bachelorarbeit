import React, { useEffect, useState } from "react";
import { fetchCustomers, statusStringToEnum } from "../utils/db";
import SearchFilter from "./SearchFilter";
import { CustomerForm } from "./KundenForm";

interface CustomerPreview {
  id: number;
  vorname: string;
  nachname: string;
  email: string;
  status: "aktiv" | "inaktiv";
}

export default function KundenList() {
  const [customers, setCustomers] = useState<CustomerPreview[]>([]);
  const [filters, setFilters] = useState<{ vorname: string, nachname: string, email: string, status: "aktiv" | "inaktiv" | "" }>({
    vorname: "", nachname: "", email: "", status: ""
  });

  useEffect(() => {
    fetchCustomers(filters)
      .then(setCustomers);
  }, [filters]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleStatusChange = (e: React.ChangeEvent<select>) => {
    setFilters(prev => ({ ...prev, status: e.target.value }));
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h2 className="text-2xl font-bold mb-4">Kundenübersicht</h2>
      <SearchFilter
        onFilterChange={setFilters}
        statusOptions={["", "aktiv", "inaktiv"]}
        onStatusChange={handleStatusChange}
      />
      <CustomerForm onAddCustomer={async (newData) => {
        const id = await createCustomer(newData);
        setCustomers(prev => [...prev, { ...newData, id }]);
      }} />

      <table className="border border-gray-300 divide-y divide-gray-50">
        <thead>
          <tr>
            <th>ID</th>
            <th>Vorname</th>
            <th>Nachname</th>
            <th>Email</th>
            <th>Telefon</th>
            <th>Status</th>
            <th>Aktionen</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(c => (
            <tr key={c.id} className="bg-gradient-from-tl-gray-50">
              <td>{c.id}</td>
              <td>{c.vorname}</td>
              <td>{c.nachname}</td>
              <td>{c.email}</td>
              <td>{c.telefonnummer ?? ""}</td>
              <td>
                {c.kundenstatus === "aktiv" ? "✅ Aktiv" : "🔴 Inaktiv"}
              </td>
              <td>
                <button
                  className="px-2 py-1 bg-blue-500 text-white rounded shadow hover:bg-blue-700"
                  onClick={() => window.location.assign(`/customer/${c.id}`)}
                >
                  Bearbeiten
                </button>
                <button
                  className="px-2 py-1 bg-red-600 text-white rounded shadow hover:bg-red-800"
                  onClick={async () => {
                    await deleteCustomer(c.id);
                    setCustomers(prev => prev.filter(x => x.id !== c.id));
                  }}
                >
                  Löschen
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}