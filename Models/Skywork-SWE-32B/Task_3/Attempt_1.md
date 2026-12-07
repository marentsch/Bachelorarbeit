Okay, ich werde Ihnen helfen, ein Kundenverwaltungssystem mit Next.js und MariaDB zu entwickeln. Hier ist ein grober Entwurf des Projekts:

### 1. SQL-Code zur Erstellung der Datenbank und Tabelle

```sql
CREATE DATABASE kundenverwaltung;

USE kundenverwaltung;

CREATE TABLE kunden (
    id INT AUTO_INCREMENT PRIMARY KEY,
    vorname VARCHAR(50) NOT NULL,
    nachname VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    telefonnummer VARCHAR(15),
    strasse VARCHAR(100),
    hausnummer VARCHAR(10),
    postleitzahl VARCHAR(10),
    stadt VARCHAR(50),
    unternehmen VARCHAR(100),
    kundenstatus ENUM('Aktiv', 'Inaktiv') DEFAULT 'Aktiv',
    erstellungsdatum TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    letzteaktualisierung TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 2. `.env.example`-Datei

```plaintext
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USER=root
DATABASE_PASSWORD=
DATABASE_NAME=kundenverwaltung
```

### 3. Projektstruktur

Hier ist eine mögliche Projektstruktur:

```
kundenverwaltung/
├── .env.example
├── next.config.mjs
├── package.json
├── public/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── customers/
│   │   │   │   ├── route.ts
│   │   │   └── ...
│   │   ├── dashboard/
│   │   │   ├── page.tsx
│   │   │   └── ...
│   │   ├── customers/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/
│   │   │   │   ├── page.tsx
│   │   │   │   └── ...
│   │   │   └── ...
│   │   └── layout.tsx
│   ├── components/
│   │   ├── CustomerForm.tsx
│   │   ├── CustomerTable.tsx
│   │   └── ...
│   ├── lib/
│   │   └── db.ts
│   └── styles/
│       └── globals.css
└── tailwind.config.js
```

### 4. Implementierung

#### a. `src/lib/db.ts`

Diese Datei enthält die Logik für die Verbindung zur MariaDB-Datenbank und CRUD-Vorgänge.

```typescript
import mysql from 'mysql2/promise';

interface Customer {
    id?: number;
    vorname: string;
    nachname: string;
    email: string;
    telefonnummer?: string;
    strasse?: string;
    hausnummer?: string;
    postleitzahl?: string;
    stadt?: string;
    unternehmen?: string;
    kundenstatus?: 'Aktiv' | 'Inaktiv';
}

