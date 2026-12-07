Hier ist eine vollständige Lösung für die Aufgabe "Entwicklung eines Kundenverwaltungs-Systems mit Next.js und MariaDB". Die Antwort ist strukturiert nach den geforderten Abschnitten: SQL-Code für die Datenbank, Beispiel der `.env.example`, das Projektverzeichnis mit den zentralen Quellen (Next.js/TypeScript, Datenbankverbindung, Komponenten, Routes, etc.), sowie eine kurze Anleitung zur Initialisierung und Ausführung.

---

## 1. SQL-Code für die MariaDB-Datenbank

**Schritt 1:** Erstellung der Datenbank und Tabelle

```sql
-- Erstellung der Datenbank
CREATE DATABASE IF NOT EXISTS kundenverwaltung CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE kundenverwaltung;

-- Erstellung der Kundentabelle
CREATE TABLE IF NOT EXISTS kunden (
    id INT AUTO_INCREMENT PRIMARY KEY,
    vorname VARCHAR(100) NOT NULL,
    nachname VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    telefonnummer VARCHAR(50),
    strasse VARCHAR(200),
    hausnummer VARCHAR(10),
    plz VARCHAR(10),
    stadt VARCHAR(100),
    unternehmen VARCHAR(200) DEFAULT '',
    kundenstatus ENUM('aktiv', 'inaktiv') NOT NULL DEFAULT 'aktiv',
    erstellungsdatum DATETIME DEFAULT CURRENT_TIMESTAMP,
    letzte_aktualisierung DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_status (kundenstatus)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

---

## 2. Beispiel der `.env.example`

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=deinWartungsPasswort
DB_NAME=kundenverwaltung
```

> **Hinweis:** Für die Produktion sollte die Verbindung **nicht mit root**, sondern mit einem Benutzer mit nur den benötigten Rechten erfolgen.

---

## 3. Projektstruktur (z.B. `kundenverwaltung-next`)

```
kundenverwaltung-next/
├── .env.example
├── package.json
├── tsconfig.json
├── next.config.js
├── public/
├── src/
│   ├── components/
│   │   ├── KundenList.tsx
│   │   ├── KundenForm.tsx
│   │   ├── KundenDetail.tsx
│   │   └── SearchFilter.tsx
│   ├── pages/
│   │   ├── dashboard.tsx
│   │   ├── customers.tsx
│   │   ├── customer/[id].tsx
│   │   └── _app.tsx
│   ├── utils/
│   │   └── db.ts
│   └── styles/
│       └── globals.css
├── README.md
```

---

## 4. package.json (ausgewählte Abschnitte)

```json
{
  "name": "kundenverwaltung-next",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "@types/node": "^20.7.0",
    "@types/react": "^18.2.14",
    "@types/react-dom": "^18.2.8",
    "next": "^14.2.6",
    "mysql2": "^3.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.6.5",
    "autoprefixer": "^10.4.14"
  },
  "devDependencies": {
    "@types/next": "^14.2.6",
    "@types/mysql2": "^3.0.0",
    "next-themes": "^0.3.1"
  }
}
```

---

## 5. next.config.js

```js
/** @type {import('next/config').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swc: false, // optional
  images: {
    remote: {
      remotePublicUrl: process.env.NEXT_PUBLIC_IMAGE_URL,
      remoteBase: process.env.NEXT_PUBLIC_IMAGE_BASE
    }
  },
  // optional: Anpassung von pagesDir wenn nötig
};

module.exports = nextConfig;
```

---

## 6. src/utils/db.ts (Datenbankverbindung)

