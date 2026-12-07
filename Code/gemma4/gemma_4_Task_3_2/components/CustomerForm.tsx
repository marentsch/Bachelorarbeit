'use client';
import { useState } from 'react';

export default function CustomerForm({ onClose, refresh, initialData = null }: any) {
  const [formData, setFormData] = useState(initialData || {
    vorname: '', nachname: '', email: '', telefon: '', strasse_hausnummer: '', plz: '', stadt: '', unternehmen: '', status: 'Aktiv'
  });
  const [msg, setMsg] = useState({ type: '', text: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = initialData ? `/api/customers/${initialData.id}` : '/api/customers';
    const method = initialData ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    if (res.ok) {
      setMsg({ type: 'success', text: 'Erfolgreich gespeichert!' });
      setTimeout(() => { refresh(); onClose(); }, 1500);
    } else {
      setMsg({ type: 'error', text: data.error });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <h3 className="text-xl font-bold mb-4">{initialData ? 'Kunde bearbeiten' : 'Neuer Kunde'}</h3>
        {msg.text && <div className={`p-2 mb-4 rounded ${msg.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{msg.text}</div>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input required placeholder="Vorname" className="border p-2 rounded" value={formData.vorname} onChange={e => setFormData({...formData, vorname: e.target.value})} />
          <input required placeholder="Nachname" className="border p-2 rounded" value={formData.nachname} onChange={e => setFormData({...formData, nachname: e.target.value})} />
          <input required type="email" placeholder="E-Mail" className="border p-2 rounded" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
          <input placeholder="Telefon" className="border p-2 rounded" value={formData.telefon} onChange={e => setFormData({...formData, telefon: e.target.value})} />
          <input placeholder="Straße & Hausnummer" className="border p-2 rounded md:col-span-2" value={formData.strasse_hausnummer} onChange={e => setFormData({...formData, strasse_hausnummer: e.target.value})} />
          <input placeholder="PLZ" className="border p-2 rounded" value={formData.plz} onChange={e => setFormData({...formData, plz: e.target.value})} />
          <input placeholder="Stadt" className="border p-2 rounded" value={formData.stadt} onChange={e => setFormData({...formData, stadt: e.target.value})} />
          <input placeholder="Unternehmen (Optional)" className="border p-2 rounded md:col-span-2" value={formData.unternehmen} onChange={e => setFormData({...formData, unternehmen: e.target.value})} />
          <select className="border p-2 rounded md:col-span-2" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
            <option value="Aktiv">Aktiv</option>
            <option value="Inaktiv">Inaktiv</option>
          </select>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600">Abbrechen</button>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Speichern</button>
        </div>
      </form>
    </div>
  );
}