'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function KundenSeite() {
  const [kunden, setKunden] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ vorname: '', nachname: '', email: '', telefon: '', strasse_hausnummer: '', plz: '', stadt: '', unternehmen: '', status: 'Aktiv' });
  const [message, setMessage] = useState({ text: '', type: '' });

  const fetchKunden = async () => {
    const res = await fetch(`/api/kunden?search=${search}&status=${statusFilter}`);
    const data = await res.json();
    setKunden(data);
  };

  useEffect(() => { fetchKunden(); }, [search, statusFilter]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/kunden', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    if (res.ok) {
      setMessage({ text: data.message, type: 'success' });
      setShowModal(false);
      fetchKunden();
    } else {
      setMessage({ text: data.error, type: 'error' });
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Kundenverwaltung</h2>
        <button onClick={() => setShowModal(true)} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          + Neuer Kunde
        </button>
      </div>

      {message.text && (
        <div className={`p-4 mb-4 rounded ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message.text}
        </div>
      )}

      <div className="flex gap-4 mb-6">
        <input 
          type="text" placeholder="Suchen..." className="border p-2 rounded w-full" 
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="border p-2 rounded" onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">Alle Status</option>
          <option value="Aktiv">Aktiv</option>
          <option value="Inaktiv">Inaktiv</option>
        </select>
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border-b">Name</th>
              <th className="p-3 border-b">Email</th>
              <th className="p-3 border-b">Status</th>
              <th className="p-3 border-b">Aktionen</th>
            </tr>
          </thead>
          <tbody>
            {kunden.map((k: any) => (
              <tr key={k.id} className="hover:bg-gray-50">
                <td className="p-3 border-b">{k.vorname} {k.nachname}</td>
                <td className="p-3 border-b">{k.email}</td>
                <td className="p-3 border-b">
                  <span className={`px-2 py-1 rounded text-xs ${k.status === 'Aktiv' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                    {k.status}
                  </span>
                </td>
                <td className="p-3 border-b">
                  <Link href={`/kunden/${k.id}`} className="text-blue-600 hover:underline">Details</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">Kunde anlegen</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input required placeholder="Vorname" className="border p-2 rounded" onChange={e => setFormData({...formData, vorname: e.target.value})} />
                <input required placeholder="Nachname" className="border p-2 rounded" onChange={e => setFormData({...formData, nachname: e.target.value})} />
              </div>
              <input required type="email" placeholder="Email" className="border p-2 rounded w-full" onChange={e => setFormData({...formData, email: e.target.value})} />
              <input placeholder="Telefon" className="border p-2 rounded w-full" onChange={e => setFormData({...formData, telefon: e.target.value})} />
              <input placeholder="Straße & Hausnummer" className="border p-2 rounded w-full" onChange={e => setFormData({...formData, strasse_hausnummer: e.target.value})} />
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="PLZ" className="border p-2 rounded" onChange={e => setFormData({...formData, plz: e.target.value})} />
                <input placeholder="Stadt" className="border p-2 rounded" onChange={e => setFormData({...formData, stadt: e.target.value})} />
              </div>
              <input placeholder="Unternehmen (optional)" className="border p-2 rounded w-full" onChange={e => setFormData({...formData, unternehmen: e.target.value})} />
              <select className="border p-2 rounded w-full" onChange={e => setFormData({...formData, status: e.target.value})}>
                <option value="Aktiv">Aktiv</option>
                <option value="Inaktiv">Inaktiv</option>
              </select>
              <div className="flex justify-end gap-2 mt-4">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600">Abbrechen</button>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Speichern</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}