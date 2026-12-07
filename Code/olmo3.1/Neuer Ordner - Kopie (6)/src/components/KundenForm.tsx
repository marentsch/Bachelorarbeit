import React, { useState } from "react";

interface FormData {
  vorname: string;
  nachname: string;
  email: string;
  telefonnummer?: string;
  strasse?: string;
  hausnummer?: string;
  plz?: string;
  stadt?: string;
  unternehmen?: string;
  kundenstatus?: "aktiv" | "inaktiv";
}

export default function CustomerForm(
  props: {
    onAddCustomer: (data: FormData) => Promise<void>;
    onError?: (msg: string) => void;
  }
) {
  const [formData, setFormData] = useState<FormData>({
    vorname: "",
    nachname: "",
    email: "",
    telefonnummer: "",
    strasse: "",
    hausnummer: "",
    plz: "",
    stadt: "",
    unternehmen: "",
    kundenstatus: "aktiv"
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | select>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      // status als String übergeben, da Enum im DB
      setFormData(prev => ({ ...prev, kundenstatus: value ? "aktiv" : "inaktiv" }));
    } else if (name === "kundenstatus") {
      setFormData(prev => ({ ...prev, kundenstatus: value as "aktiv" | "inaktiv" }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.vorname || !formData.nachname || !formData.email) {
      if (props.onError) props.onError("Vorname, Nachname und E-Mail sind Pflichtfelder.");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email)) {
      if (props.onError) props.onError("Ungültige E-Mail-Adresse.");
      return;
    }
    try {
      await props.onAddCustomer(formData);
      setFormData({
        vorname: "",
        nachname: "",
        email: "",
        telefonnummer: "",
        strasse: "",
        hausnummer: "",
        plz: "",
        stadt: "",
        unternehmen: "",
        kundenstatus: "aktiv"
      });
      if (props.onError) props.onError("Kunde erfolgreich hinzugefügt.");
    } catch (err) {
      if (props.onError) props.onError("Fehler beim Speichern des Kundens: " + err.message);
    }
  };

  return (
    <form className="max-w-md p-8 border rounded shadow" onSubmit={handleSubmit}>
      <div className="mb-4 flex items-start gap-2">
        <label>Vorname</label>
        <input
          type="text"
          name="vorname"
          value={formData.vorname}
          onChange={handleChange}
          required
          className="w-2/3 px-2 py-1 border border-gray-300"
        />
      </div>
      <div className="mb-4 flex items-start gap-2">
        <label>Nachname</label>
        <input
          type="text"
          name="nachname"
          value={formData.nachname}
          onChange={handleChange}
          required
          className="w-2/3 px-2 py-1 border border-gray-300"
        />
      </div>
      <div className="mb-4 flex items-start gap-2">
        <label>E-Mail</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-2/3 px-2 py-1 border border-gray-300"
        />
      </div>
      <div className="mb-4 flex items-start gap-2">
        <label>Telefon</label>
        <input
          type="text"
          name="telefonnummer"
          value={formData.telefonnummer}
          onChange={handleChange}
          className="w-2/3 px-2 py-1 border border-gray-300"
        />
      </div>
      <div className="mb-4 flex items-start gap-2">
        <label>Strasse</label>
        <input
          type="text"
          name="strasse"
          value={formData.strasse}
          onChange={handleChange}
          className="w-2/3 px-2 py-1 border border-gray-300"
        />
      </div>
      <div className="mb-4 flex items-start gap-2">
        <label>Hausnummer</label>
        <input
          type="text"
          name="hausnummer"
          value={formData.hausnummer}
          onChange={handleChange}
          className="w-2/3 px-2 py-1 border border-gray-300"
        />
      </div>
      <div className="mb-4 flex items-start gap-2">
        <label>PLZ</label>
        <input
          type="text"
          name="plz"
          value={formData.plz}
          onChange={handleChange}
          className="w-2/3 px-2 py-1 border border-gray-300"
        />
      </div>
      <div className="mb-4 flex items-start gap-2">
        <label>Stadt</label>
        <input
          type="text"
          name="stadt"
          value={formData.stadt}
          onChange={handleChange}
          className="w-2/3 px-2 py-1 border border-gray-300"
        />
      </div>
      <div className="mb-4 flex items-start gap-2">
        <label>Unternehmen (optional)</label>
        <input
          type="text"
          name="unternehmen"
          value={formData.unternehmen}
          onChange={handleChange}
          className="w-2/3 px-2 py-1 border border-gray-300"
        />
      </div>
      <div className="mb-4 flex items-center gap-2">
        <label>Status</label>
        <select
          name="kundenstatus"
          value={formData.kundenstatus}
          onChange={handleChange}
          className="w-2/3 px-2 py-1 border border-gray-300"
        >
          <option value="">--</option>
          <option value="aktiv">Aktiv</option>
          <option value="inaktiv">Inaktiv</option>
        </select>
      </div>
      <button type="submit" className="w-full bg-blue-500 text-white py-2 px-6 rounded shadow">Speichern</button>
      {formData.vorname === "" || formData.nachname === "" || formData.email === "" &&
        <div className="text-red-500 mt-2 text-center">Bitte alle Pflichtfelder ausfüllen.</div>
      }
    </form>
  );
}