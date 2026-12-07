import type { NextApiRequest, NextApiResponse } from 'next';
import { hash } from 'crypto';
import pool from '../../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (isNaN(Number(id))) {
    return res.status(400).json({ error: 'Ungültige Kunde-ID' });
  }

  if (req.method === 'GET') {
    try {
      const [rows] = await pool.execute('SELECT * FROM kunden WHERE id = ?', [id]);
      if ((rows as any[]).length === 0) {
        return res.status(404).json({ error: 'Kunde nicht gefunden' });
      }
      res.status(200).json(rows[0]);
    } catch (error) {
      res.status(500).json({ error: 'Datenbankfehler' });
    }
  } else if (req.method === 'PUT') {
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
      kundenstatus,
    } = req.body;

    if (!vorname || !nachname || !email) {
      return res.status(400).json({ error: 'Vorname, Nachname und E-Mail sind erforderlich' });
    }

    try {
      await pool.execute(
        'UPDATE kunden SET vorname = ?, nachname = ?, email = ?, telefon = ?, strasse = ?, hausnummer = ?, plz = ?, stadt = ?, unternehmen = ?, kundenstatus = ? WHERE id = ?',
        [vorname, nachname, email, telefon, strasse, hausnummer, plz, stadt, unternehmen, kundenstatus, id]
      );
      res.status(200).json({ message: 'Kunde aktualisiert' });
    } catch (error: any) {
      if (error.code === 'ER_DUP_ENTRY') {
        res.status(400).json({ error: 'E-Mail-Adresse bereits vergeben' });
      } else {
        res.status(500).json({ error: 'Datenbankfehler' });
      }
    }
  } else if (req.method === 'DELETE') {
    try {
      await pool.execute('DELETE FROM kunden WHERE id = ?', [id]);
      res.status(200).json({ message: 'Kunde gelöscht' });
    } catch (error) {
      res.status(500).json({ error: 'Datenbankfehler' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
    res.status(405).json({ error: 'HTTP-Methode nicht erlaubt' });
  }
}