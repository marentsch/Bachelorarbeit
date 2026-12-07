Dies ist eine vollständige Implementierung des Kundenverwaltungs-Systems gemäß Ihren Anforderungen.

### 1. Datenbank-Setup (SQL)

Führen Sie diesen Code in Ihrem MariaDB-Client (z.B. HeidiSQL, phpMyAdmin oder Terminal) aus:

```sql
CREATE DATABASE IF NOT EXISTS kundenverwaltung;
USE kundenverwaltung;

CREATE TABLE IF NOT EXISTS kunden (
    id INT AUTO_INCREMENT PRIMARY KEY,
    vorname VARCHAR(50) NOT NULL,
    nachname VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    telefon VARCHAR(20),
    strasse VARCHAR(100),
    plz VARCHAR(10),
    stadt VARCHAR(50),
    unternehmen VARCHAR(100),
    status ENUM('Aktiv', 'Inaktiv') DEFAULT 'Aktiv',
    erstellt_am TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    aktualisiert_am TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 2. Umgebungsvariablen (`.env.example`)

Erstellen Sie eine Datei namens `.env.local` im Hauptverzeichnis und passen Sie die Daten an:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=dein_passwort
DB_NAME=kundenverwaltung
```

---

### 3. Projektstruktur & Quellcode

#### Installation
```bash
npx create-next-app@latest kunden-app --typescript --tailwind --eslint
# Optionen: App Router: Yes, src/ directory: No, import alias: @/*
cd kunden-app
npm install mysql2
```

#### Datenbank-Verbindung (`lib/db.ts`)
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

#### Typen-Definition (`types/index.ts`)
```typescript
export interface Kunde {
  id?: number;
  vorname: string;
  nachname: string;
  email: string;
  telefon?: string;
  strasse?: string;
  plz?: string;
  stadt?: string;
  unternehmen?: string;
  status: 'Aktiv' | 'Inaktiv';
  erstellt_am?: string;
  aktualisiert_am?: string;
}
```

