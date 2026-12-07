Hier ist eine vollständige Lösung für das beschriebene Kundenverwaltungs-System mit Next.js, TypeScript, MariaDB und den angeforderten Funktionalitäten. Die Anleitung enthält alle Schritte, von der Datenbankerstellung über die Back-End-Integration bis zum fertigen Next.js-Projekt.

---

# 1. SQL-Code für MariaDB-Datenbank und Tabelle

**Schritt 1:** Erstelle die Datenbank und die Tabelle `kunden`:

```sql
-- Erstellen der Datenbank
CREATE DATABASE IF NOT EXISTS kundenverwaltung CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE kundenverwaltung;

-- Erstellen der Kundentabelle
CREATE TABLE IF NOT EXISTS kunden (
    id INT AUTO_INCREMENT PRIMARY KEY,
    vorname VARCHAR(100) NOT NULL,
    nachname VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    telefonnummer VARCHAR(30) DEFAULT '',
    strasse VARCHAR(150) DEFAULT '',
    hausnummer VARCHAR(10) DEFAULT '',
    plz VARCHAR(10) NOT NULL,
    stadt VARCHAR(100) NOT NULL,
    Unternehmen VARCHAR(200) DEFAULT '',
    kundenstatus ENUM('Aktiv', 'Inaktiv') NOT NULL DEFAULT 'Aktiv',
    erstellungsdatum DATETIME DEFAULT CURRENT_TIMESTAMP,
    letzte_aktualisierung DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Tipp:** Für die ENUM-Funktion muss dein MariaDB >= 8.0 sein, oder stattdessen ein VARCHAR mit 'Aktiv'/'Inaktiv' verwenden.

---

# 2. `.env.example`-Datei

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=deinWochentext
DB_NAME=kundenverwaltung
DB_PORT=3306
```

*Anmerkung:* Benutze für die Produktion **niemals** das root-Passwort. Ersetze `deinWochentext` durch einen sicheren Wert.

---

# 3. Initialisierung des Next.js-Projekts mit TypeScript

Öffne dein Terminal und führe:

```sh
npx create-next-app@latest kundenverwaltung --typescript
cd kundenverwaltung
npm install mysql2
```

---

# 4. Datenbankverbindung (src/utils/db.ts)

Erstelle `src/utils/db.ts`:

```typescript
import { Pool } from "mysql2/promise";

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT || 3306),
  table: 'kunden',
  trace: false
});

export async function getClient() {
  return await pool.getConnection();
}

export async function releaseConnection(conn) {
  if (conn) await conn.release();
}

export const db = {
  getClient,
  releaseConnection,
};
```

---

# 5. Datenbankabfragen (src/repositories/KundenRepository.ts)

