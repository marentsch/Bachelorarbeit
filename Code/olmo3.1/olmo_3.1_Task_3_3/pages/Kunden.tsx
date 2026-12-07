// pages/kunden.tsx
import { useState } from "react";
import { Navbar, Kundensuche, KundensucheFilter } from "../components";
import { getAllKunden, addKunde, getKundeById, updateKunde, deleteKunde } from "../lib/db";
import { Meldung } from "../components/Meldung";

export default function Kunden() {
  const [kunden, setKunden] = useState<Kundendaten[]>([]);
  const [formValues, setFormValues] = useState<{ vorname: string; nachname: string; email: string }>({ vorname: "", nachname: "", email: "" });
  const [editId, setEditId] = useState<number | null>(null);
  const [fehler, setFehler] = useState<string | null>(null);
  const [suche, setSuche] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<"aktiv" | "inaktiv" | null>(null);

  useEffect(() => {
    async function loadKunden() {
      try {
        let query = "SELECT * FROM kunden ORDER BY letzte_aktualisierung DESC";
        let params = [];
        if (suche.trim().length > 0) {
          query += ` AND (LOWER(vorname) LIKE ? OR LOWER(nachname) LIKE ? OR LOWER(email) LIKE ?)`;
          params.push(`%${suche.toLowerCase()}%`, `%${suche.toLowerCase()}%`, `%${suche.toLowerCase()}%`);
        }
        if (filterStatus) {
          query += ` AND status = ?`;
          params.push(filterStatus);
        }
        const rows = await db().query(query, params);
        setKunden(rows.map(row => ({
          ...row,
          letzte_aktualisierung: row.lezte_aktualisierung?.toUTCString(),
          erstellungsdatum: row.erstellungsdatum?.toUTCString(),
        })));
      } catch (e) {
        setFehler("Fehler beim Abrufen der Kundendaten: " + e.message);
        setTimeout(() => setFehler(null), 3000);
      }
    }
    loadKunden();
    // Abhängigkeiten
    }, [suche, filterStatus, editId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "id" && editId) {
      // Bearbeitungsmode, alle Felder laden
      setFormValues({
        vorname: (kunden.find(k => k.id === editId) || {})[name] || "",
        nachname: (kunden.find(k => k.id === editId) || {})[name] || "",
        email: (kunden.find(k => k.id === editId) || {})[name] || "",
      });
      return;
    }
    if (["vorname", "nachname", "email"].includes(name)) {
      setFormValues(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleAdd = async () => {
    setFormValues({ vorname: "", nachname: "", email: "" });
    setEditId(null);
  };

  const handleSave = async () => {
    let data: Partial<Kundendaten> = { ...formValues };
    data.vorname = data.vorname.trim();
    data.nachname = data.nachname.trim();
    data.email = data.email.trim();
    if (!data.vorname || !data.nachname || !data.email) {
      setFehler("Vorname, Nachname und E-Mail sind Pflichtfelder.");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) {
      setFehler("Ungültige E-Mail-Adresse.");
      return;
    }
    if (editId) {
      // Update
      try {
        await updateKunde(editId, {
          vorname: data.vorname,
          nachname: data.nachname,
          email: data.email,
          telefonnummer: formValues.telefonnummer || null,
          strasse: formValues.strasse || null,
          hausnummer: formValues.hausnummer || null,
          plz: formValues.plz || null,
          stadt: formValues.stadt || null,
          unternehmen: formValues.unternehmen || null,
        });
        setKunden(await getAllKunden());
        setEditId(null);
        setFehler(null);
      } catch (e) {
        setFehler("Fehler beim Speichern: " + e.message);
      }
    } else {
      // Neuer Eintrag
      try {
        const newKunde = await addKunde({
          vorname: data.vorname,
          nachname: data.nachname,
          email: data.email,
          telefonnummer: formValues.telefonnummer || null,
          strasse: formValues.strasse || null,
          hausnummer: formValues.hausnummer || null,
          plz: formValues.plz || null,
          stadt: formValues.stadt || null,
          unternehmen: formValues.unternehmen || null,
        });
        setKunden(await getAllKunden());
        setFormValues({ vorname: "", nachname: "", email: "" });
        setEditId(null);
        setFehler(null);
        setTimeout(() => {
          alert("Kunde erfolgreich hinzugefügt!");
        }, 0);
      } catch (e) {
        if (e.code === "ER_DUP_ENTRY") {
          setFehler("E-Mail-Adresse ist bereits vergeben.");
        } else {
          setFehler("Fehler beim Hinzufügen: " + e.message);
        }
      }
    }
  };

  const handleEdit = (id: number) => {
    setEditId(id);
    // Formular füllen mit den Daten des ausgewählten Kunden
    const k = kunden.find(k => k.id === id);
    if (k) {
      setFormValues({
        vorname: k.vorname,
        nachname: k.nachname,
        email: k.email,
        telefonnummer: k.telefonnummer,
        strasse: k.strasse,
        hausnummer: k.hausnummer,
        plz: k.plz,
        stadt: k.stadt,
        unternehmen: k.unternehmen,
      });
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Möchtest du diesen Kunden wirklich löschen?")) {
      try {
        await deleteKunde(id);
        setKunden(await getAllKunden());
        setFehler(null);
      } catch (e) {
        setFehler("Fehler beim Löschen: " + e.message);
      }
    }
  };

  return (
    <div>
      <Navbar
        searchTerm={suche}
        filterStatus={filterStatus}
        onSearch={(q) => setSuche(q)}
        onFilter={(s) => setFilterStatus(s)}
      />
      <main className="px-8 py-8 max-w-md mx-auto md:px-0 bg-white rounded shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-center">Kundenverwaltung</h1>

        {fehler && <Meldung art="error" text={fehler} />}

        <div className="mb-6 flex justify-between items-center">
          <button
            onClick={handleAdd}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-700"
          >
            Neuer Kunde
          </button>
          <div>
            <form
              onSubmit={e => {
                e.preventDefault();
                handleSave();
              }}
              className="flex flex-col gap-2 p-4 border rounded shadow mb-4"
            >
              <div>
                <label>Vorname</label>
                <input
                  type="text"
                  name="vorname"
                  value={formValues.vorname}
                  required
                  onChange={handleChange}
                  className="w-2/3 px-3 py-1 border border-gray-300 rounded"
                />
              </div>
              <div>
                <label>Nachname</label>
                <input
                  type="text"
                  name="nachname"
                  value={formValues.nachname}
                  required
                  onChange={handleChange}
                  className="w-2/3 px-3 py-1 border border-gray-300 rounded"
                />
              </div>
              <div>
                <label>E-Mail</label>
                <input
                  type="email"
                  name="email"
                  value={formValues.email}
                  required
                  onChange={handleChange}
                  className="w-2/3 px-3 py-1 border border-gray-300 rounded"
                />
              </div>
              {editId && (
                <div>
                  <button
                    type="button"
                    onClick={() => { setEditId(null); }}
                    className="px-2 py-1 bg-gray-400 text-white rounded ml-2"
                  >
                    Annulieren
                  </button>
                  <button
                    type="submit"
                    className="px-2 py-1 bg-green-500 text-white rounded"
                  >
                    Speichern
                  </button>
                </div>
              ) || (
                <div>
                  <button
                    type="submit"
                    className="px-2 py-1 bg-green-500 text-white rounded"
                  >
                    Hinzufügen
                  </button>
                </div>
              )}
              {editId && (
                <div>
                  <label>Telefonnummer</label>
                  <input
                    type="text"
                    name="telefonnummer"
                    value={formValues.telefonnummer || ""}
                    onChange={handleChange}
                    className="w-2/3 px-3 py-1 border border-gray-300 rounded"
                  />
                </div>
              )}
              {editId && (
                <div>
                  <label>Strasse</label>
                  <input
                    type="text"
                    name="strasse"
                    value={formValues.strasse || ""}
                    onChange={handleChange}
                    className="w-2/3 px-3 py-1 border border-gray-300 rounded"
                  />
                </div>
              )}
              {editId && (
                <div>
                  <label>Hausnummer</label>
                  <input
                    type="text"
                    name="hausnummer"
                    value={formValues.hausnummer || ""}
                    onChange={handleChange}
                    className="w-2/3 px-3 py-1 border border-gray-300 rounded"
                  />
                </div>
              )}
              {editId && (
                <div>
                  <label>PLZ</label>
                  <input
                    type="text"
                    name="plz"
                    value={formValues.plz || ""}
                    onChange={handleChange}
                    className="w-2/3 px-3 py-1 border border-gray-300 rounded"
                  />
                </div>
              )}
              {editId && (
                <div>
                  <label>Stadt</label>
                  <input
                    type="text"
                    name="stadt"
                    value={formValues.stadt || ""}
                    onChange={handleChange}
                    className="w-2/3 px-3 py-1 border border-gray-300 rounded"
                  />
                </div>
              )}
              {editId && (
                <div>
                  <label>Unternehmen (optional)</label>
                  <input
                    type="text"
                    name="unternehmen"
                    value={formValues.unternehmen || ""}
                    onChange={handleChange}
                    className="w-2/3 px-3 py-1 border border-gray-300 rounded"
                  />
                </div>
              )}
            </form>
          </div>
        </div>

        <div className="mt-6 border-t pt-4">
          <h2 className="mb-4 text-lg font-semibold">Kundenliste</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse divide-y divide-gray-50 w-full">
              <thead>
                <tr>
                  <th className="px-4 py-2 text-left">
                    ID
                  </th>
                  <th className="px-4 py-2 text-left">Vorname</th>
                  <th className="px-4 py-2 text-left">Nachname</th>
                  <th className="px-4 py-2 text-left">E-Mail</th>
                  <th className="px-4 py-2 text-center">Status</th>
                  <th className="px-4 py-2 text-center">Aktionen</th>
                </tr>
              </thead>
              <tbody>
                {kunden.map(k => (
                  <tr key={k.id} className="border-b">
                    <td className="px-4 py-2">{k.id}</td>
                    <td className="px-4 py-2">{k.vorname}</td>
                    <td className="px-4 py-2">{k.nachname}</td>
                    <td className="px-4 py-2">{k.email}</td>
                    <td className="px-4 py-2 text-sm">
                      {k.status === "aktiv" ? <span className="text-green-600">aktiv</span> : <span className="text-red-600">inaktiv</span>}
                    </td>
                    <td className="px-4 py-2">
                      <button
                        onClick={() => handleEdit(k.id)}
                        className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-700"
                      >
                        Bearbeiten
                      </button>
                      <button
                        onClick={() => handleDelete(k.id)}
                        className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-700"
                        disabled={k.status === "inaktiv" && confirm("Löschen von inaktiven Kunden ist nicht erlaubt!")}
                      >
                        Löschen
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

// Helper-Komponente für Meldungen
export function Meldung({ art, text }: { art: "error" | "success"; text: string }) {
  return (
    <div className={`py-4 px-6 bg-${art}-100 text-${art} text-center rounded`}>
      {art === "error" ? (
        <span className="font-bold">Fehler</span>
      ) : (
        <span className="font-bold">Erfolg</span>
      )}
      <span>{text}</span>
    </div>
  );
}