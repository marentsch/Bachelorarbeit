import React, { useState, useEffect } from "react";
import { fetchCustomerById, updateCustomer, deleteCustomer } from "../utils/db";

export default function KundenDetail({ params }: { params: { id: string } }) {
  const [customer, setCustomer] = useState<{ id: number, ... } | null>(null);
  const [formData, setFormData] = useState<{ ... }>({});

  useEffect(() => {
    async function loadCustomer() {
      const c = await fetchCustomerById(Number(params.id));
      setCustomer(c[0]);
      if (c[0]) {
        setFormData({
          ...c[0],
          kundenstatus: c[0].kundenstatus,
          unternehmen: c[0].unternehmen || "",
          // alle Felder initialisieren
        });
      }
    }
    loadCustomer();
  }, [params.id]);

  if (!customer) {
    return <div>Loading...</div>;
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateCustomer(Number(params.id), formData);
      setCustomer(await fetchCustomerById(Number(params.id))[0]);
      setFormData(customer);
      alert("Kunde aktualisiert.");
      // nach Save-Redirect oder Nachricht
    } catch (err) {
      alert("Fehler beim Speichern: " + err.message);
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Wollen Sie diesen Kunden wirklich löschen?")) {
      await deleteCustomer(Number(params.id));
      window.location.pathname = "/customers";
    }
  };

  return (
    <div className="max-w-md mx-auto p-8 border rounded shadow">
      <h2 className="text-2xl font-bold mb-4">{customer.vorname} {customer.nachname}</h2>
      <button
        className="float-left px-2 py-1 bg-gray-400 text-white rounded"
        onClick={handleDelete}
      >
        Löschen
      </button>
      <form className="mb-6" onSubmit={handleSave}>
        <div className="mb-2 flex items-start gap-2">
          <label>Vorname</label>
          <input
            type="text"
            name="vorname"
            value={formData.vorname}
            onChange={e => setFormData({ ...formData, vorname: e.target.value })}
            required
            className="w-2/3 px-2 py-1 border border-gray-300"
          />
        </div>
        <div className="mb-2 flex items-start gap-2">
          <label>Nachname</label>
          <input
            type="text"
            name="nachname"
            value={formData.nachname}
            onChange={e => setFormData({ ...formData, nachname: e.target.value })}
            required
            className="w-2/3 px-2 py-1 border border-gray-300"
          />
        </div>
        <div className="mb-2 flex items-start gap-2">
          <label>E-Mail</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={e => setFormData({ ...formData, email: e.target.value })}
            required
            className="w-2/3 px-2 py-1 border border-gray-300"
          />
        </div>
        <div className="mb-2 flex items-start gap-2">
          <label>Telefon</label>
          <input
            type="text"
            name="telefonnummer"
            value={formData.telefonnummer ?? ""}
            onChange={e => setFormData({ ...formData, telefonnummer: e.target.value })}
            className="w-2/3 px-2 py-1 border border-gray-300"
          />
        </div>
        <div className="mb-2 flex items-start gap-2">
          <label>Strasse</label>
          <input
            type="text"
            name="strasse"
            value={formData.strasse ?? ""}
            onChange={e => setFormData({ ...formData, strasse: e.target.value })}
            className="w-2/3 px-2 py-1 border border-gray-300"
          />
        </div>
        <div className="mb-2 flex items-start gap-2">
          <label>Hausnummer</label>
          <input
            type="text"
            name="hausnummer"
            value={formData.hausnummer ?? ""}
            onChange={e => setFormData({ ...formData, hausnummer: e.target.value })}
            className="w-2/3 px-2 py-1 border border-gray-300"
          />
        </div>
        <div className="mb-2 flex items-start gap-2">
          <label>PLZ</label>
          <input
            type="text"
            name="plz"
            value={formData.plz ?? ""}
            onChange={e => setFormData({ ...formData, plz: e.target.value })}
            className="w-2/3 px-2 py-1 border border-gray-300"
          />
        </div>
        <div className="mb-2 flex items-start gap-2">
          <label>Stadt</label>
          <input
            type="text"
            name="stadt"
            value={formData.stadt ?? ""}
            onChange={e => setFormData({ ...formData, stadt: e.target.value })}
            className="w-2/3 px-2 py-1 border border-gray-300"
          />
        </div>
        <div className="mb-2 flex items-start gap-2">
          <label>Unternehmen (optional)</label>
          <input
            type="text"
            name="unternehmen"
            value={formData.unternehmen ?? ""}
            onChange={e => setFormData({ ...formData, unternehmen: e.target.value })}
            className="w-2/3 px-2 py-1 border border-gray-300"
          />
        </div>
        <div className="mb-2 flex items-center gap-2">
          <label>Status</label>
          <select
            name="kundenstatus"
            value={formData.kundenstatus}
            onChange={e => setFormData({ ...formData, kundenstatus: e.target.value })}
            className="w-2/3 px-2 py-1 border border-gray-300"
          >
            <option value="">--</option>
            <option value="aktiv">Aktiv</option>
            <option value="inaktiv">Inaktiv</option>
          </select>
        </div>
        <button type="submit" className="w-full bg-green-500 text-white py-2 px-6 rounded shadow">
          Speichern
        </button>
      </form>
      <div className="mb-6 border-t border-gray-300 p-2 bg-gray-50 rounded">
        {customer.unternehmen && <span>Unternehmen: {customer.unternehmen}</span>}
        {customer.erstellungsdatum && <span>Erstellt am: {new Date(customer.erstellungsdatum).toLocaleDateString()}</span>}
        {customer.letzte_aktualisierung && <span>Letzte Änderung: {new Date(customer.letzte_aktualisierung).toLocaleDateString()}</span>}
      </div>
    </div>
  );
}