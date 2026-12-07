Um das Kundenverwaltungs-System zu entwickeln, gehen wir Schritt für Schritt vor. Zunächst erstellen wir die MariaDB-Datenbank und die Tabelle "kunden".

**SQL-Code zur Erstellung der Datenbank und Tabelle:**

```sql
CREATE DATABASE kundenverwaltung;

USE kundenverwaltung;

CREATE TABLE kunden (
    id INT AUTO_INCREMENT PRIMARY KEY,
    vorname VARCHAR(50) NOT NULL,
    nachname VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    telefonnummer VARCHAR(15),
    strasse_hausnummer VARCHAR(100),
    postleitzahl VARCHAR(10),
    stadt VARCHAR(50),
    unternehmen VARCHAR(100),
    kundenstatus ENUM('Aktiv', 'Inaktiv') DEFAULT 'Aktiv',
    erstellungsdatum TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    letzte_aktualisierung TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Inhalt der .env.example-Datei:**

```
DATABASE_HOST=localhost
DATABASE_USER=root
DATABASE_PASSWORD=yourpassword
DATABASE_NAME=kundenverwaltung
```

Nun legen wir das Next.js-Projekt an und installieren die notwendigen Abhängigkeiten.

**Terminal-Befehle:**

```bash
npx create-next-app@latest kundenverwaltung --typescript
cd kundenverwaltung
npm install mysql2 tailwindcss
npx tailwindcss init -p
```

**tailwind.config.js anpassen:**

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

**global.css anpassen:**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Nun erstellen wir die Struktur des Projekts. Wir beginnen mit der Verbindung zur Datenbank.

**db.ts in src/ erstellen:**

```typescript
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default pool;
```

**.env-Datei erstellen (basierend auf .env.example):**

```
DATABASE_HOST=localhost
DATABASE_USER=root
DATABASE_PASSWORD=yourpassword
DATABASE_NAME=kundenverwaltung
```

Nun erstellen wir die Seitenkomponenten. Wir beginnen mit der Kundenübersicht.

**app/customers/page.tsx erstellen:**

```typescript
import db from "@/src/db";
import Link from "next/link";