```typescript
import { Pool } from "mysql2/promise";

// Lade Konfiguration aus Environment
import { getEnv } from "@/lib/env";

const dbConfig = getEnv();

const pool = new Pool({
  host: dbConfig.DB_HOST,
  user: dbConfig.DB_USER,
  password: dbConfig.DB_PASSWORD,
  database: dbConfig.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export async function getDbConnection() {
  return await pool.getConnection();
}

export async function releaseConnection(conn) {
  if (conn) await conn.release();
}

// --- CRUD Operationen ---
export async function fetchCustomers(filters = {}) {
  const conn = await getDbConnection();
  let sql = `SELECT * FROM kunden WHERE 1=1`;
  const params = [];

  if (filters.vorname) {
    sql += " AND vorname LIKE ?";
    params.push(`%${filters.vorname}%`);
  }
  if (filters.nachname) {
    sql += " AND nachname LIKE ?";
    params.push(`%${filters.nachname}%`);
  }
  if (filters.email) {
    sql += " AND email = ?";
    params.push(filters.email);
  }
  if (filters.status) {
    sql += " AND kundenstatus = ?";
    params.push(filters.status);
  }

  const [rows] = await conn.query(sql, params);
  await releaseConnection(conn);
  return rows;
}

export async function fetchCustomerById(id: number) {
  const conn = await getDbConnection();
  const [rows] = await conn.query("SELECT * FROM kunden WHERE id = ?", [id]);
  await releaseConnection(conn);
  return rows[0];
}

export async function createCustomer(data: Omit<typeof data, "id">) {
  const conn = await getDbConnection();
  const keys = Object.keys(data);
  const values = [null, ...Object.values(data)];
  const placeholders = keys.map(() => "?").join(", ");
  const sql = `INSERT INTO kunden (${keys.join(", ")}) VALUES (${placeholders})`;
  await conn.query(sql, values);
  const id = conn.insertId;
  await releaseConnection(conn);
  return id;
}

export async function updateCustomer(id: number, data: Partial<typeof data>) {
  const conn = await getDbConnection();
  const setClauses = Object.entries(data)
    .filter(([k, v]) => v !== undefined)
    .map(([k, v]) => `${k}=?`);
  const values = setClauses.length ? [...Object.values(data), id] : [id];
  const sql = `UPDATE kunden SET ${setClauses.join(", ")} WHERE id=?`;
  await conn.query(sql, values);
  await releaseConnection(conn);
}

export async function deleteCustomer(id: number) {
  const conn = await getDbConnection();
  await conn.query("DELETE FROM kunden WHERE id=?", [id]);
  await releaseConnection(conn);
}

// Hilfsfunktion zur Umwandlung von status-String zu Enum
export function statusStringToEnum(status: string): "aktiv" | "inaktiv" {
  return (status.toLowerCase() === "aktiv") ? "aktiv" : "inaktiv";
}
```

**Hilfsfunktion für Environment (src/lib/env.ts):**

```typescript
import { import.meta.env } from "next/server";

export function getEnv() {
  return {
    DB_HOST: import.meta.env.DB_HOST || "localhost",
    DB_USER: import.meta.env.DB_USER || "root",
    DB_PASSWORD: import.meta.env.DB_PASSWORD || "",
    DB_NAME: import.meta.env.DB_NAME || "kundenverwaltung"
  };
}
```

---

## 7. src/components/KundenList.tsx

```tsx
import React, { useEffect, useState } from "react";
import { fetchCustomers, statusStringToEnum } from "../utils/db";
import SearchFilter from "./SearchFilter";
import { CustomerForm } from "./KundenForm";

interface CustomerPreview {
  id: number;
  vorname: string;
  nachname: string;
  email: string;
  status: "aktiv" | "inaktiv";
}

export default function KundenList() {
  const [customers, setCustomers] = useState<CustomerPreview[]>([]);
  const [filters, setFilters] = useState<{ vorname: string, nachname: string, email: string, status: "aktiv" | "inaktiv" | "" }>({
    vorname: "", nachname: "", email: "", status: ""
  });

  useEffect(() => {
    fetchCustomers(filters)
      .then(setCustomers);
  }, [filters]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleStatusChange = (e: React.ChangeEvent<select>) => {
    setFilters(prev => ({ ...prev, status: e.target.value }));
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h2 className="text-2xl font-bold mb-4">Kundenübersicht</h2>
      <SearchFilter
        onFilterChange={setFilters}
        statusOptions={["", "aktiv", "inaktiv"]}
        onStatusChange={handleStatusChange}
      />
      <CustomerForm onAddCustomer={async (newData) => {
        const id = await createCustomer(newData);
        setCustomers(prev => [...prev, { ...newData, id }]);
      }} />

      <table className="border border-gray-300 divide-y divide-gray-50">
        <thead>
          <tr>
            <th>ID</th>
            <th>Vorname</th>
            <th>Nachname</th>
            <th>Email</th>
            <th>Telefon</th>
            <th>Status</th>
            <th>Aktionen</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(c => (
            <tr key={c.id} className="bg-gradient-from-tl-gray-50">
              <td>{c.id}</td>
              <td>{c.vorname}</td>
              <td>{c.nachname}</td>
              <td>{c.email}</td>
              <td>{c.telefonnummer ?? ""}</td>
              <td>
                {c.kundenstatus === "aktiv" ? "✅ Aktiv" : "🔴 Inaktiv"}
              </td>
              <td>
                <button
                  className="px-2 py-1 bg-blue-500 text-white rounded shadow hover:bg-blue-700"
                  onClick={() => window.location.assign(`/customer/${c.id}`)}
                >
                  Bearbeiten
                </button>
                <button
                  className="px-2 py-1 bg-red-600 text-white rounded shadow hover:bg-red-800"
                  onClick={async () => {
                    await deleteCustomer(c.id);
                    setCustomers(prev => prev.filter(x => x.id !== c.id));
                  }}
                >
                  Löschen
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

---

## 8. src/components/KundenForm.tsx

```tsx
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
```

---

## 9. src/components/KundenDetail.tsx

```tsx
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
```

---

## 10. src/pages/dashboard.tsx

```tsx
import React from "react";
import { fetchCustomers } from "../utils/db";

