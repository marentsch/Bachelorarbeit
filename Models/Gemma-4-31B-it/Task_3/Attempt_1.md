Dies ist eine vollständige Implementierung des Kundenverwaltungs-Systems gemäß Ihren Anforderungen.

### 1. Datenbank-Setup (SQL)

Führen Sie diesen Code in Ihrem MariaDB-Client aus, um die Datenbank und die Tabelle zu erstellen.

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

Erstellen Sie eine Datei namens `.env.local` im Hauptverzeichnis Ihres Projekts basierend auf dieser Vorlage:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=DeinPasswort
DB_NAME=kundenverwaltung
```

---

### 3. Projektstruktur & Quellcode

#### Installation
```bash
npx create-next-app@latest kundenverwaltung --typescript --tailwind --eslint
# Optionen bei Prompt: App Router: Yes, src/ directory: Yes, import alias: Yes (@/*)
cd kundenverwaltung
npm install mysql2
```

#### A. Datenbank-Verbindung (`src/lib/db.ts`)
```typescript
import mysql from 'mysql2/promise';

export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
```

#### B. API-Routes (Backend)

**Alle Kunden / Suche/ Filter (`src/app/api/kunden/route.ts`)**
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search') || '';
  const status = searchParams.get('status') || '';

  try {
    let query = 'SELECT * FROM kunden WHERE (vorname LIKE ? OR nachname LIKE ? OR email LIKE ?)';
    const params = [`%${search}%`, `%${search}%`, `%${search}%`];

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    const [rows] = await pool.execute(query, params);
    return NextResponse.json(rows);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status } = body;

    const [result] = await pool.execute(
      `INSERT INTO kunden (vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status]
    );

    return NextResponse.json({ id: (result as any).insertId, message: 'Kunde erfolgreich angelegt' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
```

**Einzelner Kunde / Update / Delete (`src/app/api/kunden/[id]/route.ts`)**
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const [rows]: any = await pool.execute('SELECT * FROM kunden WHERE id = ?', [params.id]);
    if (rows.length === 0) return NextResponse.json({ error: 'Nicht gefunden' }, { status: 404 });
    return NextResponse.json(rows[0]);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const { vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status } = body;

    await pool.execute(
      `UPDATE kunden SET vorname=?, nachname=?, email=?, telefon=?, strasse_hausnummer=?, plz=?, stadt=?, unternehmen=?, status=? WHERE id=?`,
      [vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status, params.id]
    );
    return NextResponse.json({ message: 'Kunde aktualisiert' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await pool.execute('DELETE FROM kunden WHERE id = ?', [params.id]);
    return NextResponse.json({ message: 'Kunde gelöscht' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
```

**Statistiken für Dashboard (`src/app/api/stats/route.ts`)**
```typescript
import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function GET() {
  try {
    const [[{ total }]] = await pool.execute('SELECT COUNT(*) as total FROM kunden');
    const [[{ active }]] = await pool.execute('SELECT COUNT(*) as active FROM kunden WHERE status = "Aktiv"');
    const [[{ inactive }]] = await pool.execute('SELECT COUNT(*) as inactive FROM kunden WHERE status = "Inaktiv"');

    return NextResponse.json({ 
        total: (total as number), 
        active: (active as number), 
        inactive: (inactive as number) 
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
```

#### C. Frontend Komponenten

**Layout mit Navigation (`src/app/layout.tsx`)**
```tsx
import './globals.css';
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className="bg-gray-50 min-h-screen">
        <nav className="bg-blue-600 text-white p-4 shadow-lg">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold">KundenVerwaltung Pro</h1>
            <div className="space-x-4">
              <Link href="/" className="hover:underline">Dashboard</Link>
              <Link href="/kunden" className="hover:underline">Kunden</Link>
            </div>
          </div>
        </nav>
        <main className="container mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
```

**Dashboard (`src/app/page.tsx`)**
```tsx
'use client';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, active: 0, inactive: 0 });

  useEffect(() => {
    fetch('/api/stats').then(res => res.json()).then(setStats);
  }, []);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Gesamtkunden" value={stats.total} color="bg-blue-500" />
        <StatCard title="Aktive Kunden" value={stats.active} color="bg-green-500" />
        <StatCard title="Inaktive Kunden" value={stats.inactive} color="bg-red-500" />
      </div>
    </div>
  );
}

function StatCard({ title, value, color }: { title: string, value: number, color: string }) {
  return (
    <div className={`${color} text-white p-6 rounded-xl shadow-md`}>
      <p className="text-lg opacity-80">{title}</p>
      <p className="text-4xl font-bold">{value}</p>
    </div>
  );
}
```

**Kundenliste & Management (`src/app/kunden/page.tsx`)**
```tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function KundenSeite() {
  const [kunden, setKunden] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ vorname: '', nachname: '', email: '', telefon: '', strasse_hausnummer: '', plz: '', stadt: '', unternehmen: '', status: 'Aktiv' });
  const [message, setMessage] = useState({ text: '', type: '' });

  const fetchKunden = async () => {
    const res = await fetch(`/api/kunden?search=${search}&status=${statusFilter}`);
    const data = await res.json();
    setKunden(data);
  };

  useEffect(() => { fetchKunden(); }, [search, statusFilter]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/kunden', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    if (res.ok) {
      setMessage({ text: data.message, type: 'success' });
      setShowModal(false);
      fetchKunden();
    } else {
      setMessage({ text: data.error, type: 'error' });
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Kundenverwaltung</h2>
        <button onClick={() => setShowModal(true)} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          + Neuer Kunde
        </button>
      </div>

      {message.text && (
        <div className={`p-4 mb-4 rounded ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message.text}
        </div>
      )}

      <div className="flex gap-4 mb-6">
        <input 
          type="text" placeholder="Suchen..." className="border p-2 rounded w-full" 
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="border p-2 rounded" onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">Alle Status</option>
          <option value="Aktiv">Aktiv</option>
          <option value="Inaktiv">Inaktiv</option>
        </select>
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border-b">Name</th>
              <th className="p-3 border-b">Email</th>
              <th className="p-3 border-b">Status</th>
              <th className="p-3 border-b">Aktionen</th>
            </tr>
          </thead>
          <tbody>
            {kunden.map((k: any) => (
              <tr key={k.id} className="hover:bg-gray-50">
                <td className="p-3 border-b">{k.vorname} {k.nachname}</td>
                <td className="p-3 border-b">{k.email}</td>
                <td className="p-3 border-b">
                  <span className={`px-2 py-1 rounded text-xs ${k.status === 'Aktiv' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                    {k.status}
                  </span>
                </td>
                <td className="p-3 border-b">
                  <Link href={`/kunden/${k.id}`} className="text-blue-600 hover:underline">Details</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">Kunde anlegen</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input required placeholder="Vorname" className="border p-2 rounded" onChange={e => setFormData({...formData, vorname: e.target.value})} />
                <input required placeholder="Nachname" className="border p-2 rounded" onChange={e => setFormData({...formData, nachname: e.target.value})} />
              </div>
              <input required type="email" placeholder="Email" className="border p-2 rounded w-full" onChange={e => setFormData({...formData, email: e.target.value})} />
              <input placeholder="Telefon" className="border p-2 rounded w-full" onChange={e => setFormData({...formData, telefon: e.target.value})} />
              <input placeholder="Straße & Hausnummer" className="border p-2 rounded w-full" onChange={e => setFormData({...formData, strasse_hausnummer: e.target.value})} />
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="PLZ" className="border p-2 rounded" onChange={e => setFormData({...formData, plz: e.target.value})} />
                <input placeholder="Stadt" className="border p-2 rounded" onChange={e => setFormData({...formData, stadt: e.target.value})} />
              </div>
              <input placeholder="Unternehmen (optional)" className="border p-2 rounded w-full" onChange={e => setFormData({...formData, unternehmen: e.target.value})} />
              <select className="border p-2 rounded w-full" onChange={e => setFormData({...formData, status: e.target.value})}>
                <option value="Aktiv">Aktiv</option>
                <option value="Inaktiv">Inaktiv</option>
              </select>
              <div className="flex justify-end gap-2 mt-4">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600">Abbrechen</button>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Speichern</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
```

**Detailansicht / Bearbeiten / Löschen (`src/app/kunden/[id]/page.tsx`)**
```tsx
'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function KundenDetail({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [kunde, setKunde] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    fetch(`/api/kunden/${params.id}`).then(res => res.json()).then(setKunde);
  }, [params.id]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`/api/kunden/${params.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(kunde),
    });
    if (res.ok) {
      setMessage({ text: 'Kunde erfolgreich aktualisiert', type: 'success' });
      setIsEditing(false);
    } else {
      setMessage({ text: 'Fehler beim Aktualisieren', type: 'error' });
    }
  };

  const handleDelete = async () => {
    if (confirm('Kunden wirklich löschen?')) {
      const res = await fetch(`/api/kunden/${params.id}`, { method: 'DELETE' });
      if (res.ok) router.push('/kunden');
    }
  };

  if (!kunde) return <p className="text-center mt-10">Lädt...</p>;

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Kundendetails</h2>
        <div className="space-x-2">
          <button onClick={() => setIsEditing(!isEditing)} className="bg-yellow-500 text-white px-4 py-2 rounded">
            {isEditing ? 'Abbrechen' : 'Bearbeiten'}
          </button>
          <button onClick={handleDelete} className="bg-red-600 text-white px-4 py-2 rounded">Löschen</button>
        </div>
      </div>

      {message.text && <div className={`p-3 mb-4 rounded ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{message.text}</div>}

      <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-600">Vorname</label>
          <input disabled={!isEditing} value={kunde.vorname} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, vorname: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">Nachname</label>
          <input disabled={!isEditing} value={kunde.nachname} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, nachname: e.target.value})} />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-600">Email</label>
          <input disabled={!isEditing} type="email" value={kunde.email} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, email: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">Telefon</label>
          <input disabled={!isEditing} value={kunde.telefon || ''} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, telefon: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">Unternehmen</label>
          <input disabled={!isEditing} value={kunde.unternehmen || ''} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, unternehmen: e.target.value})} />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-600">Adresse</label>
          <input disabled={!isEditing} value={kunde.strasse_hausnummer || ''} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, strasse_hausnummer: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">PLZ</label>
          <input disabled={!isEditing} value={kunde.plz || ''} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, plz: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">Stadt</label>
          <input disabled={!isEditing} value={kunde.stadt || ''} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, stadt: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">Status</label>
          <select disabled={!isEditing} value={kunde.status} className="border p-2 rounded w-full" onChange={e => setKunde({...kunde, status: e.target.value})}>
            <option value="Aktiv">Aktiv</option>
            <option value="Inaktiv">Inaktiv</option>
          </select>
        </div>
        {isEditing && (
          <div className="md:col-span-2 flex justify-end mt-4">
            <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded font-bold">Speichern</button>
          </div>
        )}
      </form>
    </div>
  );
}
```

### 4. Zusammenfassung der Ausführung
1. **Datenbank:** SQL-Code in MariaDB ausführen.
2. **Projekt erstellen:** `npx create-next-app@latest` (Optionen wie oben).
3. **Abhängigkeiten:** `npm install mysql2`.
4. **Konfiguration:** `.env.local` mit DB-Daten erstellen.
5. **Dateien kopieren:** Die oben genannten Dateien in die entsprechende Struktur einfügen.
6. **Starten:** `npm run dev` und unter `http://localhost:3000` aufrufen.

--- Performance ---
Modell: gemma-4-31B-it
Prompt-Tokens: 775
Generierte Tokens: 5645
Zeit: 353.43 Sekunden
Geschwindigkeit: 15.97 Tokens/Sekunde