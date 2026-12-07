import { Pool } from "mysql2/promise";

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT || 3306),
  table: 'kunden',
  trace: false
});

export async function getClient() {
  return await pool.getConnection();
}

export async function releaseConnection(conn) {
  if (conn) await conn.release();
}

export const db = {
  getClient,
  releaseConnection,
};