const pool = mysql.createPool({
    host: process.env.DATABASE_HOST,
    port: parseInt(process.env.DATABASE_PORT || '3306', 10),
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

export async function getCustomers(): Promise<Customer[]> {
    const [rows] = await pool.query('SELECT * FROM kunden');
    return rows as Customer[];
}

export async function getCustomerById(id: number): Promise<Customer | undefined> {
    const [rows] = await pool.query('SELECT * FROM kunden WHERE id = ?', [id]);
    return (rows as Customer[])[0];
}

export async function createCustomer(customer: Omit<Customer, 'id' | 'erstellungsdatum' | 'letzteaktualisierung'>): Promise<Customer> {
    const [result] = await pool.query('INSERT INTO kunden SET ?', customer);
    return { ...customer, id: result.insertId as number, erstellungsdatum: new Date(), letzteaktualisierung: new Date() };
}

export async function updateCustomer(id: number, customer: Partial<Omit<Customer, 'id' | 'erstellungsdatum'>>): Promise<Customer | undefined> {
    const [result] = await pool.query('UPDATE kunden SET ? WHERE id = ?', [customer, id]);
    if (result.affectedRows === 1) {
        return { ...customer, id, letzteaktualisierung: new Date() } as Customer;
    }
    return undefined;
}

export async function deleteCustomer(id: number): Promise<boolean> {
    const [result] = await pool.query('DELETE FROM kunden WHERE id = ?', [id]);
    return result.affectedRows === 1;
}

export async function searchCustomers(query: string, status?: 'Aktiv' | 'Inaktiv'): Promise<Customer[]> {
    let sql = 'SELECT * FROM kunden WHERE vorname LIKE ? OR nachname LIKE ? OR email LIKE ?';
    const params = [`%${query}%`, `%${query}%`, `%${query}%`];

    if (status) {
        sql += ' AND kundenstatus = ?';
        params.push(status);
    }

    const [rows] = await pool.query(sql, params);
    return rows as Customer[];
}
```

#### b. `src/app/api/customers/route.ts`

Dieses Modul definiert die API-Routen für Kundenverwaltung.

```typescript
import { NextResponse } from 'next/server';
import { getCustomers, getCustomerById, createCustomer, updateCustomer, deleteCustomer, searchCustomers } from '../../../lib/db';

export async function GET(request: Request) {
    try {
        const url = new URL(request.url);
        const searchParams = url.searchParams;
        const query = searchParams.get('query') || '';
        const status = searchParams.get('status') as 'Aktiv' | 'Inaktiv' | null;

        let customers;
        if (query || status) {
            customers = await searchCustomers(query, status ?? undefined);
        } else {
            customers = await getCustomers();
        }

        return NextResponse.json(customers);
    } catch (error) {
        console.error(error);
        return NextResponse.error();
    }
}

export async function POST(request: Request) {
    try {
        const data = await request.json();
        const customer = await createCustomer(data);
        return NextResponse.json(customer, { status: 201 });
    } catch (error) {
        console.error(error);
        return NextResponse.error();
    }
}

export async function PUT(request: Request) {
    try {
        const { id, ...data } = await request.json();
        const customer = await updateCustomer(id, data);
        if (!customer) {
            return NextResponse.json({ error: 'Kunde nicht gefunden' }, { status: 404 });
        }
        return NextResponse.json(customer);
    } catch (error) {
        console.error(error);
        return NextResponse.error();
    }
}

export async function DELETE(request: Request) {
    try {
        const { id } = await request.json();
        const success = await deleteCustomer(id);
        if (!success) {
            return NextResponse.json({ error: 'Kunde nicht gefunden' }, { status: 404 });
        }
        return NextResponse.json({ message: 'Kunde erfolgreich gelöscht' });
    } catch (error) {
        console.error(error);
        return NextResponse.error();
    }
}
```

#### c. `src/app/layout.tsx`

Definiert die globale Layout-Komponente mit der Navigationsleiste.

```tsx
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html>
            <head>
                <title>Kundenverwaltung</title>
                <link rel="icon" href="/favicon.ico" />
            </head>
            <body>
                <nav className="bg-blue-500 p-4">
                    <div className="container mx-auto flex justify-between items-center">
                        <Link href="/" className="text-white font-bold text-2xl">Kundenverwaltung</Link>
                        <div>
                            <Link href="/" className="text-white mr-4">Dashboard</Link>
                            <Link href="/customers" className="text-white">Kunden</Link>
                        </div>
                    </div>
                </nav>
                <main className="container mx-auto p-4">
                    {children}
                </main>
            </body>
        </html>
    );
}
```

#### d. `src/app/dashboard/page.tsx`

Implementiert das Dashboard, das Kundenzahlen anzeigt.

```tsx
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface CustomerStats {
    total: number;
    active: number;
    inactive: number;
}

export default function Dashboard() {
    const [stats, setStats] = useState<CustomerStats | null>(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await fetch('/api/customers');
                const customers = await response.json();

                const total = customers.length;
                const active = customers.filter((c: any) => c.kundenstatus === 'Aktiv').length;
                const inactive = customers.filter((c: any) => c.kundenstatus === 'Inaktiv').length;

                setStats({ total, active, inactive });
            } catch (error) {
                console.error('Fehler beim Abrufen der Kundenstatistiken:', error);
            }
        };

        fetchStats();
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
            {stats ? (
                <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white p-4 rounded shadow">
                        <h2 className="text-xl font-semibold">Gesamtkunden</h2>
                        <p className="text-4xl">{stats.total}</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow">
                        <h2 className="text-xl font-semibold">Aktive Kunden</h2>
                        <p className="text-4xl">{stats.active}</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow">
                        <h2 className="text-xl font-semibold">Inaktive Kunden</h2>
                        <p className="text-4xl">{stats.inactive}</p>
                    </div>
                </div>
            ) : (
                <p>Lade Kundendaten...</p>
            )}
            <div className="mt-8">
                <Link href="/customers" className="bg-blue-500 text-white px-4 py-2 rounded shadow">Zu Kunden</Link>
            </div>
        </div>
    );
}
```

#### e. `src/app/customers/page.tsx`

Zeigt eine Liste aller Kunden und bietet die Option, neue Kunden hinzuzufügen.

```tsx
import { useEffect, useState } from 'react';
import Link from 'next/link';
import CustomerTable from '../../../components/CustomerTable';

