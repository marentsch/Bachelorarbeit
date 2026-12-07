import { useState } from 'react';

interface CustomerFormProps {
  customer?: any;
  onSubmit: (data: any) => void;
  onCancel?: () => void;
}

export default function CustomerForm({ customer, onSubmit, onCancel }: CustomerFormProps) {
  const [formData, setFormData] = useState({
    vorname: customer?.vorname || '',
    nachname: customer?.nachname || '',
    email: customer?.email || '',
    telefonnummer: customer?.telefonnummer || '',
    strasse: customer?.strasse || '',
    hausnummer: customer?.hausnummer || '',
    plz: customer?.plz || '',
    stadt: customer?.stadt || '',
    unternehmen: customer?.unternehmen || '',
    kundenstatus: customer?.kundenstatus || 'Aktiv',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">
        {customer ? 'Kunde bearbeiten' : 'Neuen Kunden anlegen'}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          name="vorname"
          value={formData.vorname}
          onChange={handleChange}
          required
          placeholder="Vorname"
          className="border border-gray-300 p-2 rounded"
        />
        <input
          name="nachname"
          value={formData.nachname}
          onChange={handleChange}
          required
          placeholder="Nachname"
          className="border border-gray-300 p-2 rounded"
        />
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="E-Mail"
          className="border border-gray-300 p-2 rounded"
        />
        <input
          name="telefonnummer"
          value={formData.telefonnummer}
          onChange={handleChange}
          placeholder="Telefonnummer"
          className="border border-gray-300 p-2 rounded"
        />
        <input
          name="strasse"
          value={formData.strasse}
          onChange={handleChange}
          required
          placeholder="Straße"
          className="border border-gray-300 p-2 rounded"
        />
        <input
          name="hausnummer"
          value={formData.hausnummer}
          onChange={handleChange}
          required
          placeholder="Hausnummer"
          className="border border-gray-300 p-2 rounded"
        />
        <input
          name="plz"
          value={formData.plz}
          onChange={handleChange}
          required
          placeholder="PLZ"
          className="border border-gray-300 p-2 rounded"
        />
        <input
          name="stadt"
          value={formData.stadt}
          onChange={handleChange}
          required
          placeholder="Stadt"
          className="border border-gray-300 p-2 rounded"
        />
        <input
          name="unternehmen"
          value={formData.unternehmen}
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

      <div className="flex space-x-4 pt-4">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {customer ? 'Speichern' : 'Anlegen'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
          >
            Abbrechen
          </button>
        )}
      </div>
    </form>
  );
}