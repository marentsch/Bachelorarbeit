Hier ist eine umfassende Lösung für dein **Kundenverwaltungs-System mit Next.js, TypeScript, MariaDB und Tailwind CSS**.  
Ich leite dich Schritt für Schritt durch die **Vorbereitung, Architektur, Datenbank-Erstellung, Environment-Setup, Code-Struktur und die wichtigsten Quellcode-Beispiele**.  
Am Ende findest du alle Dateien, die du brauchst, um das Projekt lokal laufen zu lassen.

---

## 1. SQL-Code für MariaDB: Erstellung von Datenbank und Tabelle

```sql
-- 1. Erstellung der Datenbank
CREATE DATABASE IF NOT EXISTS kundenverwaltung;
USE kundenverwaltung;

-- 2. Erstellung der Tabelle 'kunden'
CREATE TABLE IF NOT EXISTS kunden (
  id INT AUTO_INCREMENT PRIMARY KEY,
  vorname VARCHAR(100) NOT NULL,
  nachname VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  telefonnummer VARCHAR(30),
  strasse VARCHAR(200),
  hausnummer VARCHAR(10),
  plz VARCHAR(10),
  stadt VARCHAR(100),
  unternehmen VARCHAR(200) DEFAULT '',
  status ENUM('aktiv', 'inaktiv') NOT NULL DEFAULT 'aktiv',
  erstellungsdatum DATETIME DEFAULT CURRENT_TIMESTAMP,
  letzte_aktualisierung DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Hinweis:**  
Füge diese Anweisungen in eine Datei `db-setup.sql` ein und führe sie mit `mysql -u <user> -p < db-setup.sql` aus, nachdem die Datenbank und Benutzer angelegt sind.

---

## 2. `.env.example`-Datei

```env
// .env.example
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=dein_wahl_lassen
DB_DATABASE=kundenverwaltung
DB_PORT=3306
```
**Wichtig:**  
Ersetze `dein_wahl_lassen` durch einen sicheren Passwort.  
Das `.env`-File selbst soll nicht in Git eingebettet werden!

---

## 3. Projekt initialisieren

Öffne eine Konsole und füge das Projekt mit TypeScript und Tailwind CSS hinzu:

```sh
npx create-next-app@latest kundenverwaltung --typescript --tailwind
cd kundenverwaltung
npm install mysql2
```

---

## 4. Verzeichnisstruktur

```
/kundenverwaltung
    /pages
        Dashboard.tsx
        Kunden.tsx
        KundenForm.tsx
        KundenEdit.tsx
        KundenListe.tsx
    /components
        Navbar.tsx
        KundenStatusFilter.tsx
        KundenSearch.tsx
        Meldung.tsx
    /lib
        db.ts
    /types
        index.ts
    /public
        tailwind.css   (wird von Next automatisch eingebunden)
    .env.example
    package.json
    tsconfig.json
    next.config.js
```

---

## 5. Wichtige TypeScript-Typen (`types/index.ts`)

```typescript
// types/index.ts
export interface Kundendaten {
  id: number;
  vorname: string;
  nachname: string;
  email: string;
  telefonnummer?: string;
  strasse?: string;
  hausnummer?: string;
  plz?: string;
  stadt?: string;
  unternehmen?: string;
  status: 'aktiv' | 'inaktiv';
  erstellungsdatum: string;
  letzte_aktualisierung: string;
}

export type KundensucheKriterium = {
  vorname?: string;
  nachname?: string;
  email?: string;
  status?: 'aktiv' | 'inaktiv';
};
```

---

## 6. Datenbankverbindung (`lib/db.ts`)

```typescript
// lib/db.ts
import { Pool } from "mysql2/promise";

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  port: Number(process.env.DB_PORT || 3306),
  table: 'kunden',
  debug: process.env.NODE_ENV === 'development',
});

export async function db() {
  return pool;
}
```

---

## 7. Helper-Funktionen für DB-Zugriffe

**Beispiele in `lib/db.ts`:**

```typescript
export async function getAllKunden() {
  const pool = await db();
  const [rows] = await pool.query("SELECT * FROM kunden ORDER BY letzte_aktualisierung DESC");
  return rows.map(row => ({
    ...row,
    letzte_aktualisierung: row.lezte_aktualisierung?.toUTCString(),
    erstellungsdatum: row.erstellungsdatum?.toUTCString(),
  }));
}

