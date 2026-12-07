'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Kunde } from '@/types';

export default function KundenDetail({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [kunde, setKunde] = useState<Kunde | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState<string>('');

  useEffect(() => {
    fetch(`/api/kunden/${params.id}`).then(res => res.json()).then(setKunde);
  }, [params.id]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`/api/kunden/${params.id}`, {
      method: 'PUT',
      body: JSON.stringify(kunde),
    });
    if (res.ok) {
      setMessage('Daten erfolgreich aktualisiert!');
      setIsEditing(false);
    } else {
      setMessage('Fehler beim Speichern.');
    }
    setTimeout(() => setMessage(''), 3000);
  };

  const handleDelete = async () => {
    if (confirm('Kunden wirklich löschen?')) {
      const res = await fetch(`/api/kunden/${params.id}`, { method: 'DELETE' });
      if (res.ok) router.push('/kunden');
    }
  };

  if (!kunde) return <p className="text-center mt-10">Lade Daten...</p>;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Kundendetails</h2>
        <div className="space-x-2">
          {!isEditing ? (
            <button onClick={() => setIsEditing(true)} className="bg-yellow-500 text-white px-4 py-2 rounded">Bearbeiten</button>
          ) : (
            <button onClick={() => setIsEditing(false)} className="bg-gray-500 text-white px-4 py-2 rounded">Abbrechen</button>
          )}
          <button onClick={handleDelete} className="bg-red-600 text-white px-4 py-2 rounded">Löschen</button>
        </div>
      </div>

      {message && <div className="p-3 mb-4 bg-blue-100 text-blue-800 rounded">{message}</div>}

      <form onSubmit={handleSave} className="bg-white p-6 rounded shadow space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Vorname</label>
            <input disabled={!isEditing} value={kunde.vorname} className="border p-2 rounded w-full" 
              onChange={e => setKunde({...kunde, vorname: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium">Nachname</label>
            <input disabled={!isEditing} value={kunde.nachname} className="border p-2 rounded w-full" 
              onChange={e => setKunde({...kunde, nachname: e.target.value})} />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input disabled={!isEditing} type="email" value={kunde.email} className="border p-2 rounded w-full" 
            onChange={e => setKunde({...kunde, email: e.target.value})} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Telefon</label>
            <input disabled={!isEditing} value={kunde.telefon || ''} className="border p-2 rounded w-full" 
              onChange={e => setKunde({...kunde, telefon: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium">Unternehmen</label>
            <input disabled={!isEditing} value={kunde.unternehmen || ''} className="border p-2 rounded w-full" 
              onChange={e => setKunde({...kunde, unternehmen: e.target.value})} />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2">
            <label className="block text-sm font-medium">Straße & Hausnummer</label>
            <input disabled={!isEditing} value={kunde.strasse || ''} className="border p-2 rounded w-full" 
              onChange={e => setKunde({...kunde, strasse: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium">PLZ</label>
            <input disabled={!isEditing} value={kunde.plz || ''} className="border p-2 rounded w-full" 
              onChange={e => setKunde({...kunde, plz: e.target.value})} />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium">Stadt</label>
          <input disabled={!isEditing} value={kunde.stadt || ''} className="border p-2 rounded w-full" 
            onChange={e => setKunde({...kunde, stadt: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium">Status</label>
          <select disabled={!isEditing} value={kunde.status} className="border p-2 rounded w-full" 
            onChange={e => setKunde({...kunde, status: e.target.value as any})}>
            <option value="Aktiv">Aktiv</option>
            <option value="Inaktiv">Inaktiv</option>
          </select>
        </div>
        {isEditing && (
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded font-bold">Speichern</button>
        )}
        <div className="text-xs text-gray-400 pt-4 border-t">
          Erstellt am: {new Date(kunde.erstellt_am!).toLocaleString()} <br/>
          Zuletzt aktualisiert: {new Date(kunde.aktualisiert_am!).toLocaleString()}
        </div>
      </form>
    </div>
  );
}