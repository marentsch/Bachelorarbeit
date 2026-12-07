import { useState } from 'react';

interface CustomerFormProps {
  customer?: {
    id?: number;
    vorname: string;
    nachname: string;
    email: string;
    telefonnummer?: string;
    strasse: string;
    hausnummer: string;
    plz: string;
    stadt: string;
    unternehmen?: string;
    kundenstatus: 'Aktiv' | 'Inaktiv';
  };
  onSubmit: (data: any) => Promise<void>;
  onCancel?: () => void;
}

export default function CustomerForm({ customer, onSubmit, onCancel }: CustomerFormProps) {
  const [formData, setFormData] = useState(
    customer || {
      vorname: '',
      nachname: '',
      email: '',
      telefonnummer: '',
      strasse: '',
      hausnummer: '',
      plz: '',
      stadt: '',
      unternehmen: '',
      kundenstatus: 'Aktiv',
    }
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.vorname || !formData.nachname || !formData.email) {
      setError('Vorname, Nachname und E-Mail sind erforderlich.');
      return;
    }

    setLoading(true);
    try {
      await onSubmit(formData);
    } catch (err) {
      setError('Fehler beim Speichern des Kunden.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">
        {customer ? 'Kunden bearbeiten' : 'Neuen Kunden anlegen'}
      </h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="vorname"
            value={formData.vorname}
            onChange={handleChange}
            placeholder="Vorname"
            required
            className="border border-gray-300 p-2 rounded"
          />
          <input
            name="nachname"
            value={formData.nachname}
            onChange={handleChange}
            placeholder="Nachname"
            required
            className="border border-gray-300 p-2 rounded"
          />
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="E-Mail"
            required
            className="border border-gray-300 p-2 rounded"
          />
          <input
            name="telefonnummer"
            value={formData.telefonnummer || ''}
            onChange={handleChange}
            placeholder="Telefonnummer"
            className="border border-gray-300 p-2 rounded"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            name="strasse"
            value={formData.strasse}
            onChange={handleChange}
            placeholder="Straße"
            required
            className="border border-gray-300 p-2 rounded"
          />
          <input
            name="hausnummer"
            value={formData.hausnummer}
            onChange={handleChange}
            placeholder="Hausnummer"
            required
            className="border border-gray-300 p-2 rounded"
          />
          <input
            name="plz"
            value={formData.plz}
            onChange={handleChange}
            placeholder="PLZ"
            required
            className="border border-gray-300 p-2 rounded"
          />
          <input
            name="stadt"
            value={formData.stadt}
            onChange={handleChange}
            placeholder="Stadt"
            required
            className="border border-gray-300 p-2 rounded"
          />
          <input
            name="unternehmen"
            value={formData.unternehmen || ''}
            onChange={handleChange}
            placeholder="Unternehmen"
            className="border border-gray-300 p-2 rounded"
          />
          <select
            name="kundenstatus"
            value={formData.kundenstatus}
            onChange={handleChange}
            className="border border-gray-300 p-2 rounded"
          >
            <option value="Aktiv">Aktiv</option>
            <option value="Inaktiv">Inaktiv</option>
          </select>
        </div>

        <div className="flex justify-between mt-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
          >
            Abbrechen
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Speichern...' : customer ? 'Aktualisieren' : 'Anlegen'}
          </button>
        </div>
      </form>
    </div>
  );
}