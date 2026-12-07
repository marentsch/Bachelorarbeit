'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import CustomerForm from '@/components/CustomerForm';

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [showModal, setShowModal] = useState(false);

  const fetchCustomers = async () => {
    const res = await fetch(`/api/customers?search=${search}&status=${status}`);
    const data = await res.json();
    setCustomers(data);
  };

  useEffect(() => { fetchCustomers(); }, [search, status]);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Kundenliste</h2>
        <button onClick={() => setShowModal(true)} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          + Neuer Kunde
        </button>
      </div>

      <div className="flex gap-4 mb-6">
        <input 
          type="text" placeholder="Suchen..." 
          className="border p-2 rounded w-full"
          onChange={(e) => setSearch(e.target.value)} 
        />
        <select className="border p-2 rounded" onChange={(e) => setStatus(e.target.value)}>
          <option value="">Alle Status</option>
          <option value="Aktiv">Aktiv</option>
          <option value="Inaktiv">Inaktiv</option>
        </select>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">E-Mail</th>
              <th className="p-3">Status</th>
              <th className="p-3">Aktion</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c: any) => (
              <tr key={c.id} className="border-t">
                <td className="p-3">{c.vorname} {c.nachname}</td>
                <td className="p-3">{c.email}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs ${c.status === 'Aktiv' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {c.status}
                  </span>
                </td>
                <td className="p-3">
                  <Link href={`/customers/${c.id}`} className="text-blue-600 hover:underline">Details</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && <CustomerForm onClose={() => setShowModal(false)} refresh={fetchCustomers} />}
    </div>
  );
}