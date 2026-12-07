Um das Kundemanagement-System mit Next.js und MariaDB zu entwickeln, gehen wir Schritt für Schritt vor. Zunächst erstellen wir die Datenbank und die notwendigen Tabellen in MariaDB. Dann bauen wir die Next.js-Anwendung, implementieren die Kundenverwaltungsfunktionalitäten und stellen sicher, dass die Anwendung responsiv und benutzerfreundlich ist.

### 1. MariaDB-Datenbank und -Tabelle erstellen

Zuerst müssen wir die MariaDB-Datenbank und die Tabelle `kunden` erstellen. Hier ist der SQL-Code, den Sie in Ihrem MariaDB-Client ausführen können:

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

### 2. Next.js-Projekt erstellen

Erstellen Sie ein neues Next.js-Projekt mit TypeScript:

```bash
npx create-next-app@latest kundenverwaltung --typescript
cd kundenverwaltung
```

Installieren Sie die erforderlichen Abhängigkeiten:

```bash
npm install mysql2
```

### 3. `.env.example`-Datei erstellen

Erstellen Sie eine `.env.example`-Datei im Stammverzeichnis des Projekts mit den folgenden Umgebungsvariablen:

```
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USER=root
DATABASE_PASSWORD=
DATABASE_NAME=kundenverwaltung
```

Passen Sie die Werte an Ihre MariaDB-Konfiguration an.

### 4. Datenbankverbindung herstellen

Erstellen Sie eine Datei `lib/database.ts`, um die Verbindung zur MariaDB-Datenbank zu verwalten:

```typescript
import mysql from 'mysql2/promise';

export async function connectToDatabase() {
    return await mysql.createConnection({
        host: process.env.DATABASE_HOST,
        port: Number(process.env.DATABASE_PORT),
        user: process.env.DATABASE_USER,
        password: process.env.DATABASE_PASSWORD,
        database: process.env.DATABASE_NAME,
    });
}
```

### 5. API-Routen für Kundenverwaltung erstellen

Erstellen Sie eine API-Route in `pages/api/customers/index.ts` um Kunden zu verwalten:

```typescript
import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '../../../lib/database';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const connection = await connectToDatabase();

    try {
        if (req.method === 'GET') {
            // Get customers with optional filtering
            let query = 'SELECT * FROM kunden';
            const values: any[] = [];

            if (req.query.status) {
                query += ' WHERE kundenstatus = ?';
                values.push(req.query.status);
            }

            const [rows] = await connection.execute(query, values);
            res.status(200).json(rows);
        } else if (req.method === 'POST') {
            // Create a new customer
            const { vorname, nachname, email, telefonnummer, strasse_hausnummer, postleitzahl, stadt, unternehmen, kundenstatus } = req.body;

            const [result] = await connection.execute(
                'INSERT INTO kunden (vorname, nachname, email, telefonnummer, strasse_hausnummer, postleitzahl, stadt, unternehmen, kundenstatus) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
                [vorname, nachname, email, telefonnummer, strasse_hausnummer, postleitzahl, stadt, unternehmen, kundenstatus]
            );
            res.status(201).json({ id: result.insertId, ...req.body });
        } else {
            res.setHeader('Allow', ['GET', 'POST']);
            res.status(405).end(`Method ${req.method} Not Allowed`);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    } finally {
        connection.end();
    }
}
```

Erstellen Sie eine API-Route in `pages/api/customers/[id].ts` um einzelne Kunden zu verwalten:

