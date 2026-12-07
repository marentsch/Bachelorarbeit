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