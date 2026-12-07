import { useRouter } from "next/navigation";
import { Kundendaten } from "../repositories/KundenRepository";
import { useEffect, useState } from "react";

type KundendatenType = {
  id: number;
  vorname: string;
  nachname: string;
  email: string;
  telefonnummer: string;
  strasse: string;
  hausnummer: string;
  plz: string;
  stadt: string;
  unternehmen: string;
  kundenstatus: string;
  erstellungsdatum: string;
  letzte_aktualisierung: string;
};

export const KundenDetail: React.FC<{ id: number }> = ({ id }) => {
  const [kunde, setKunde] = useState<KundendatenType | null>(null);
  const [editForm, setEditForm] = useState<{ [k in keyof KundendatenType]?: string | null }>({});
  const router = useRouter();

  useEffect(() => {
    if (router.asPath !== `/kunden/${id}`) return;
    async function fetchKunde() {
      const k = await KundendatenRepository.getCustomerById(id);
      setKunde(k);
      // Formular füllen
      setEditForm(k && {
        vorname: k.vorname,
        nachname: k.nachname,
        email: k.email,
        telefonnummer: k.telefonnummer,
        strasse: k.strasse,
        hausnummer: k.hausnummer,
        plz: k.plz,
        stadt: k.stadt,
        unternehmen: k.unternehmen,
        kundenstatus: k.kundenstatus
      } as any);
    }
    fetchKunde();
  }, [id, router.asPath]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!kunde) return;
    // Pflichtfelder prüfen
    if (!editForm.vorname || !editForm.nachname || !editForm.email) {
      alert("Vorname, Nachname und E-Mail sind Pflichtfelder.");
      return;
    }
    // E-Mail-Überprüfung bei Änderung
    let shouldCheckEmail = false;
    if (editForm.email !== kunde.email) {
      shouldCheckEmail = true;
    }
    try {
      let newData = { ...editForm, ...kunde };
      if (shouldCheckEmail) {
        const exists = await KundendatenRepository.existsByEmail(newData.email);
        if (exists && newData.email !== kunde.email) {
          alert("Diese E-Mail ist bereits vergeben.");
          return;
        }
      }
      newData.kundenstatus = editForm.kundenstatus || kunde.kundenstatus;
      await KundendatenRepository.updateCustomer(id, newData);
      setKunde(await KundendatenRepository.getCustomerById(id));
      setEditForm(newData);
      alert("Daten erfolgreich aktualisiert.");
    } catch (err) {
      alert("Fehler beim Speichern: " + (err.message || "Unbekannter Fehler."));
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Möchtest du diesen Kunden wirklich löschen?")) return;
    try {
      await KundendatenRepository.deleteCustomer(id);
      router.push("/");
    } catch (err) {
      alert("Löschfehler.");
    }
  };

  if (!kunde) {
    return <div>Loading...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto mt-8 p-4 border rounded">
      <h2 className="text-2xl font-semibold mb-4">{kunde.vorname} {kunde.nachname}</h2>
      <button
        onClick={handleDelete}
        className="text-red-600 px-2 py-1 rounded ml-4"
      >
        Lösen
      </button>
      <form onSubmit={handleSubmit} className="mb-6">
        <div>
          <label>Vorname</label>
          <input
            name="vorname"
            value={editForm.vorname ?? ""}
            required
            onChange={handleChange}
            className="p-2 border"
            type="text"
          />
        </div>
        <div>
          <label>Nachname</label>
          <input
            name="nachname"
            value={editForm.nachname ?? ""}
            required
            onChange={handleChange}
            className="p-2 border"
            type="text"
          />
        </div>
        <div>
          <label>E-Mail</label>
          <input
            name="email"
            value={editForm.email ?? ""}
            required
            onChange={handleChange}
            className="p-2 border"
            type="email"
          />
        </div>
        <div>
          <label>Telefon</label>
          <input
            name="telefonnummer"
            value={editForm.telefonnummer ?? ""}
            onChange={handleChange}
            className="p-2 border"
            type="text"
          />
        </div>
        <div className="flex gap-3">
          <div>
            <label>Straße</label>
            <input
              name="strasse"
              value={editForm.strasse ?? ""}
              onChange={handleChange}
              className="p-2 border"
              type="text"
            />
          </div>
          <div>
            <label>Hausnummer</label>
            <input
              name="hausnummer"
              value={editForm.hausnummer ?? ""}
              onChange={handleChange}
              className="p-2 border"
              type="text"
            />
          </div>
          <div>
            <label>PLZ</label>
            <input
              name="plz"
              value={editForm.plz ?? ""}
              required
              onChange={handleChange}
              className="p-2 border"
              type="text"
            />
          </div>
          <div>
            <label>Stadt</label>
            <input
              name="stadt"
              value={editForm.stadt ?? ""}
              required
              onChange={handleChange}
              className="p-2 border"
              type="text"
            />
          </div>
        </div>
        <div>
          <label>Unternehmen (optional)</label>
          <input
            name="unternehmen"
            value={editForm.unternehmen ?? ""}
            onChange={handleChange}
            className="mt-2 p-2 border"
            type="text"
          />
        </div>
        <div className="flex gap-4">
          <label>Status</label>
          <select
            name="kundenstatus"
            value={editForm.kundenstatus ?? kunde.kundenstatus}
            onChange={handleChange}
            className="p-2 border"
          >
            <option value="">(Beliebiger)</option>
            <option value="Aktiv">Aktiv</option>
            <option value="Inaktiv">Inaktiv</option>
          </select>
        </div>
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">Speichern</button>
        <button type="button" onClick={() => setEditForm({})} className="px-2 py-1 bg-gray-500 text-gray-300 rounded">
          Zurück zur Übersicht
        </button>
      </form>
      <div className="mb-6 text-sm text-gray-500">
        <b>Erstellungsdatum:</b> {kunde.erstellungsdatum}
        <br />
        <b>Letzte Aktualisierung:</b> {kunde.letzte_aktualisierung}
      </div>
    </div>
  );
};

export default KundenDetail;