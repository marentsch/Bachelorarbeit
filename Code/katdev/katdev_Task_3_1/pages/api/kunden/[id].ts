import { NextApiRequest, NextApiResponse } from 'next';
import { pool } from '../../lib/database';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;
  const { id } = req.query;

  try {
    switch (method) {
      case 'GET':
        const [results] = await pool.execute(
          'SELECT * FROM kunden WHERE id = ?',
          [id]
        ) as any[];
        const customer = results[0];
        if (!customer) {
          return res.status(404).json({ error: 'Kunde nicht gefunden' });
        }
        res.status(200).json(customer);
        break;

      case 'PUT':
        const {
          vorname,
          nachname,
          email,
          telefonnummer,
          strasse,
          hausnummer,
          plz,
          stadt,
          unternehmen,
          kundenstatus
        } = req.body;

        const updateSql = `
          UPDATE kunden 
          SET vorname = ?, nachname = ?, email = ?, telefonnummer = ?, 
              strasse = ?, hausnummer = ?, plz = ?, stadt = ?, 
              unternehmen = ?, kundenstatus = ?
          WHERE id = ?
        `;

        await pool.execute(updateSql, [
          vorname,
          nachname,
          email,
          telefonnummer,
          strasse,
          hausnummer,
          plz,
          stadt,
          unternehmen,
          kundenstatus,
          id
        ]);

        res.status(200).json({ message: 'Kunde erfolgreich aktualisiert!' });
        break;

      case 'DELETE':
        await pool.execute('DELETE FROM kunden WHERE id = ?', [id]);
        res.status(200).json({ message: 'Kunde erfolgreich gelöscht!' });
        break;

      default:
        res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
        res.status(405).end('Method Not Allowed');
    }
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ error: 'Datenbankfehler' });
  }
}