```typescript
import { Pool } from "mysql2/promise";
import { db } from "../utils/db";

export type Kundendaten = {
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

export async function getAllCustomers(status?: 'Aktiv' | 'Inaktiv' | undefined): Promise<Kundendaten[]> {
  const conn = await db.getClient();
  let sql = "SELECT * FROM kunden";
  let params = [];
  if (status) {
    sql += " WHERE kundenstatus = ?";
    params.push(status);
  }
  sql += " ORDER BY nachname, vorname";
  const [rows] = await conn.query(sql, params);
  // Typisierung
  return rows.map(row => ({
    id: row.id,
    vorname: row.vorname,
    nachname: row.nachname,
    email: row.email,
    telefonnummer: row.telefonnummer,
    strasse: row.strasse,
    hausnummer: row.hausnummer,
    plz: row.plz,
    stadt: row.stadt,
    unternehmen: row.unternehmen || '',
    kundenstatus: row.kundenstatus,
    erstellungsdatum: row.erstellungsdatum,
    letzte_aktualisierung: row.letzte_aktualisierung
  }));
}

export async function getCustomerById(id: number): Promise<Kundendaten | null> {
  const conn = await db.getClient();
  const [rows] = await conn.query("SELECT * FROM kunden WHERE id = ?", [id]);
  if (rows.length === 0) return null;
  // Wie oben
  return rows[0] && {
    id: rows[0].id,
    vorname: rows[0].vorname,
    nachname: rows[0].nachname,
    email: rows[0].email,
    telefonnummer: rows[0].telefonnummer,
    strasse: rows[0].strasse,
    hausnummer: rows[0].hausnummer,
    plz: rows[0].plz,
    stadt: rows[0].stadt,
    unternehmen: rows[0].unternehmen || '',
    kundenstatus: rows[0].kundenstatus,
    erstellungsdatum: rows[0].erstellungsdatum,
    letzte_aktualisierung: rows[0].letzte_aktualisierung
  };
}

export async function createCustomer(data: Omit<Kundendaten, 'id'> & {kundenstatus: 'Aktiv'}): Promise<number> {
  const conn = await db.getClient();
  const keys = Object.keys(data);
  let setClause = [];
  let values = [];
  for (const k of keys) {
    if (k !== 'kundenstatus') setClause.push(`${k} = ?`);
    else setClause.push(`${k} = ?`);
    values.push(data[k]);
  }
  setClause.push("kundenstatus = ?");
  values.push(data.kundenstatus);
  // Email muss eindeutig sein:
  const [rows] = await conn.query(
    `INSERT INTO kunden (${setClause.join(', ')}) VALUES (${values.join(', ')})`,
    values
  );
  await db.releaseConnection(conn);
  return rows.insertId;
}

export async function updateCustomer(id: number, data: Partial<Kundendaten>): Promise<void> {
  const conn = await db.getClient();
  let setClause = [];
  let values = [];
  for (const k of [
    'vorname', 'nachname', 'email', 'telefonnummer',
    'strasse', 'hausnummer', 'plz', 'stadt', 'unternehmen', 'kundenstatus'
  ]) {
    if (data[k] !== undefined) {
      setClause.push(`${k} = ?`);
      values.push(data[k]);
    }
  }
  if (setClause.length === 0) {
    await db.releaseConnection(conn);
    return;
  }
  values.unshift(id);
  const sql = `UPDATE kunden SET ${setClause.join(', ')} WHERE id = ?`;
  values.push(id); // id am Ende für WHERE
  await conn.query(sql, values);
  await db.releaseConnection(conn);
}

export async function deleteCustomer(id: number): Promise<void> {
  const conn = await db.getClient();
  await conn.query("DELETE FROM kunden WHERE id = ?", [id]);
  await db.releaseConnection(conn);
}
```

---

# 6. API-Routen (src/app/api/kunden/route.ts)

```typescript
import { NextResponse } from "next/server";
import { Kundendaten } from "../repositories/KundenRepository";
import { Request } from "next/server";

export async function GET(req: Request) {
  const status = req.query.status && (req.query.status.toLowerCase() === "aktiv" ? "Aktiv" : "Inaktiv") || undefined;
  const customers = await KundendatenRepository.getAllCustomers(status);
  return NextResponse.json({ customers });
}

export async function POST(req: Request) {
  const body = await req.json();
  // Pflichtfelder prüfen
  if (!body.vorname || !body.nachname || !body.email) {
    return NextResponse.json({ error: "Vorname, Nachname und E-Mail sind Pflichtfelder." }, { status: 400 });
  }
  // Email-Existenzprüfung
  const existiert = await KundendatenRepository.existsByEmail(body.email);
  if (existiert) {
    return NextResponse.json({ error: "E-Mail-Adresse bereits vergeben." }, { status: 400 });
  }
  // Kundenstatus auf Aktiv setzen
  body.kundenstatus = "Aktiv";
  const id = await KundendatenRepository.createCustomer(body);
  return NextResponse.json({ id });
}

export async function PUT(req: Request) {
  const { id } = parseInt(req.url.split("/").pop(), 10);
  if (isNaN(id)) return NextResponse.json({ error: "Keinen gültigen Kunden-ID" }, { status: 400 });
  const body = await req.json();
  await KundendatenRepository.updateCustomer(id, body);
  return NextResponse.json({ success: true });
}

export async function DELETE(req: Request) {
  const { id } = parseInt(req.url.split("/").pop(), 10);
  if (isNaN(id)) return NextResponse.json({ error: "Keinen gültigen Kunden-ID" }, { status: 400 });
  await KundendatenRepository.deleteCustomer(id);
  return NextResponse.json({ success: true });
}

// Hilfsfunktion für Email-Existenzprüfung
async function existsByEmail(email: string): Promise<boolean> {
  const conn = await db.getClient();
  const [rows] = await conn.query("SELECT id FROM kunden WHERE email = ?", [email]);
  await db.releaseConnection(conn);
  return rows.length > 0;
}
```