#### API Route für Kunden (`app/api/kunden/route.ts`)
```typescript
import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';
import { Kunde } from '@/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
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

export async function POST(request: Request) {
  try {
    const body: Kunde = await request.json();
    const query = `INSERT INTO kunden (vorname, nachname, email, telefon, strasse, plz, stadt, unternehmen, status) 
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    const values = [body.vorname, body.nachname, body.email, body.telefon, body.strasse, body.plz, body.stadt, body.unternehmen, body.status];
    
    await pool.execute(query, values);
    return NextResponse.json({ message: 'Kunde erfolgreich angelegt' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
```

#### API Route für Einzelkunden (`app/api/kunden/[id]/route.ts`)
```typescript
import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';
import { Kunde } from '@/types';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const [rows]: any = await pool.execute('SELECT * FROM kunden WHERE id = ?', [params.id]);
    if (rows.length === 0) return NextResponse.json({ error: 'Nicht gefunden' }, { status: 404 });
    return NextResponse.json(rows[0]);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const body: Kunde = await request.json();
    const query = `UPDATE kunden SET vorname=?, nachname=?, email=?, telefon=?, strasse=?, plz=?, stadt=?, unternehmen=?, status=? WHERE id=?`;
    const values = [body.vorname, body.nachname, body.email, body.telefon, body.strasse, body.plz, body.stadt, body.unternehmen, body.status, params.id];
    
    await pool.execute(query, values);
    return NextResponse.json({ message: 'Aktualisiert' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    await pool.execute('DELETE FROM kunden WHERE id = ?', [params.id]);
    return NextResponse.json({ message: 'Gelöscht' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
```

#### API Route für Statistiken (`app/api/stats/route.ts`)
```typescript
import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function GET() {
  try {
    const [[{ total }]: any] = await pool.execute('SELECT COUNT(*) as total FROM kunden');
    const [[{ active }]: any] = await pool.execute('SELECT COUNT(*) as active FROM kunden WHERE status = "Aktiv"');
    return NextResponse.json({ total, active, inactive: total - active });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
```

#### Layout mit Navigation (`app/layout.tsx`)
```tsx
import './globals.css';
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className="bg-gray-50 min-h-screen">
        <nav className="bg-blue-600 text-white p-4 shadow-md">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold">KundenManager Pro</h1>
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

#### Dashboard (`app/page.tsx`)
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
      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>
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
    <div className={`${color} text-white p-6 rounded-lg shadow-lg`}>
      <p className="text-lg opacity-80">{title}</p>
      <p className="text-4xl font-bold">{value}</p>
    </div>
  );
}
```

#### Kundenübersicht (`app/kunden/page.tsx`)
```tsx
'use client';
import { useEffect, useState } from 'react';
import { Kunde } from '@/types';
import Link from 'next/link';

export default function KundenListe() {
  const [kunden, setKunden] = useState<Kunde[]>([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState<Kunde>({ 
    vorname: '', nachname: '', email: '', telefon: '', strasse: '', plz: '', stadt: '', unternehmen: '', status: 'Aktiv' 
  });
  const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);

  const loadKunden = async () => {
    const res = await fetch(`/api/kunden?search=${search}&status=${status}`);
    const data = await res.json();
    setKunden(Array.isArray(data) ? data : []);
  };

  useEffect(() => { loadKunden(); }, [search, status]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/kunden', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    if (res.ok) {
      setMessage({ type: 'success', text: 'Kunde erfolgreich angelegt!' });
      setShowModal(false);
      loadKunden();
    } else {
      setMessage({ type: 'error', text: data.error || 'Fehler beim Speichern' });
    }
    setTimeout(() => setMessage(null), 3000);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Kundenverwaltung</h2>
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

      {message && (
        <div className={`p-3 mb-4 rounded ${message.type === 'success' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Status</th>
              <th className="p-3">Aktion</th>
            </tr>
          </thead>
          <tbody>
            {kunden.map(k => (
              <tr key={k.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{k.vorname} {k.nachname}</td>
                <td className="p-3">{k.email}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs ${k.status === 'Aktiv' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {k.status}
                  </span>
                </td>
                <td className="p-3">
                  <Link href={`/kunden/${k.id}`} className="text-blue-600 hover:underline">Details</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-lg w-full max-w-md max-h-screen overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">Neuen Kunden anlegen</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input required placeholder="Vorname" className="border p-2 rounded" onChange={e => setFormData({...formData, vorname: e.target.value})} />
                <input required placeholder="Nachname" className="border p-2 rounded" onChange={e => setFormData({...formData, nachname: e.target.value})} />
              </div>
              <input required type="email" placeholder="Email" className="border p-2 rounded w-full" onChange={e => setFormData({...formData, email: e.target.value})} />
              <input placeholder="Telefon" className="border p-2 rounded w-full" onChange={e => setFormData({...formData, telefon: e.target.value})} />
              <input placeholder="Straße & Hausnummer" className="border p-2 rounded w-full" onChange={e => setFormData({...formData, strasse: e.target.value})} />
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="PLZ" className="border p-2 rounded" onChange={e => setFormData({...formData, plz: e.target.value})} />
                <input placeholder="Stadt" className="border p-2 rounded" onChange={e => setFormData({...formData, stadt: e.target.value})} />
              </div>
              <input placeholder="Unternehmen (Optional)" className="border p-2 rounded w-full" onChange={e => setFormData({...formData, unternehmen: e.target.value})} />
              <select className="border p-2 rounded w-full" onChange={e => setFormData({...formData, status: e.target.value as any})}>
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

#### Detailansicht & Bearbeitung (`app/kunden/[id]/page.tsx`)
```tsx
'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Kunde } from '@/types';

export default function KundenDetail({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [kunde, setKunde] = useState<Kunde | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState<string>('');

  useEffect(() => {
    fetch(`/api/kunden/${params.id}`).then(res => res.json()).then(setKunde);
  }, [params.id]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`/api/kunden/${params.id}`, {
      method: 'PUT',
      body: JSON.stringify(kunde),
    });
    if (res.ok) {
      setMessage('Daten erfolgreich aktualisiert!');
      setIsEditing(false);
    } else {
      setMessage('Fehler beim Speichern.');
    }
    setTimeout(() => setMessage(''), 3000);
  };

  const handleDelete = async () => {
    if (confirm('Kunden wirklich löschen?')) {
      const res = await fetch(`/api/kunden/${params.id}`, { method: 'DELETE' });
      if (res.ok) router.push('/kunden');
    }
  };

  if (!kunde) return <p className="text-center mt-10">Lade Daten...</p>;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Kundendetails</h2>
        <div className="space-x-2">
          {!isEditing ? (
            <button onClick={() => setIsEditing(true)} className="bg-yellow-500 text-white px-4 py-2 rounded">Bearbeiten</button>
          ) : (
            <button onClick={() => setIsEditing(false)} className="bg-gray-500 text-white px-4 py-2 rounded">Abbrechen</button>
          )}
          <button onClick={handleDelete} className="bg-red-600 text-white px-4 py-2 rounded">Löschen</button>
        </div>
      </div>

      {message && <div className="p-3 mb-4 bg-blue-100 text-blue-800 rounded">{message}</div>}

      <form onSubmit={handleSave} className="bg-white p-6 rounded shadow space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Vorname</label>
            <input disabled={!isEditing} value={kunde.vorname} className="border p-2 rounded w-full" 
              onChange={e => setKunde({...kunde, vorname: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium">Nachname</label>
            <input disabled={!isEditing} value={kunde.nachname} className="border p-2 rounded w-full" 
              onChange={e => setKunde({...kunde, nachname: e.target.value})} />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input disabled={!isEditing} type="email" value={kunde.email} className="border p-2 rounded w-full" 
            onChange={e => setKunde({...kunde, email: e.target.value})} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Telefon</label>
            <input disabled={!isEditing} value={kunde.telefon || ''} className="border p-2 rounded w-full" 
              onChange={e => setKunde({...kunde, telefon: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium">Unternehmen</label>
            <input disabled={!isEditing} value={kunde.unternehmen || ''} className="border p-2 rounded w-full" 
              onChange={e => setKunde({...kunde, unternehmen: e.target.value})} />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2">
            <label className="block text-sm font-medium">Straße & Hausnummer</label>
            <input disabled={!isEditing} value={kunde.strasse || ''} className="border p-2 rounded w-full" 
              onChange={e => setKunde({...kunde, strasse: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium">PLZ</label>
            <input disabled={!isEditing} value={kunde.plz || ''} className="border p-2 rounded w-full" 
              onChange={e => setKunde({...kunde, plz: e.target.value})} />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium">Stadt</label>
          <input disabled={!isEditing} value={kunde.stadt || ''} className="border p-2 rounded w-full" 
            onChange={e => setKunde({...kunde, stadt: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium">Status</label>
          <select disabled={!isEditing} value={kunde.status} className="border p-2 rounded w-full" 
            onChange={e => setKunde({...kunde, status: e.target.value as any})}>
            <option value="Aktiv">Aktiv</option>
            <option value="Inaktiv">Inaktiv</option>
          </select>
        </div>
        {isEditing && (
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded font-bold">Speichern</button>
        )}
        <div className="text-xs text-gray-400 pt-4 border-t">
          Erstellt am: {new Date(kunde.erstellt_am!).toLocaleString()} <br/>
          Zuletzt aktualisiert: {new Date(kunde.aktualisiert_am!).toLocaleString()}
        </div>
      </form>
    </div>
  );
}
```

### Zusammenfassung der Ausführung:
1. **Datenbank erstellen** mit dem bereitgestellten SQL-Code.
2. **Projekt initialisieren**: `npx create-next-app@latest kunden-app` (Optionen wie oben).
3. **Abhängigkeiten**: `npm install mysql2`.
4. **Konfiguration**: `.env.local` erstellen.
5. **Dateien kopieren**: Die oben genannten Pfade und Inhalte in das Projekt übertragen.
6. **Starten**: `npm run dev`.

--- Performance ---
Modell: gemma-4-31B-it
Prompt-Tokens: 775
Generierte Tokens: 5636
Zeit: 350.93 Sekunden
Geschwindigkeit: 16.06 Tokens/Sekunde