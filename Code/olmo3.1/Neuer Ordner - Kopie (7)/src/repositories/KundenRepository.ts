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