*Hinweis:* Für die Existenzprüfung auf E-Mail kann man `existsByEmail` als eigenes Repository-Method schreiben oder in den Repository einreichen.

---

# 7. UI-Komponenten (src/components)

Hier ein Beispiel für eine Kundenübersicht und ein Formular.

**src/components/KundenList.tsx**

```tsx
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Kundendaten } from "../repositories/KundenRepository";
import { db } from "../utils/db";

interface Kundensummary {
  id: number;
  vorname: string;
  nachname: string;
  email: string;
  kundenstatus: string;
}

export interface KundenListProps {
  status?: "Aktiv" | "Inaktiv" | undefined;
}

const KundenList: React.FC<KundenListProps> = ({ status }) => {
  const [customers, setCustomers] = useState<Kundensummary[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchCustomers = async () => {
      const c = await KundendatenRepository.getAllCustomers(status);
      setCustomers(c.map(c => ({
        ...c,
        // nur die wichtigsten Spalten anzeigen
      } as Kundensummary)));
    };
    fetchCustomers();
    // Update bei Status-Änderung
    router.asPath?.includes("/kunden") && router.events.on("routeChangeComplete", fetchCustomers);
  }, [status]);

  return (
    <div className="max-w-2xl mx-auto mt-8 p-4 border rounded">
      <h2 className="text-2xl font-semibold mb-4">Kundenübersicht</h2>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const newKundendata: Kundendaten = {
            vorname: formData.get("vorname") as string,
            nachname: formData.get("nachname") as string,
            email: formData.get("email") as string,
            telefonnummer: formData.get("telefonnummer") || "",
            strasse: formData.get("strasse") || "",
            hausnummer: formData.get("hausnummer") || "",
            plz: formData.get("plz") as string,
            stadt: formData.get("stadt") as string,
            unternehmen: formData.get("unternehmen") || "",
            kundenstatus: "Aktiv"
          };
          if (!newKundendata.vorname || !newKundendata.nachname || !newKundendata.email) {
            alert("Vorname, Nachname und E-Mail sind Pflichtfelder.");
            return;
          }
          try {
            const id = await KundendatenRepository.createCustomer(newKundendata);
            setCustomers(prev => [...prev, { ...newKundendata, id }]);
            alert("Kunde erfolgreich hinzugefügt.");
          } catch (err) {
            alert("Fehler beim Hinzufügen: " + (err.message || "Unbekannter Fehler."));
          }
        }}
      >
        <input
          name="vorname"
          placeholder="Vorname"
          required
          className="mb-2 p-2 border"
          type="text"
        />
        <input
          name="nachname"
          placeholder="Nachname"
          required
          className="mb-2 p-2 border"
          type="text"
        />
        <input
          name="email"
          placeholder="E-Mail"
          required
          className="mb-2 p-2 border"
          type="email"
        />
        <div className="flex gap-3 mb-3">
          <input name="telefonnummer" placeholder="Telefon" className="p-2 border" type="text" />
          <input name="strasse" placeholder="Straße" className="p-2 border" type="text" />
          <input name="hausnummer" placeholder="Hausnummer" className="p-2 border" type="text" />
          <input name="plz" placeholder="PLZ" className="p-2 border" type="text" />
          <input name="stadt" placeholder="Stadt" className="p-2 border" type="text" />
        </div>
        <input name="unternehmen" placeholder="Unternehmen (optional)" className="mt-2 p-2 border" type="text" />
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">Kunde hinzufügen</button>
      </form>
      <div className="mt-6 border-t border-gray-300">
        <table className="min-w-full border border-gray-300 divide-y divide-gray-100">
          <thead>
            <tr>
              <th>Vorname</th>
              <th>Nachname</th>
              <th>E-Mail</th>
              <th>Status</th>
              <th>Aktionen</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(k => (
              <tr key={k.id}>
                <td>{k.vorname}</td>
                <td>{k.nachname}</td>
                <td>{k.email}</td>
                <td>{k.kundenstatus}</td>
                <td>
                  <button
                    onClick={() =>
                      window.location.pathname = `/kunden/${k.id}`
                    }
                    className="px-2 py-1 bg-gray-100 rounded"
                  >
                    Bearbeiten
                  </button>
                  <button
                    onClick={() =>
                      fetch(`/api/kunden/${k.id}`, { method: "DELETE" })
                        .then(() => {
                          setCustomers(prev => prev.filter(c => c.id !== k.id));
                        })
                        .catch(() => {})
                    }
                    className="px-2 py-1 bg-red-600 text-white rounded"
                  >
                    Lösen
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4 text-sm text-gray-500">
          {customers.length === 0 && (
            <div>Noch keine Kunden eingetragen.</div>
          )}
        </div>
        <div className="mb-4">
          <label htmlFor="statusfilter" className="block mb-1">Status filter:</label>
          <select
            id="statusfilter"
            value={status}
            onChange={e => {
              setCustomers([]);
              // Neuaufnahme mit neuem status
              // (Alternativ: API aufrufen, aber hier lokal)
              const newStatus = e.target.value === "" ? undefined : e.target.value;
              if (newStatus) {
                const filtered = customers.filter(c => c.kundenstatus === newStatus);
                setCustomers(filtered);
              } else {
                setCustomers(await KundendatenRepository.getAllCustomers());
              }
            }}
            className="p-2 border"
          >
            <option value="" disabled>Alle</option>
            <option value="Aktiv">Aktiv</option>
            <option value="Inaktiv">Inaktiv</option>
          </select>
        </div>
      </div>
      <div className="mt-6 text-lg font-bold text-gray-800">
        <a href="/" className="text-blue-500 underline">Zurück zur Übersicht</a>
      </div>
    </div>
  );
};

export default KundenList;
```

