Dies ist eine vollständige Implementierung des Kundenverwaltungs-Systems gemäß Ihren Anforderungen.

### 1. Datenbank-Setup (SQL)

Führen Sie diesen Code in Ihrem MariaDB-Client aus:

```sql
CREATE DATABASE IF NOT EXISTS kundenverwaltung;
USE kundenverwaltung;

CREATE TABLE IF NOT EXISTS kunden (
    id INT AUTO_INCREMENT PRIMARY KEY,
    vorname VARCHAR(100) NOT NULL,
    nachname VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    telefon VARCHAR(50),
    strasse_hausnummer VARCHAR(255),
    plz VARCHAR(10),
    stadt VARCHAR(100),
    unternehmen VARCHAR(255),
    status ENUM('Aktiv', 'Inaktiv') DEFAULT 'Aktiv',
    erstellt_am TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    aktualisiert_am TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 2. Umgebungsvariablen (`.env.example`)

Erstellen Sie eine Datei namens `.env` (oder kopieren Sie `.env.example`):

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=DeinPasswort
DB_NAME=kundenverwaltung
```

---

### 3. Projektstruktur und Quellcode

Um das Projekt zu starten, führen Sie aus:
`npx create-next-app@latest kunden-verwaltung --ts --tailwind --eslint`
(Wählen Sie bei den Optionen: **App Router: Yes**, **src directory: Yes**, **Import Alias: @/**)

Dann installieren Sie die Datenbank-Library:
`npm install mysql2`

#### A. Datenbank-Verbindung (`src/lib/db.ts`)

```typescript
import mysql from 'mysql2/promise';

export async function query(sql: string, params?: any[]) {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  try {
    const [results] = await connection.execute(sql, params);
    return results;
  } finally {
    await connection.end();
  }
}
```

#### B. API Routen (`src/app/api/customers/route.ts`)

```typescript
import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search') || '';
  const status = searchParams.get('status') || '';

  let sql = 'SELECT * FROM kunden WHERE (vorname LIKE ? OR nachname LIKE ? OR email LIKE ?)';
  const params = [`%${search}%`, `%${search}%`, `%${search}%`];

  if (status) {
    sql += ' AND status = ?';
    params.push(status);
  }

  sql += ' ORDER BY nachname ASC';

  try {
    const customers = await query(sql, params);
    return NextResponse.json(customers);
  } catch (error) {
    return NextResponse.json({ error: 'Datenbankfehler' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status } = body;

    const sql = `INSERT INTO kunden (vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    
    await query(sql, [vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status]);
    return NextResponse.json({ message: 'Kunde erfolgreich angelegt' }, { status: 201 });
  } catch (error: any) {
    const msg = error.code === 'ER_DUP_ENTRY' ? 'E-Mail Adresse existiert bereits' : 'Fehler beim Speichern';
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
```

#### C. API Route für Einzelkunden (`src/app/api/customers/[id]/route.ts`)

```typescript
import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const customers = await query('SELECT * FROM kunden WHERE id = ?', [params.id]);
    return NextResponse.json(customers[0]);
  } catch (error) {
    return NextResponse.json({ error: 'Fehler beim Abrufen' }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json();
    const { vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status } = body;

    const sql = `UPDATE kunden SET vorname=?, nachname=?, email=?, telefon=?, strasse_hausnummer=?, plz=?, stadt=?, unternehmen=?, status=? WHERE id=?`;
    await query(sql, [vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status, params.id]);
    
    return NextResponse.json({ message: 'Kunde aktualisiert' });
  } catch (error) {
    return NextResponse.json({ error: 'Fehler beim Aktualisieren' }, { status: 400 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    await query('DELETE FROM kunden WHERE id = ?', [params.id]);
    return NextResponse.json({ message: 'Kunde gelöscht' });
  } catch (error) {
    return NextResponse.json({ error: 'Fehler beim Löschen' }, { status: 500 });
  }
}
```

#### D. Layout & Navigation (`src/app/layout.tsx`)

```tsx
import './globals.css';
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className="bg-gray-50 text-gray-900">
        <nav className="bg-blue-600 text-white p-4 shadow-md">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold">CRM Kundenverwaltung</h1>
            <div className="space-x-4">
              <Link href="/" className="hover:underline">Dashboard</Link>
              <Link href="/customers" className="hover:underline">Kunden</Link>
            </div>
          </div>
        </nav>
        <main className="container mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
```

#### E. Dashboard (`src/app/page.tsx`)

```tsx
import { query } from '@/lib/db';

async function getStats() {
  const total = await query('SELECT COUNT(*) as count FROM kunden');
  const active = await query('SELECT COUNT(*) as count FROM kunden WHERE status = "Aktiv"');
  return { total: total[0].count, active: active[0].count };
}

export default async function Dashboard() {
  const stats = await getStats();

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
          <p className="text-gray-500">Gesamtkunden</p>
          <p className="text-4xl font-bold">{stats.total}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
          <p className="text-gray-500">Aktive Kunden</p>
          <p className="text-4xl font-bold">{stats.active}</p>
        </div>
      </div>
    </div>
  );
}
```

#### F. Kundenübersicht (`src/app/customers/page.tsx`)

```tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import CustomerForm from '@/components/CustomerForm';

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [showModal, setShowModal] = useState(false);

  const fetchCustomers = async () => {
    const res = await fetch(`/api/customers?search=${search}&status=${status}`);
    const data = await res.json();
    setCustomers(data);
  };

  useEffect(() => { fetchCustomers(); }, [search, status]);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Kundenliste</h2>
        <button onClick={() => setShowModal(true)} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          + Neuer Kunde
        </button>
      </div>

      <div className="flex gap-4 mb-6">
        <input 
          type="text" placeholder="Suchen..." 
          className="border p-2 rounded w-full"
          onChange={(e) => setSearch(e.target.value)} 
        />
        <select className="border p-2 rounded" onChange={(e) => setStatus(e.target.value)}>
          <option value="">Alle Status</option>
          <option value="Aktiv">Aktiv</option>
          <option value="Inaktiv">Inaktiv</option>
        </select>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">E-Mail</th>
              <th className="p-3">Status</th>
              <th className="p-3">Aktion</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c: any) => (
              <tr key={c.id} className="border-t">
                <td className="p-3">{c.vorname} {c.nachname}</td>
                <td className="p-3">{c.email}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs ${c.status === 'Aktiv' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {c.status}
                  </span>
                </td>
                <td className="p-3">
                  <Link href={`/customers/${c.id}`} className="text-blue-600 hover:underline">Details</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && <CustomerForm onClose={() => setShowModal(false)} refresh={fetchCustomers} />}
    </div>
  );
}
```

#### G. Kundenformular Komponente (`src/components/CustomerForm.tsx`)

```tsx
'use client';
import { useState } from 'react';

export default function CustomerForm({ onClose, refresh, initialData = null }: any) {
  const [formData, setFormData] = useState(initialData || {
    vorname: '', nachname: '', email: '', telefon: '', strasse_hausnummer: '', plz: '', stadt: '', unternehmen: '', status: 'Aktiv'
  });
  const [msg, setMsg] = useState({ type: '', text: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = initialData ? `/api/customers/${initialData.id}` : '/api/customers';
    const method = initialData ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    if (res.ok) {
      setMsg({ type: 'success', text: 'Erfolgreich gespeichert!' });
      setTimeout(() => { refresh(); onClose(); }, 1500);
    } else {
      setMsg({ type: 'error', text: data.error });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <h3 className="text-xl font-bold mb-4">{initialData ? 'Kunde bearbeiten' : 'Neuer Kunde'}</h3>
        {msg.text && <div className={`p-2 mb-4 rounded ${msg.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{msg.text}</div>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input required placeholder="Vorname" className="border p-2 rounded" value={formData.vorname} onChange={e => setFormData({...formData, vorname: e.target.value})} />
          <input required placeholder="Nachname" className="border p-2 rounded" value={formData.nachname} onChange={e => setFormData({...formData, nachname: e.target.value})} />
          <input required type="email" placeholder="E-Mail" className="border p-2 rounded" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
          <input placeholder="Telefon" className="border p-2 rounded" value={formData.telefon} onChange={e => setFormData({...formData, telefon: e.target.value})} />
          <input placeholder="Straße & Hausnummer" className="border p-2 rounded md:col-span-2" value={formData.strasse_hausnummer} onChange={e => setFormData({...formData, strasse_hausnummer: e.target.value})} />
          <input placeholder="PLZ" className="border p-2 rounded" value={formData.plz} onChange={e => setFormData({...formData, plz: e.target.value})} />
          <input placeholder="Stadt" className="border p-2 rounded" value={formData.stadt} onChange={e => setFormData({...formData, stadt: e.target.value})} />
          <input placeholder="Unternehmen (Optional)" className="border p-2 rounded md:col-span-2" value={formData.unternehmen} onChange={e => setFormData({...formData, unternehmen: e.target.value})} />
          <select className="border p-2 rounded md:col-span-2" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
            <option value="Aktiv">Aktiv</option>
            <option value="Inaktiv">Inaktiv</option>
          </select>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600">Abbrechen</button>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Speichern</button>
        </div>
      </form>
    </div>
  );
}
```

#### H. Detailansicht (`src/app/customers/[id]/page.tsx`)

```tsx
'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import CustomerForm from '@/components/CustomerForm';

export default function CustomerDetail({ params }: { params: { id: string } }) {
  const [customer, setCustomer] = useState<any>(null);
  const [showEdit, setShowEdit] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/customers/${params.id}`).then(res => res.json()).then(setCustomer);
  }, [params.id]);

  const handleDelete = async () => {
    if (confirm('Kunden wirklich löschen?')) {
      await fetch(`/api/customers/${params.id}`, { method: 'DELETE' });
      router.push('/customers');
    }
  };

  if (!customer) return <p className="p-6">Lädt...</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Kundendetails</h2>
        <div className="space-x-2">
          <button onClick={() => setShowEdit(true)} className="bg-yellow-500 text-white px-4 py-2 rounded">Bearbeiten</button>
          <button onClick={handleDelete} className="bg-red-600 text-white px-4 py-2 rounded">Löschen</button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow grid grid-cols-1 md:grid-cols-2 gap-4">
        <p><strong>Vorname:</strong> {customer.vorname}</p>
        <p><strong>Nachname:</strong> {customer.nachname}</p>
        <p><strong>E-Mail:</strong> {customer.email}</p>
        <p><strong>Telefon:</strong> {customer.telefon || '-'}</p>
        <p><strong>Adresse:</strong> {customer.strasse_hausnummer}, {customer.plz} {customer.stadt}</p>
        <p><strong>Unternehmen:</strong> {customer.unternehmen || '-'}</p>
        <p><strong>Status:</strong> {customer.status}</p>
        <p><strong>Erstellt am:</strong> {new Date(customer.erstellt_am).toLocaleDateString()}</p>
      </div>

      {showEdit && <CustomerForm initialData={customer} onClose={() => setShowEdit(false)} refresh={() => router.refresh()} />}
    </div>
  );
}
```

### 4. Ausführung

1. MariaDB installieren und SQL-Code ausführen.
2. Projekt mit `npx create-next-app@latest` erstellen.
3. `npm install mysql2` ausführen.
4. `.env` Datei erstellen.
5. Dateien gemäß der Struktur oben anlegen.
6. Starten mit: `npm run dev`.

--- Performance ---
Modell: gemma-4-31B-it
Prompt-Tokens: 775
Generierte Tokens: 4552
Zeit: 281.11 Sekunden
Geschwindigkeit: 16.19 Tokens/Sekunde