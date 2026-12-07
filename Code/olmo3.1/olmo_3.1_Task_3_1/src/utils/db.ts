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