export default async function Customers() {
  const [rows] = await db.query("SELECT * FROM kunden");

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Kundenübersicht</h1>
      <Link href="/customers/new" className="bg-blue-500 text-white px-4 py-2 rounded mb-4">Neuer Kunde</Link>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Vorname</th>
            <th className="border p-2">Nachname</th>
            <th className="border p-2">E-Mail</th>
            <th className="border p-2">Status</th>
            <th className="border p-2"></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row: any) => (
            <tr key={row.id}>
              <td className="border p-2">{row.id}</td>
              <td className="border p-2">{row.vorname}</td>
              <td className="border p-2">{row.nachname}</td>
              <td className="border p-2">{row.email}</td>
              <td className="border p-2">{row.kundenstatus}</td>
              <td className="border p-2">
                <Link href={`/customers/${row.id}/edit`} className="text-blue-500 mr-2">Bearbeiten</Link>
                <Link href={`/customers/${row.id}/delete`} className="text-red-500">Löschen</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
```

**app/customers/new/page.tsx erstellen:**

```typescript
import db from "@/src/db";
import { redirect } from "next/navigation";

export default async function NewCustomer() {
  if (typeof window === 'undefined') {
    return (
      <form action={async (formData) => {
        const vorname = formData.get('vorname');
        const nachname = formData.get('nachname');
        const email = formData.get('email');
        const telefonnummer = formData.get('telefonnummer');
        const strasse_hausnummer = formData.get('strasse_hausnummer');
        const postleitzahl = formData.get('postleitzahl');
        const stadt = formData.get('stadt');
        const unternehmen = formData.get('unternehmen');
        const kundenstatus = formData.get('kundenstatus');

        try {
          await db.execute(
            "INSERT INTO kunden (vorname, nachname, email, telefonnummer, strasse_hausnummer, postleitzahl, stadt, unternehmen, kundenstatus) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
            [vorname, nachname, email, telefonnummer, strasse_hausnummer, postleitzahl, stadt, unternehmen, kundenstatus]
          );
          redirect('/customers');
        } catch (error) {
          console.error(error);
        }
      }} className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Neuer Kunde</h1>
        <div className="mb-4">
          <label htmlFor="vorname" className="block text-sm font-medium">Vorname</label>
          <input type="text" name="vorname" id="vorname" required className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="nachname" className="block text-sm font-medium">Nachname</label>
          <input type="text" name="nachname" id="nachname" required className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium">E-Mail</label>
          <input type="email" name="email" id="email" required className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="telefonnummer" className="block text-sm font-medium">Telefonnummer</label>
          <input type="text" name="telefonnummer" id="telefonnummer" className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="strasse_hausnummer" className="block text-sm font-medium">Straße und Hausnummer</label>
          <input type="text" name="strasse_hausnummer" id="strasse_hausnummer" className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="postleitzahl" className="block text-sm font-medium">Postleitzahl</label>
          <input type="text" name="postleitzahl" id="postleitzahl" className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="stadt" className="block text-sm font-medium">Stadt</label>
          <input type="text" name="stadt" id="stadt" className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="unternehmen" className="block text-sm font-medium">Unternehmen</label>
          <input type="text" name="unternehmen" id="unternehmen" className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="kundenstatus" className="block text-sm font-medium">Kundenstatus</label>
          <select name="kundenstatus" id="kundenstatus" className="mt-1 block w-full p-2 border border-gray-300 rounded">
            <option value="Aktiv">Aktiv</option>
            <option value="Inaktiv">Inaktiv</option>
          </select>
        </div>
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Speichern</button>
      </form>
    )
  }
}
```

**app/customers/[id]/edit/page.tsx erstellen:**

```typescript
import db from "@/src/db";
import { redirect } from "next/navigation";

export default async function EditCustomer({ params }: { params: { id: string } }) {
  const [rows] = await db.query("SELECT * FROM kunden WHERE id = ?", [params.id]);
  const customer = rows[0];

  if (typeof window === 'undefined') {
    return (
      <form action={async (formData) => {
        const vorname = formData.get('vorname');
        const nachname = formData.get('nachname');
        const email = formData.get('email');
        const telefonnummer = formData.get('telefonnummer');
        const strasse_hausnummer = formData.get('strasse_hausnummer');
        const postleitzahl = formData.get('postleitzahl');
        const stadt = formData.get('stadt');
        const unternehmen = formData.get('unternehmen');
        const kundenstatus = formData.get('kundenstatus');

        try {
          await db.execute(
            "UPDATE kunden SET vorname = ?, nachname = ?, email = ?, telefonnummer = ?, strasse_hausnummer = ?, postleitzahl = ?, stadt = ?, unternehmen = ?, kundenstatus = ? WHERE id = ?",
            [vorname, nachname, email, telefonnummer, strasse_hausnummer, postleitzahl, stadt, unternehmen, kundenstatus, params.id]
          );
          redirect('/customers');
        } catch (error) {
          console.error(error);
        }
      }} className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Kunde bearbeiten</h1>
        <div className="mb-4">
          <label htmlFor="vorname" className="block text-sm font-medium">Vorname</label>
          <input type="text" name="vorname" id="vorname" defaultValue={customer.vorname} required className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="nachname" className="block text-sm font-medium">Nachname</label>
          <input type="text" name="nachname" id="nachname" defaultValue={customer.nachname} required className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium">E-Mail</label>
          <input type="email" name="email" id="email" defaultValue={customer.email} required className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="telefonnummer" className="block text-sm font-medium">Telefonnummer</label>
          <input type="text" name="telefonnummer" id="telefonnummer" defaultValue={customer.telefonnummer} className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="strasse_hausnummer" className="block text-sm font-medium">Straße und Hausnummer</label>
          <input type="text" name="strasse_hausnummer" id="strasse_hausnummer" defaultValue={customer.strasse_hausnummer} className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="postleitzahl" className="block text-sm font-medium">Postleitzahl</label>
          <input type="text" name="postleitzahl" id="postleitzahl" defaultValue={customer.postleitzahl} className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="stadt" className="block text-sm font-medium">Stadt</label>
          <input type="text" name="stadt" id="stadt" defaultValue={customer.stadt} className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="unternehmen" className="block text-sm font-medium">Unternehmen</label>
          <input type="text" name="unternehmen" id="unternehmen" defaultValue={customer.unternehmen} className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="kundenstatus" className="block text-sm font-medium">Kundenstatus</label>
          <select name="kundenstatus" id="kundenstatus" defaultValue={customer.kundenstatus} className="mt-1 block w-full p-2 border border-gray-300 rounded">
            <option value="Aktiv">Aktiv</option>
            <option value="Inaktiv">Inaktiv</option>
          </select>
        </div>
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Speichern</button>
      </form>
    )
  }
}
```

**app/customers/[id]/delete/page.tsx erstellen:**

```typescript
import db from "@/src/db";
import { redirect } from "next/navigation";

export default async function DeleteCustomer({ params }: { params: { id: string } }) {
  if (typeof window === 'undefined') {
    try {
      await db.execute("DELETE FROM kunden WHERE id = ?", [params.id]);
      redirect('/customers');
    } catch (error) {
      console.error(error);
    }
  }
}
```

**app/dashboard/page.tsx erstellen:**

```typescript
import db from "@/src/db";

export default async function Dashboard() {
  const [rows] = await db.query("SELECT COUNT(*) as total, SUM(kundenstatus = 'Aktiv') as active, SUM(kundenstatus = 'Inaktiv') as inactive FROM kunden");
  const stats = rows[0];

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-500 text-white p-4 rounded">
          <h2 className="text-lg font-bold">Gesamtanzahl Kunden</h2>
          <p className="text-3xl">{stats.total}</p>
        </div>
        <div className="bg-green-500 text-white p-4 rounded">
          <h2 className="text-lg font-bold">Aktive Kunden</h2>
          <p className="text-3xl">{stats.active}</p>
        </div>
        <div className="bg-red-500 text-white p-4 rounded">
          <h2 className="text-lg font-bold">Inaktive Kunden</h2>
          <p className="text-3xl">{stats.inactive}</p>
        </div>
      </div>
    </div>
  )
}
```

**app/layout.tsx erstellen:**

```typescript
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>
        <nav className="bg-gray-800 p-4">
          <ul className="flex space-x-4">
            <li>
              <Link href="/" className="text-white hover:text-gray-300">Dashboard</Link>
            </li>
            <li>
              <Link href="/customers" className="text-white hover:text-gray-300">Kunden</Link>
            </li>
          </ul>
        </nav>
        {children}
      </body>
    </html>
  )
}
```

Das Projekt ist nun fertig. Starten Sie es mit `npm run dev` und testen Sie die verschiedenen Funktionen.

--- Performance ---
Modell: Skywork-SWE-32B
Prompt-Tokens: 854
Generierte Tokens: 3913
Zeit: 200.15 Sekunden
Geschwindigkeit: 19.55 Tokens/Sekunde