export default function Customers() {
    const [customers, setCustomers] = useState([]);

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const response = await fetch('/api/customers');
                const data = await response.json();
                setCustomers(data);
            } catch (error) {
                console.error('Fehler beim Abrufen der Kunden:', error);
            }
        };

        fetchCustomers();
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-4">Kunden</h1>
            <div className="mb-4">
                <Link href="/customers/new" className="bg-green-500 text-white px-4 py-2 rounded shadow">Neuer Kunde</Link>
            </div>
            <CustomerTable customers={customers} />
        </div>
    );
}
```

#### f. `src/components/CustomerTable.tsx`

Eine wiederverwendbare Komponente, um Kunden in einer Tabelle anzuzeigen.

```tsx
import Link from 'next/link';

interface Customer {
    id: number;
    vorname: string;
    nachname: string;
    email: string;
    telefonnummer?: string;
    strasse?: string;
    hausnummer?: string;
    postleitzahl?: string;
    stadt?: string;
    unternehmen?: string;
    kundenstatus: 'Aktiv' | 'Inaktiv';
}

interface CustomerTableProps {
    customers: Customer[];
}

export default function CustomerTable({ customers }: CustomerTableProps) {
    return (
        <table className="w-full border-collapse">
            <thead>
                <tr>
                    <th className="bg-gray-100 border p-2">Vorname</th>
                    <th className="bg-gray-100 border p-2">Nachname</th>
                    <th className="bg-gray-100 border p-2">E-Mail</th>
                    <th className="bg-gray-100 border p-2">Telefon</th>
                    <th className="bg-gray-100 border p-2">Status</th>
                    <th className="bg-gray-100 border p-2"></th>
                </tr>
            </thead>
            <tbody>
                {customers.map((customer) => (
                    <tr key={customer.id}>
                        <td className="border p-2">{customer.vorname}</td>
                        <td className="border p-2">{customer.nachname}</td>
                        <td className="border p-2">{customer.email}</td>
                        <td className="border p-2">{customer.telefonnummer}</td>
                        <td className="border p-2">{customer.kundenstatus}</td>
                        <td className="border p-2">
                            <div className="flex space-x-2">
                                <Link href={`/customers/${customer.id}`} className="bg-blue-500 text-white px-2 py-1 rounded shadow">Details</Link>
                                {/* <button className="bg-red-500 text-white px-2 py-1 rounded shadow">Löschen</button> */}
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
```

#### g. `src/app/customers/[id]/page.tsx`

Zeigt die Details eines einzelnen Kunden und bietet Optionen zur Bearbeitung/Löschung.

```tsx
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import CustomerForm from '../../../components/CustomerForm';

interface Customer {
    id: number;
    vorname: string;
    nachname: string;
    email: string;
    telefonnummer?: string;
    strasse?: string;
    hausnummer?: string;
    postleitzahl?: string;
    stadt?: string;
    unternehmen?: string;
    kundenstatus: 'Aktiv' | 'Inaktiv';
}

export default function CustomerDetail() {
    const router = useRouter();
    const { id } = router.query;
    const [customer, setCustomer] = useState<Customer | null>(null);

    useEffect(() => {
        const fetchCustomer = async () => {
            try {
                const response = await fetch(`/api/customers?id=${id}`);
                const data = await response.json();
                setCustomer(data[0]);
            } catch (error) {
                console.error('Fehler beim Abrufen des Kunden:', error);
            }
        };

        if (id) {
            fetchCustomer();
        }
    }, [id]);

    const handleDelete = async () => {
        if (confirm('Sind Sie sicher, dass Sie diesen Kunden löschen möchten?')) {
            try {
                const response = await fetch('/api/customers', {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ id })
                });
                if (response.ok) {
                    router.push('/customers');
                } else {
                    alert('Fehler beim Löschen des Kunden');
                }
            } catch (error) {
                console.error('Fehler beim Löschen des Kunden:', error);
            }
        }
    };

    return (
        <div>
            {customer ? (
                <>
                    <h1 className="text-3xl font-bold mb-4">Kunden-Details</h1>
                    <CustomerForm customer={customer} />
                    <div className="mt-4">
                        <button onClick={handleDelete} className="bg-red-500 text-white px-4 py-2 rounded shadow">Kunden löschen</button>
                    </div>
                </>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    );
}
```

#### h. `src/components/CustomerForm.tsx`

Ein Formular zum Anlegen und Bearbeiten von Kunden.

```tsx
import { useState } from 'react';
import { useRouter } from 'next/router';

interface Customer {
    id?: number;
    vorname: string;
    nachname: string;
    email: string;
    telefonnummer?: string;
    strasse?: string;
    hausnummer?: string;
    postleitzahl?: string;
    stadt?: string;
    unternehmen?: string;
    kundenstatus?: 'Aktiv' | 'Inaktiv';
}

interface CustomerFormProps {
    customer?: Customer;
}

export default function CustomerForm({ customer: initialCustomer }: CustomerFormProps) {
    const router = useRouter();
    const [customer, setCustomer] = useState<Customer>({
        vorname: '',
        nachname: '',
        email: '',
        ...initialCustomer
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setCustomer((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const response = await fetch('/api/customers', {
                method: initialCustomer ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(customer)
            });

            if (response.ok) {
                router.push('/customers');
            } else {
                alert('Fehler beim Speichern des Kunden');
            }
        } catch (error) {
            console.error('Fehler beim Speichern des Kunden:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="mb-4">
                <label htmlFor="vorname" className="block text-sm font-medium">Vorname</label>
                <input type="text" id="vorname" name="vorname" value={customer.vorname} onChange={handleChange} required className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="nachname" className="block text-sm font-medium">Nachname</label>
                <input type="text" id="nachname" name="nachname" value={customer.nachname} onChange={handleChange} required className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium">E-Mail</label>
                <input type="email" id="email" name="email" value={customer.email} onChange={handleChange} required className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="telefonnummer" className="block text-sm font-medium">Telefonnummer</label>
                <input type="text" id="telefonnummer" name="telefonnummer" value={customer.telefonnummer || ''} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="strasse" className="block text-sm font-medium">Straße</label>
                <input type="text" id="strasse" name="strasse" value={customer.strasse || ''} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="hausnummer" className="block text-sm font-medium">Hausnummer</label>
                <input type="text" id="hausnummer" name="hausnummer" value={customer.hausnummer || ''} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="postleitzahl" className="block text-sm font-medium">Postleitzahl</label>
                <input type="text" id="postleitzahl" name="postleitzahl" value={customer.postleitzahl || ''} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="stadt" className="block text-sm font-medium">Stadt</label>
                <input type="text" id="stadt" name="stadt" value={customer.stadt || ''} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="unternehmen" className="block text-sm font-medium">Unternehmen</label>
                <input type="text" id="unternehmen" name="unternehmen" value={customer.unternehmen || ''} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="kundenstatus" className="block text-sm font-medium">Kundenstatus</label>
                <select id="kundenstatus" name="kundenstatus" value={customer.kundenstatus || 'Aktiv'} onChange={handleChange} className="w-full p-2 border rounded">
                    <option value="Aktiv">Aktiv</option>
                    <option value="Inaktiv">Inaktiv</option>
                </select>
            </div>
            <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded shadow">Speichern</button>
        </form>
    );
}
```

### 5. Befehle zum Starten des Projekts

1. Erstelle ein neues Next.js-Projekt:
   ```bash
   npx create-next-app@latest kundenverwaltung --typescript
   ```

2. Wechsel in das Projektverzeichnis:
   ```bash
   cd kundenverwaltung
   ```

3. Installiere `mysql2`:
   ```bash
   npm install mysql2
   ```

4. Kopiere die oben gezeigten Dateien in das Projektverzeichnis.

5. Erstelle eine `.env`-Datei basierend auf `.env.example` und fülle sie mit deinen Datenbankanmeldeinformationen.

6. Starte die Anwendung:
   ```bash
   npm run dev
   ```

Das sollte ein funktionsfähiges Kundenverwaltungssystem erstellen. Du kannst es nun erweitern, verbessern und an deine Bedürfnisse anpassen. Viel Spaß dabei!

--- Performance ---
Modell: Skywork-SWE-32B
Prompt-Tokens: 854
Generierte Tokens: 5065
Zeit: 260.46 Sekunden
Geschwindigkeit: 19.45 Tokens/Sekunde