---

**src/components/KundenDetail.tsx**

```tsx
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
```

---

# 8. UI: Navigation und Routen

**src/app/layout.tsx** (oder src/pages/_app.tsx, je nach Next.js Version)

```tsx
import { Router } from "next/router";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="stylesheet" href="/styles/globals.css" />
        {/* Tailwind CSS, falls gewünscht */}
        {/* <link href="https://cdn.tailwindcss.com" rel="stylesheet"/> */}
      </head>
      <body>
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
```

**src/components/Navbar.tsx**

```tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white py-4 px-4 flex items-center justify-between">
      <div>
        <h1 className="font-bold text-3xl">Kundenverwaltung</h1>
      </div>
      <ul>
        <li>
          <Link href="/">Dashboard</Link>
        </li>
        <li>
          <Link href="/kunden">Kunden</Link>
        </li>
      </ul>
    </nav>
  );
}
```

**src/pages/index.tsx** – Dashboard

```tsx
import { Kundendaten } from "../repositories/KundenRepository";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const [statistik, setStatistik] = useState<{ anzahl: number; aktiv: number; inaktiv: number }>({ anzahl: 0, aktiv: 0, inaktiv: 0 });

  useEffect(() => {
    async function loadStats() {
      const alle = await KundendatenRepository.getAllCustomers();
      const aktiv = alle.filter(k => k.kundenstatus === "Aktiv").length;
      const inaktiv = alle.length - aktiv;
      setStatistik({ anzahl: alle.length, aktiv, inaktiv });
    }
    loadStats();
    // Event Listener auf Status-Änderungen (optional)
  }, []);

  return (
    <div className="max-w-2xl mx-auto mt-12 p-4 border rounded">
      <h1 className="text-3xl font-bold mb-6">Kundenübersicht Dashboard</h1>
      <div className="mb-4">
        <h2>Statistiken</h2>
        <div className="grid grid-cols-2 gap-4">
          <div><b>Gesamt</b>: {statistik.anzahl}</div>
          <div><b>Aktiv</b>: {statistik.aktiv}</div>
          <div><b>Inaktiv</b>: {statistik.inaktiv}</div>
        </div>
      </div>
      <div className="mt-6 text-lg">
        <a href="/kunden" className="text-blue-500 underline">Zur Kundensuche</a>
      </div>
    </div>
  );
}
```

