'use client';
import { useEffect, useState } from 'react';
import { Kunde } from '@/types';
import Link from 'next/link';

export default function KundenListe() {
  const [kunden, setKunden] = useState<Kunde[]>([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState<Kunde>({ 
    vorname: '', nachname: '', email: '', telefon: '', strasse: '', plz: '', stadt: '', unternehmen: '', status: 'Aktiv' 
  });
  const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);

  const loadKunden = async () => {
    const res = await fetch(`/api/kunden?search=${search}&status=${status}`);
    const data = await res.json();
    setKunden(Array.isArray(data) ? data : []);
  };

  useEffect(() => { loadKunden(); }, [search, status]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/kunden', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    if (res.ok) {
      setMessage({ type: 'success', text: 'Kunde erfolgreich angelegt!' });
      setShowModal(false);
      loadKunden();
    } else {
      setMessage({ type: 'error', text: data.error || 'Fehler beim Speichern' });
    }
    setTimeout(() => setMessage(null), 3000);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Kundenverwaltung</h2>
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

      {message && (
        <div className={`p-3 mb-4 rounded ${message.type === 'success' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Status</th>
              <th className="p-3">Aktion</th>
            </tr>
          </thead>
          <tbody>
            {kunden.map(k => (
              <tr key={k.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{k.vorname} {k.nachname}</td>
                <td className="p-3">{k.email}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs ${k.status === 'Aktiv' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {k.status}
                  </span>
                </td>
                <td className="p-3">
                  <Link href={`/kunden/${k.id}`} className="text-blue-600 hover:underline">Details</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-lg w-full max-w-md max-h-screen overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">Neuen Kunden anlegen</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input required placeholder="Vorname" className="border p-2 rounded" onChange={e => setFormData({...formData, vorname: e.target.value})} />
                <input required placeholder="Nachname" className="border p-2 rounded" onChange={e => setFormData({...formData, nachname: e.target.value})} />
              </div>
              <input required type="email" placeholder="Email" className="border p-2 rounded w-full" onChange={e => setFormData({...formData, email: e.target.value})} />
              <input placeholder="Telefon" className="border p-2 rounded w-full" onChange={e => setFormData({...formData, telefon: e.target.value})} />
              <input placeholder="Straße & Hausnummer" className="border p-2 rounded w-full" onChange={e => setFormData({...formData, strasse: e.target.value})} />
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="PLZ" className="border p-2 rounded" onChange={e => setFormData({...formData, plz: e.target.value})} />
                <input placeholder="Stadt" className="border p-2 rounded" onChange={e => setFormData({...formData, stadt: e.target.value})} />
              </div>
              <input placeholder="Unternehmen (Optional)" className="border p-2 rounded w-full" onChange={e => setFormData({...formData, unternehmen: e.target.value})} />
              <select className="border p-2 rounded w-full" onChange={e => setFormData({...formData, status: e.target.value as any})}>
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