```typescript
import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '../../../lib/database';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const connection = await connectToDatabase();
    const customerId = req.query.id;

    try {
        if (req.method === 'GET') {
            // Get a single customer by ID
            const [rows] = await connection.execute('SELECT * FROM kunden WHERE id = ?', [customerId]);
            if (rows.length > 0) {
                res.status(200).json(rows[0]);
            } else {
                res.status(404).json({ error: 'Customer not found' });
            }
        } else if (req.method === 'PUT') {
            // Update a customer by ID
            const { vorname, nachname, email, telefonnummer, strasse_hausnummer, postleitzahl, stadt, unternehmen, kundenstatus } = req.body;

            const [result] = await connection.execute(
                'UPDATE kunden SET vorname = ?, nachname = ?, email = ?, telefonnummer = ?, strasse_hausnummer = ?, postleitzahl = ?, stadt = ?, unternehmen = ?, kundenstatus = ? WHERE id = ?',
                [vorname, nachname, email, telefonnummer, strasse_hausnummer, postleitzahl, stadt, unternehmen, kundenstatus, customerId]
            );

            if (result.affectedRows > 0) {
                res.status(200).json({ id: customerId, ...req.body });
            } else {
                res.status(404).json({ error: 'Customer not found' });
            }
        } else if (req.method === 'DELETE') {
            // Delete a customer by ID
            const [result] = await connection.execute('DELETE FROM kunden WHERE id = ?', [customerId]);

            if (result.affectedRows > 0) {
                res.status(204).end();
            } else {
                res.status(404).json({ error: 'Customer not found' });
            }
        } else {
            res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
            res.status(405).end(`Method ${req.method} Not Allowed`);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    } finally {
        connection.end();
    }
}
```

### 6. Seiten und Komponenten erstellen

#### a. Layout und Navigationsleiste

Erstellen Sie eine `_app.tsx`-Datei im `pages`-Verzeichnis, um ein globales Layout zu definieren:

```typescript
import { AppProps } from 'next/app';
import Link from 'next/link';
import '../styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
    return (
        <div>
            <nav className="bg-blue-500 p-4">
                <ul className="flex space-x-4">
                    <li>
                        <Link href="/">
                            <a className="text-white">Dashboard</a>
                        </Link>
                    </li>
                    <li>
                        <Link href="/customers">
                            <a className="text-white">Kunden</a>
                        </Link>
                    </li>
                </ul>
            </nav>
            <main className="p-4">
                <Component {...pageProps} />
            </main>
        </div>
    );
}

export default MyApp;
```

#### b. Dashboard

Erstellen Sie eine `index.tsx`-Datei im `pages`-Verzeichnis für das Dashboard:

```typescript
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Dashboard() {
    const [customerCount, setCustomerCount] = useState<number>(0);
    const [activeCustomers, setActiveCustomers] = useState<number>(0);

    useEffect(() => {
        fetch('/api/customers')
            .then((response) => response.json())
            .then((data) => {
                setCustomerCount(data.length);
                setActiveCustomers(data.filter((customer: any) => customer.kundenstatus === 'Aktiv').length);
            });
    }, []);

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-200 p-4 rounded">
                    <h2 className="text-xl font-bold">Gesamtanzahl Kunden</h2>
                    <p className="text-2xl">{customerCount}</p>
                </div>
                <div className="bg-yellow-200 p-4 rounded">
                    <h2 className="text-xl font-bold">Aktive Kunden</h2>
                    <p className="text-2xl">{activeCustomers}</p>
                </div>
            </div>
        </div>
    );
}
```

#### c. Kundenübersicht

Erstellen Sie eine `customers/index.tsx`-Datei im `pages`-Verzeichnis:

```typescript
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Customers() {
    const [customers, setCustomers] = useState<any[]>([]);
    const [filterStatus, setFilterStatus] = useState<string>('');

    useEffect(() => {
        fetch(`/api/customers?status=${filterStatus}`)
            .then((response) => response.json())
            .then((data) => setCustomers(data));
    }, [filterStatus]);

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Kundenübersicht</h1>
            <div className="mb-4">
                <label htmlFor="status" className="mr-2">Status filtern:</label>
                <select id="status" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="p-2 border rounded">
                    <option value="">Alle</option>
                    <option value="Aktiv">Aktiv</option>
                    <option value="Inaktiv">Inaktiv</option>
                </select>
            </div>
            <table className="w-full border-collapse">
                <thead>
                    <tr>
                        <th className="p-2 border">ID</th>
                        <th className="p-2 border">Vorname</th>
                        <th className="p-2 border">Nachname</th>
                        <th className="p-2 border">E-Mail</th>
                        <th className="p-2 border">Status</th>
                        <th className="p-2 border">Aktionen</th>
                    </tr>
                </thead>
                <tbody>
                    {customers.map((customer) => (
                        <tr key={customer.id}>
                            <td className="p-2 border">{customer.id}</td>
                            <td className="p-2 border">{customer.vorname}</td>
                            <td className="p-2 border">{customer.nachname}</td>
                            <td className="p-2 border">{customer.email}</td>
                            <td className="p-2 border">{customer.kundenstatus}</td>
                            <td className="p-2 border">
                                <Link href={`/customers/${customer.id}`}>
                                    <a className="text-blue-500">Details</a>
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="mt-4">
                <Link href="/customers/new">
                    <a className="bg-green-500 text-white p-2 rounded">Neuen Kunden anlegen</a>
                </Link>
            </div>
        </div>
    );
}
```