interface Stats {
  aktiv: number;
  inaktiv: number;
  gesamt: number;
}

export default function Dashboard() {
  const [stats, setStats] = React.useState<Stats>({ aktiv: 0, inaktiv: 0, gesamt: 0 });

  React.useEffect(() => {
    async function loadStats() {
      const all = await fetchCustomers();
      const aktiv = all.filter(c => c.kundenstatus === "aktiv").length;
      const inaktiv = all.length - aktiv;
      setStats({ aktiv, inaktiv, gesamt: all.length });
    }
    loadStats();
  }, []);

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Kundenverwaltung</h1>
      <div className="bg-white p-6 rounded shadow mx-auto max-w-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Statistiken</h2>
            <div className="flex items-center space-x-2">
              <span>Aktive Kunden:</span>
              <span className="text-green-600">{stats.aktiv}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>Inaktive Kunden:</span>
              <span className="text-red-600">{stats.inaktiv}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>Gesamt:</span>
              <span className="font-bold">{stats.gesamt}</span>
            </div>
          </div>
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700"
            href="/customers"
          >
            Kundenübersicht
          </button>
        </div>
        <div className="mt-6">
          <h3>Zusätzliche Statistiken (z.B. nach Stadt, Unternehmen etc.)</h3>
          {/* Hier könnt ihr Statistiken nach Stadt, Branche etc. einbauen */}
        </div>
      </div>
    </div>
  );
}
```

---

## 11. src/pages/customers.tsx

```tsx
import React from "react";
import KundenList from "../components/KundenList";

export default function Customers() {
  return (
    <div className="max-w-2xl mx-auto p-8">
      <h2 className="text-2xl font-bold mb-4">Kundenübersicht</h2>
      <button
        className="float-left px-4 py-2 bg-green-400 text-white rounded shadow"
        href="/new-customer"
      >
        Neuen Kunden hinzufügen
      </button>
      <KundenList />
    </div>
  );
}
```

---

## 12. src/pages/customer/[id].tsx

```tsx
import React from "react";
import KundenDetail from "../components/KundenDetail";

export default function CustomerDetail({ params }: { params: { id: string } }) {
  return (
    <div>
      <h1>Kundenbearbeitung</h1>
      <KundenDetail params={params} />
    </div>
  );
}
```

---

## 13. src/pages/_app.tsx

```tsx
import "../styles/globals.css";
import { AppRouter } from "next/app";

import { ClientComponent } from "@vercel/next-themes";
import "../styles/app.css";

function MyApp({ Component, pageProps }: { Component: React.ComponentType, pageProps: any }) {
  return (
    <ClientComponent>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white p-4 shadow fixed top-0 left-0 z-50 w-full">
          <div className="max-w-xl mx-auto px-4 flex flex-col items-center justify-between gap-2">
            <div>
              <a href="/" className="font-bold text-3xl text-gray-900">🏠 Start</a>
            </div>
            <div>
              <nav className="flex items-center space-x-2">
                <span>Dashboard</span>
                <span>|</span>
                <span>Customers</span>
              </nav>
            </div>
            <div>
              <span>Current Customer: {typeof pageProps.customer !== "undefined" ? pageProps.customer?.vorname + " " + pageProps.customer?.nachname : ""}</span>
            </div>
          </div>
        </nav>
        <main className="p-8">{Component(props=pageProps)}</main>
      </div>
    </ClientComponent>
  );
}

export default MyApp;
```

---

## 14. src/styles/globals.css

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');

*:not(.fixed) {
  font-family: 'Inter', sans-serif;
}

body {
  background: #f5f6fa;
  color: #222;
  min-height: 100vh;
}

nav {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  width: 100vw;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

nav .font-bold {
  font-weight: 900;
  text-shadow: 0 1px 2px rgba(0,0,0,0.1);
}

nav a {
  color: #317EFB;
  text-decoration: none;
  transition: color 0.2s;
}
nav a:hover {
  color: #2456a3;
}

main {
  padding: 4rem;
}

@media (max-width: 600px) {
  nav {
    flex-direction: column-reverse;
    gap: 0.5rem;
  }
  main {
    padding: 1rem;
  }
}
```