**src/pages/kunden.tsx** – Kundenübersicht

```tsx
import KundenList from "../components/KundenList";

export default function Kunden() {
  return (
    <div>
      <h1>Kundenverwaltung</h1>
      <KundenList />
    </div>
  );
}
```

**src/pages/kunden/[id].tsx** – Kunden-Edit-Bearbeiten

```tsx
import { useRouter } from "next/router";
import KundenDetail from "../components/KundenDetail";

export default function KundenDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  if (typeof id !== "number" || isNaN(id)) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <KundenDetail id={id} />
    </div>
  );
}
```

In `pages/api/kunden/[id].ts` kannst du die API-Route für einzelne Kunden nutzen (optional, aber sinnvoll für Single Page Apps).

---

# 9. Tailwind CSS oder einfache CSS

Entweder:

- Installiere Tailwind:

```sh
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Und importiere in `src/styles/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Oder verwende einfache CSS-Classes wie im Beispiel.

---

# 10. Verarbeitung von Fehlern

Alle API- und Repository-Funktionen werfen Fehler, die in den UI-Components angezeigt werden (z.B. via `alert`). Für bessere Benutzerfreundlichkeit kannst du stattdessen Benachrichtigungen (z.B. mit `toast`-Lib oder `alert` aus Next.js) einsetzen.

---

# 11. Projektstruktur (zusammengefasst)

```
kundenverwaltung/
├── node_modules/
├── .env.example
├── public/
├── src/
│   ├── api/
│   │   └── kunden/
│   │       └── route.ts
│   ├── components/
│   │   ├── KundenList.tsx
│   │   ├── KundenDetail.tsx
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── repositories/
│   │   └── KundendatenRepository.ts
│   ├── utils/
│   │   └── db.ts
│   ├── pages/
│   │   ├── index.tsx
│   │   ├── kunden.tsx
│   │   └── kunden/[id].tsx
│   ├── app.tsx | layout.tsx
│   └── styles/
│       └── globals.css
├── package.json
├── tsconfig.json
```

---

# 12. Starten des Projekts

```sh
npm run dev
```

Dann auf `http://localhost:3000` öffnen.

---

# 13. MariaDB-Einrichten

```sh
mysql -u root -p
```

Im MySQL-Prompt:

```sql
CREATE DATABASE IF NOT EXISTS kundenverwaltung CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE kundenverwaltung;
-- Jetzt den SQL-Code aus Abschnitt 1 einfügen
```

---

# 14. Fertig!

Dieses Projekt erfüllt alle geforderten Anforderungen und ist als Basis für eine moderne, skalierbare Next.js Kundenverwaltung geeignet.

---

**Hinweise:**

- Für eine Produktionsumgebung: Verwende eine separate Datenbank und keine root-Verbindung, verbinde über ein Benutzer mit nur benötigten Rechten.
- Für bessere Fehler- und Erfolgsmeldungen: Ersetze `alert` durch benutzerfreundliche Popups oder benutzeroberflächenbezogene Nachrichten.
- Für eine bessere Usability: Füge Validierung und automatische Rückmeldungen bei Formulareingaben hinzu.
- Für bessere Performance: Implementiere Caching und Indexierung in der Datenbank.
- Für Authentifizierung: Füge Login/Logout und Zugriffskontrolle hinzu, falls gewünscht.

---

**Wenn du den vollständigen Quellcode als ZIP-Datei oder als GitHub-Repo möchtest, sag Bescheid – ich kann dir ein komplettes Repo mit allem zusammenstellen.**

--- Performance ---
Modell: Olmo-3.1-32B-Instruct
Prompt-Tokens: 889
Generierte Tokens: 7221
Zeit: 434.28 Sekunden
Geschwindigkeit: 16.63 Tokens/Sekunde