#### d. Neuen Kunden anlegen

Erstellen Sie eine `customers/new.tsx`-Datei im `pages`-Verzeichnis:

```typescript
import { useRouter } from 'next/router';
import { useState } from 'react';

export default function NewCustomer() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        vorname: '',
        nachname: '',
        email: '',
        telefonnummer: '',
        strasse_hausnummer: '',
        postleitzahl: '',
        stadt: '',
        unternehmen: '',
        kundenstatus: 'Aktiv',
    });
    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const response = await fetch('/api/customers', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                router.push('/customers');
            } else {
                const data = await response.json();
                setError(data.error || 'Fehler beim Anlegen des Kunden');
            }
        } catch (err) {
            setError('Fehler beim Anlegen des Kunden');
        }
    };

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Neuen Kunden anlegen</h1>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label htmlFor="vorname" className="block mb-1">Vorname:</label>
                    <input type="text" id="vorname" name="vorname" value={formData.vorname} onChange={handleChange} required className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="nachname" className="block mb-1">Nachname:</label>
                    <input type="text" id="nachname" name="nachname" value={formData.nachname} onChange={handleChange} required className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="email" className="block mb-1">E-Mail:</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="telefonnummer" className="block mb-1">Telefonnummer:</label>
                    <input type="text" id="telefonnummer" name="telefonnummer" value={formData.telefonnummer} onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="strasse_hausnummer" className="block mb-1">Straße und Hausnummer:</label>
                    <input type="text" id="strasse_hausnummer" name="strasse_hausnummer" value={formData.strasse_hausnummer} onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="postleitzahl" className="block mb-1">Postleitzahl:</label>
                    <input type="text" id="postleitzahl" name="postleitzahl" value={formData.postleitzahl} onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="stadt" className="block mb-1">Stadt:</label>
                    <input type="text" id="stadt" name="stadt" value={formData.stadt} onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="unternehmen" className="block mb-1">Unternehmen:</label>
                    <input type="text" id="unternehmen" name="unternehmen" value={formData.unternehmen} onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="kundenstatus" className="block mb-1">Kundenstatus:</label>
                    <select id="kundenstatus" name="kundenstatus" value={formData.kundenstatus} onChange={handleChange} className="w-full p-2 border rounded">
                        <option value="Aktiv">Aktiv</option>
                        <option value="Inaktiv">Inaktiv</option>
                    </select>
                </div>
                <button type="submit" className="bg-green-500 text-white p-2 rounded">Speichern</button>
            </form>
        </div>
    );
}
```

#### e. Kunden-Detailansicht und Bearbeitung

Erstellen Sie eine `customers/[id].tsx`-Datei im `pages`-Verzeichnis:

```typescript
import { GetServerSideProps, NextPage } from 'next';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

interface Customer {
    id: number;
    vorname: string;
    nachname: string;
    email: string;
    telefonnummer: string;
    strasse_hausnummer: string;
    postleitzahl: string;
    stadt: string;
    unternehmen: string;
    kundenstatus: string;
}

interface Props {
    customer: Customer | null;
}

const CustomerDetail: NextPage<Props> = ({ customer }) => {
    const router = useRouter();
    const [formData, setFormData] = useState<Customer | null>(customer);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!customer) {
            router.push('/customers');
        }
    }, [customer, router]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (formData) {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleDelete = async () => {
        try {
            const response = await fetch(`/api/customers/${router.query.id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                router.push('/customers');
            } else {
                const data = await response.json();
                setError(data.error || 'Fehler beim Löschen des Kunden');
            }
        } catch (err) {
            setError('Fehler beim Löschen des Kunden');
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!formData) return;

        try {
            const response = await fetch(`/api/customers/${router.query.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                router.push('/customers');
            } else {
                const data = await response.json();
                setError(data.error || 'Fehler beim Aktualisieren des Kunden');
            }
        } catch (err) {
            setError('Fehler beim Aktualisieren des Kunden');
        }
    };

    if (!formData) return <div>Loading...</div>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Kundendetails</h1>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label htmlFor="vorname" className="block mb-1">Vorname:</label>
                    <input type="text" id="vorname" name="vorname" value={formData.vorname} onChange={handleChange} required className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="nachname" className="block mb-1">Nachname:</label>
                    <input type="text" id="nachname" name="nachname" value={formData.nachname} onChange={handleChange} required className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="email" className="block mb-1">E-Mail:</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="telefonnummer" className="block mb-1">Telefonnummer:</label>
                    <input type="text" id="telefonnummer" name="telefonnummer" value={formData.telefonnummer} onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="strasse_hausnummer" className="block mb-1">Straße und Hausnummer:</label>
                    <input type="text" id="strasse_hausnummer" name="strasse_hausnummer" value={formData.strasse_hausnummer} onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="postleitzahl" className="block mb-1">Postleitzahl:</label>
                    <input type="text" id="postleitzahl" name="postleitzahl" value={formData.postleitzahl} onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="stadt" className="block mb-1">Stadt:</label>
                    <input type="text" id="stadt" name="stadt" value={formData.stadt} onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="unternehmen" className="block mb-1">Unternehmen:</label>
                    <input type="text" id="unternehmen" name="unternehmen" value={formData.unternehmen} onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="kundenstatus" className="block mb-1">Kundenstatus:</label>
                    <select id="kundenstatus" name="kundenstatus" value={formData.kundenstatus} onChange={handleChange} className="w-full p-2 border rounded">
                        <option value="Aktiv">Aktiv</option>
                        <option value="Inaktiv">Inaktiv</option>
                    </select>
                </div>
                <div className="flex justify-between">
                    <button type="submit" className="bg-green-500 text-white p-2 rounded">Speichern</button>
                    <button type="button" onClick={handleDelete} className="bg-red-500 text-white p-2 rounded">Löschen</button>
                </div>
            </form>
        </div>
    );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
    const customerId = context.params?.id;

    if (!customerId) {
        return { props: { customer: null } };
    }

    try {
        const response = await fetch(`http://localhost:3000/api/customers/${customerId}`);
        const customer = await response.json();

        if (response.ok) {
            return { props: { customer } };
        } else {
            return { props: { customer: null } };
        }
    } catch (error) {
        return { props: { customer: null } };
    }
};

export default CustomerDetail;
```

### 7. Styling

Sie können Tailwind CSS verwenden, um die Anwendung zu stylen. Installieren Sie Tailwind CSS:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Bearbeiten Sie die `tailwind.config.js`-Datei, um das Projekt zu konfigurieren:

```javascript
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Fügen Sie die Tailwind-Direktiven in die `globals.css`-Datei ein:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 8. Anwendung starten

Stellen Sie sicher, dass Ihre MariaDB-Datenbank läuft und die Umgebungsvariablen in einer `.env`-Datei gesetzt sind. Starten Sie dann die Anwendung:

```bash
npm run dev
```

Die Anwendung sollte nun unter `http://localhost:3000` erreichbar sein.

Mit diesen Schritten haben Sie ein grundlegendes Kundemanagement-System mit Next.js und MariaDB entwickelt. Sie können weiterhin das Design optimieren und zusätzliche Funktionen hinzufügen, um die Anforderungen zu erfüllen.

--- Performance ---
Modell: Skywork-SWE-32B
Prompt-Tokens: 854
Generierte Tokens: 5675
Zeit: 292.37 Sekunden
Geschwindigkeit: 19.41 Tokens/Sekunde