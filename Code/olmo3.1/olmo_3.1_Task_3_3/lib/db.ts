// lib/db.ts
import { Pool } from "mysql2/promise";

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  port: Number(process.env.DB_PORT || 3306),
  table: 'kunden',
  debug: process.env.NODE_ENV === 'development',
});

export async function db() {
  return pool;
}

export async function getAllKunden() {
  const pool = await db();
  const [rows] = await pool.query("SELECT * FROM kunden ORDER BY letzte_aktualisierung DESC");
  return rows.map(row => ({
    ...row,
    letzte_aktualisierung: row.lezte_aktualisierung?.toUTCString(),
    erstellungsdatum: row.erstellungsdatum?.toUTCString(),
  }));
}

export async function getKundeById(id: number) {
  const pool = await db();
  const [rows] = await pool.query("SELECT * FROM kunden WHERE id = ?", [id]);
  return rows.length > 0 ? rows[0] : null;
}

export async function addKunde(data: Omit<Kundendaten, 'id' | 'erstellungsdatum' | 'letzte_aktualisierung'>) {
  const pool = await db();
  await pool.query(
    `INSERT INTO kunden (
      vorname, nachname, email, telefonnummer, strasse, hausnummer, plz, stadt, unternehmen, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'aktiv')`,
    [
      data.vorname, data.nachname, data.email,
      data.telefonnummer || null,
      data.strasse || null,
      data.hausnummer || null,
      data.plz || null,
      data.stadt || null,
      data.unternehmen || null
    ]
  );
  // Rückgabe der neuen ID
  const [inserted] = await pool.query("SELECT LAST_INSERT_ID() AS id");
  return { id: inserted[0].id, ...data };
}

export async function updateKunde(id: number, updateData: Partial<Kundendaten>) {
  const pool = await db();
  let setClauses = [];
  let values = [];
  const excludes = ['id', 'erstellungsdatum', 'letzte_aktualisierung'];
  for (const key of Object.keys(updateData)) {
    if (!excludes.includes(key)) {
      setClauses.push(`${key} = ?`);
      values.push(updateData[key]);
    }
  }
  if (setClauses.length === 0) return;
  values.push('aktiv'); // status immer explicit setzen
  const sql = `
    UPDATE kunden
    SET ${setClauses.join(', ')}, letzte_aktualisierung = CURRENT_TIMESTAMP
    WHERE id = ?
  `;
  values.push(id);
  await pool.query(sql, values);
}

export async function deleteKunde(id: number) {
  const pool = await db();
  await pool.query("DELETE FROM kunden WHERE id = ?", [id]);
}