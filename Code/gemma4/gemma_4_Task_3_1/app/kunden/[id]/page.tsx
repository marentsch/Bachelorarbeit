'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function KundenDetail({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [kunde, setKunde] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    fetch(`/api/kunden/${params.id}`).then(res => res.json()).then(setKunde);
  }, [params.id]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`/api/kunden/${params.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(kunde),
    });
    if (res.ok) {
      setMessage({ text: 'Kunde erfolgreich aktualisiert', type: 'success' });
      setIsEditing(false);
    } else {
      setMessage({ text: 'Fehler beim Aktualisieren', type: 'error' });
    }
  };

  const handleDelete = async () => {
    if (confirm('Kunden wirklich löschen?')) {
      const res = await fetch(`/api/kunden/${params.id}`, { method: 'DELETE' });
      if (res.ok) router.push('/kunden');
    }
  };

  if (!kunde) return <p className="text-center mt-10">Lädt...</p>;

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Kundendetails</h2>
        <div className="space-x-2">
          <button onClick={() => setIsEditing(!isEditing)} className="bg-yellow-500 text-white px-4 py-2 rounded">
            {isEditing ? 'Abbrechen' : 'Bearbeiten'}
          </button>
          <button onClick={handleDelete} className="bg-red-600 text-white px-4 py-2 rounded">Löschen</button>
        </div>
      </div>

      {message.text && <div className={`p-3 mb-4 rounded ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{message.text}</div>}

      <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-600">Vorname</label>
          <input disabled={!isEditing} value={kunde.vorname} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, vorname: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">Nachname</label>
          <input disabled={!isEditing} value={kunde.nachname} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, nachname: e.target.value})} />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-600">Email</label>
          <input disabled={!isEditing} type="email" value={kunde.email} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, email: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">Telefon</label>
          <input disabled={!isEditing} value={kunde.telefon || ''} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, telefon: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">Unternehmen</label>
          <input disabled={!isEditing} value={kunde.unternehmen || ''} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, unternehmen: e.target.value})} />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-600">Adresse</label>
          <input disabled={!isEditing} value={kunde.strasse_hausnummer || ''} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, strasse_hausnummer: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">PLZ</label>
          <input disabled={!isEditing} value={kunde.plz || ''} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, plz: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">Stadt</label>
          <input disabled={!isEditing} value={kunde.stadt || ''} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, stadt: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">Status</label>
          <select disabled={!isEditing} value={kunde.status} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, status: e.target.value})}>
            <option value="Aktiv">Aktiv</option>
            <option value="Inaktiv">Inaktiv</option>
          </select>
        </div>
        {isEditing && (
          <div className="md:col-span-2 flex justify-end mt-4">
            <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded font-bold">Speichern</button>
          </div>
        )}
      </form>
    </div>
  );
}