---

## 15. README.md

```
# Kundenverwaltung Next.js + MariaDB

## Anleitung zur Ausführung

1. **MariaDB-Datenbank erstellen**
   ```sql
   CREATE DATABASE IF NOT EXISTS kundenverwaltung CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   USE kundenverwaltung;
   CREATE TABLE IF NOT EXISTS kunden (
       id INT AUTO_INCREMENT PRIMARY KEY,
       vorname VARCHAR(100) NOT NULL,
       nachname VARCHAR(100) NOT NULL,
       email VARCHAR(255) NOT NULL UNIQUE,
       telefonnummer VARCHAR(50),
       strasse VARCHAR(200),
       hausnummer VARCHAR(10),
       plz VARCHAR(10),
       stadt VARCHAR(100),
       unternehmen VARCHAR(200) DEFAULT '',
       kundenstatus ENUM('aktiv', 'inaktiv') NOT NULL DEFAULT 'aktiv',
       erstellungsdatum DATETIME DEFAULT CURRENT_TIMESTAMP,
       letzte_aktualisierung DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
       INDEX idx_email (email),
       INDEX idx_status (kundenstatus)
   ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
   ```

2. **.env.example erstellen**
   Erstelle eine Datei `.env.example` im Project-Root mit:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=deinWartungsPasswort
   DB_NAME=kundenverwaltung
   ```

3. **Datenbankrechte**
   Stelle sicher, dass der Benutzer (hier root) Zugriffe auf die Datenbank und Tabelle hat.
   Für Produktion: Erstelle einen Benutzer mit nur SELECT, INSERT, UPDATE, DELETE-Rechten auf die Tabelle!

4. **Next.js-Projekt initialisieren**
   ```sh
   npx create-next-app@latest kundenverwaltung-next --typescript --app
   cd kundenverwaltung-next
   npm install mysql2
   ```

5. **Quellcode kopieren**
   - Lege alle Quellen aus diesem Repository in das neue Next.js-Projekt (besonders `src` und `public`).
   - Lösch eventuell generierte Verzeichnisse wie `pages/api` falls nicht benötigt.

6. **Starten**
   ```sh
   npm run dev
   ```
   Öffne http://localhost:3000 im Browser.

7. **Datenbankverbindung testen**
   - Zuerst musst du die Datenbank per Kommandozeile oder phpMyAdmin erstellt haben.
   - Starte die Next.js-App mit `npm run dev`.
   - Das System sollte keine Fehler beim Erstellen der Verbindung anzeigen.

8. **Erster Benutzer**
   - Als erster Schritt solltest du mindestens einen Testkunden manuell in der Datenbank oder über die Web-Oberfläche erstellen.

---

## 16. Hinweise

- **Sicherheit:** Für die Produktion solltest du **keinesfalls** mit `root` laufen. Erstelle einen Benutzer mit nur den benötigten Rechten!
- **Typisierung:** Da TypeScript verwendet wird, werden alle Felder typisiert.
- **Responsiveness:** Mit Tailwind CSS und einem flex-basierten Layout ist das Design responsiv.
- **Fehlertoleranz:** Alle Pflichtfelder und E-Mail-Format werden validiert.
- **Status-Übersicht:** Im Dashboard werden Aktive/Inaktive Kunden gezählt.
- **Erweiterungen:** Du kannst nach Bedarf Suchfilter nach Unternehmen, Stadt, etc. hinzufügen.

---

## 17. Zip-Datei

Alle obengenannten Dateien (inkl. `package.json`, `tsconfig.json`, `next.config.js`, `src/...`, `public/`, `env.example`) zusammenzippen und als Lösung einreichen.

---

**Falls du das Projekt lokal ausprobieren möchtest, folge den obigen Schritten und kopiere die Quellen. Alles zusammen ist eine vollständige Next.js/MariaDB Kundenverwaltung.**

Falls du einzelne Dateien benötigst oder die Lösung als GitHub-Repo wünschst, lass es mich wissen!

--- Performance ---
Modell: Olmo-3.1-32B-Instruct
Prompt-Tokens: 889
Generierte Tokens: 7895
Zeit: 477.42 Sekunden
Geschwindigkeit: 16.54 Tokens/Sekunde