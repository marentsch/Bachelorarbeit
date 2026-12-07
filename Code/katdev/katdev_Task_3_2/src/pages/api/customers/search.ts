import type { NextApiRequest, NextApiResponse } from 'next';
import pool from '../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Nur GET-Anfragen erlaubt' });
  }

  const { term, status } = req.query;

  let query = 'SELECT * FROM kunden WHERE 1=1';
  const params: any[] = [];

  if (term && typeof term === 'string') {
    query += ' AND (vorname LIKE ? OR nachname LIKE ? OR email LIKE ?)';
    const searchTerm = `%${term}%`;
    params.push(searchTerm, searchTerm, searchTerm);
  }

  if (status && typeof status === 'string') {
    query += ' AND kundenstatus = ?';
    params.push(status);
  }

  query += ' ORDER BY erstellungsdatum DESC';

  try {
    const [rows] = await pool.execute(query, params);
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Datenbankfehler' });
  }
}