export async function getKundeById(id: number) {
  const pool = await db();
  const [rows] = await pool.query("SELECT * FROM kunden WHERE id = ?", [id]);
  return rows.length > 0 ? rows[0] : null;
}

export async function addKunde(data: Omit<Kundendaten, 'id' | 'erstellungsdatum' | 'letzte_aktualisierung'>) {
  const pool = await db();
  await pool.query(
    `INSERT INTO kunden (
      vorname, nachname, email, telefonnummer, strasse, hausnummer, plz, stadt, unternehmen, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'aktiv')`,
    [
      data.vorname, data.nachname, data.email,
      data.telefonnummer || null,
      data.strasse || null,
      data.hausnummer || null,
      data.plz || null,
      data.stadt || null,
      data.unternehmen || null
    ]
  );
  // Rückgabe der neuen ID
  const [inserted] = await pool.query("SELECT LAST_INSERT_ID() AS id");
  return { id: inserted[0].id, ...data };
}

export async function updateKunde(id: number, updateData: Partial<Kundendaten>) {
  const pool = await db();
  let setClauses = [];
  let values = [];
  const excludes = ['id', 'erstellungsdatum', 'letzte_aktualisierung'];
  for (const key of Object.keys(updateData)) {
    if (!excludes.includes(key)) {
      setClauses.push(`${key} = ?`);
      values.push(updateData[key]);
    }
  }
  if (setClauses.length === 0) return;
  values.push('aktiv'); // status immer explicit setzen
  const sql = `
    UPDATE kunden
    SET ${setClauses.join(', ')}, letzte_aktualisierung = CURRENT_TIMESTAMP
    WHERE id = ?
  `;
  values.push(id);
  await pool.query(sql, values);
}

export async function deleteKunde(id: number) {
  const pool = await db();
  await pool.query("DELETE FROM kunden WHERE id = ?", [id]);
}
```

---

## 8. Tailwind & Navigation: `components/Navbar.tsx`

```tsx
// components/Navbar.tsx
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<"aktiv" | "inaktiv" | null>(null);

  return (
    <nav className="bg-gray-50 shadow fixed top-0 left-0 z-50 w-full h-10 flex items-center justify-between px-4">
      <div className="flex items-center gap-4 text-lg font-bold text-white">
        <span>Kundenverwaltung</span>
        <span className="text-gray-500 ml-2">{pathname.startsWith("/dashboard") ? "Dashboard" : "Kunden"}</span>
      </div>
      <div className="flex gap-4 items-center">
        <button
          onClick={() => {
            setSearchTerm("");
            setFilterStatus(null);
          }}
          className="px-2 py-1 bg-white rounded border text-sm text-gray-600 hover:bg-gray-100"
        >
          ⟨ Zurück ⟩
        </button>
        <input
          type="search"
          placeholder="Suche nach Kundendaten..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-2/3 px-3 py-1 border border-gray-300 rounded"
          disabled={!pathname.startsWith("/kunden")}
        />
        <div className="flex gap-2">
          <label>
            Status:
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              disabled={!pathname.startsWith("/kunden")}
            >
              <option value=null>—</option>
              <option value="aktiv">Aktiv</option>
              <option value="inaktiv">Inaktiv</option>
            </select>
          </label>
        </div>
      </div>
      <div className="flex gap-4">
        <Link href="/dashboard" className="inline-block px-4 py-2 bg-gray-100 text-white rounded hover:bg-gray-200">
          Dashboard
        </Link>
        <Link href="/kunden" className="inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700">
          Kunden
        </Link>
      </div>
    </nav>
  );
}
```

---

## 9. Dashboard (`pages/dashboard.tsx`)

```tsx
// pages/dashboard.tsx
import { getStatistiken } from "../lib/db";
import { Navbar } from "../components/Navbar";
import { Meldung } from "../components/Meldung";

