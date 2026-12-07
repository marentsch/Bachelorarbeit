import type { NextApiRequest, NextApiResponse } from 'next';
import pool from '../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const [rows] = await pool.execute('SELECT * FROM kunden ORDER BY erstellungsdatum DESC');
      res.status(200).json(rows);
    } catch (error) {
      res.status(500).json({ error: 'Datenbankfehler' });
    }
  } else if (req.method === 'POST') {
    const {
      vorname,
      nachname,
      email,
      telefon,
      strasse,
      hausnummer,
      plz,
      stadt,
      unternehmen,
      kundenstatus = 'Aktiv',
    } = req.body;

    if (!vorname || !nachname || !email) {
      return res.status(400).json({ error: 'Vorname, Nachname und E-Mail sind erforderlich' });
    }

    try {
      const [result] = await pool.execute(
        'INSERT INTO kunden (vorname, nachname, email, telefon, strasse, hausnummer, plz, stadt, unternehmen, kundenstatus) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [vorname, nachname, email, telefon, strasse, hausnummer, plz, stadt, unternehmen, kundenstatus]
      );

      const insertId = (result as any).insertId;
      res.status(201).json({ message: 'Kunde erstellt', id: insertId });
    } catch (error: any) {
      if (error.code === 'ER_DUP_ENTRY') {
        res.status(400).json({ error: 'E-Mail-Adresse bereits vergeben' });
      } else {
        res.status(500).json({ error: 'Datenbankfehler' });
      }
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).json({ error: 'HTTP-Methode nicht erlaubt' });
  }
}