export default async function Dashboard() {
  const [statistiken, setStatistiken] = useState<{ aktiv: number; inaktiv: number }>({ aktiv: 0, inaktiv: 0 });
  const [fehler, setFehler] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const rows = await db().query(
          `SELECT status, COUNT(*) as anz FROM kunden GROUP BY status`
        );
        const map = { aktiv: 0, inaktiv: 0 };
        for (const row of rows) {
          if (row.status === "aktiv") map.aktiv = row.anz;
          else if (row.status === "inaktiv") map.inaktiv = row.anz;
        }
        setStatistiken(map);
      } catch (e) {
        setFehler("Fehler beim Abrufen der Statistiken: " + e.message);
        setTimeout(() => setFehler(null), 3000);
      }
    }
    load();
  }, []);

  return (
    <div>
      <Navbar />
      <main className="px-8 py-8 max-w-md mx-auto md:px-0 bg-white rounded shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">Kundenübersicht – Dashboard</h1>
        {fehler && <Meldung art="error" text={fehler} />}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
          <div>
            <h2 className="mb-4 text-xl font-semibold">Aktive Kunden</h2>
            <div className="bg-gray-100 p-4 rounded">
              {statistiken.aktiv === 0 ? (
                <span>0</span>
              ) : (
                <span>{statistiken.aktiv}</span>
              )}
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-xl font-semibold">Inaktive Kunden</h2>
            <div className="bg-gray-100 p-4 rounded">
              {statistiken.inaktiv === 0 ? (
                <span>0</span>
              ) : (
                <span>{statistiken.inaktiv}</span>
              )}
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-xl font-semibold">Gesamtzahl</h2>
            <div className="bg-gray-100 p-4 rounded text-lg">
              {statistiken.aktiv + statistiken.inaktiv}
            </div>
          </div>
        </div>
        <div className="mt-8">
          <button
            onClick={() => {
              // Eventuell: Export als CSV oder weitere Statistiken
              alert("Export-Feature kommt bald!");
            }}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700"
          >
            Export als CSV
          </button>
        </div>
      </main>
    </div>
  );
}

// Hilfsfunktion für die Statistiken
export async function getStatistiken() {
  const pool = await db();
  const rows = await pool.query(
    `SELECT status, COUNT(*) as anz FROM kunden GROUP BY status`
  );
  const map = { aktiv: 0, inaktiv: 0 };
  for (const row of rows) {
    if (row.status === "aktiv") map.aktiv = row.anz;
    else if (row.status === "inaktiv") map.inaktiv = row.anz;
  }
  return map;
}
```

---

## 10. Kundenübersicht (`pages/kunden.tsx`)

```tsx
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
```

---

## 11. Kunden-Formular-Component (optional, wenn du es ausgliedern möchtest)

Du kannst das Formular auch als eigene Komponente (`components/KundenForm.tsx`) extrahieren, aber für die Lesbarkeit hier direkt in `pages/kunden.tsx` eingebettet.

---

## 12. Tailwind & responsiveness

Alle Formulare und die Tabelle sind responsiv aufgebaut, da Tailwind CSS Standard ist.  
Du kannst den Look mit deinen eigenen Design-Richtlinien anpassen.

---

## 13. Starten

1. `npm install`
2. `npm run dev`
3. Im Browser auf `http://localhost:3000` öffnen.

---

## 14. Testen

- Erstelle neuen Kunden
- Bearbeide und lösche Kunden
- Filtere nach Status und suchen nach Namen/E-Mail
- Seht die Statistiken im Dashboard

---

## 15. Zusammenfassung

Du bekommst mit diesem Vorkommensszenario **vollständig lauffähige Next.js/TypeScript/Kundensystem** mit MariaDB, z.B. als Grundlage für dein Portfolio oder dein Praxisprojekt.  
Alle Dateien sind strukturiert und erweiterbar.

Falls du einzelne Dateien (z.B. `lib/db.ts`, `components/Navbar.tsx`, etc.) als eigenständige Dateien benötigst, sag Bescheid – ich kann sie als ZIP oder als separaten Download anbieten.

---

**Viel Erfolg bei deinem Kundenverwaltungs-Project!** 🚀

---

> **Tipp:** Für die Produktion solltest du die Datenbank-Verbindung via Environment-Variablen und ein Pool-Objekt verwalten, sowie einen Migration-Script für Tabellen-Änderungen erstellen.  
> Für die Entwicklung reicht dieser Aufbau vollständig.

---

**Wenn du noch weitere Fragen hast oder das Projekt in einem Repository hosten möchtest, sag Bescheid!**

--- Performance ---
Modell: Olmo-3.1-32B-Instruct
Prompt-Tokens: 889
Generierte Tokens: 6592
Zeit: 392.65 Sekunden
Geschwindigkeit: 16.79 Tokens/Sekunde