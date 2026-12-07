import { NextApiRequest, NextApiResponse } from 'next';
import { pool } from '../../lib/database';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method, query, body } = req;

  try {
    switch (method) {
      case 'GET':
        const search = query.search as string || '';
        const status = query.status as string || '';
        const page = parseInt(query.page as string) || 1;
        const limit = 10;
        const offset = (page - 1) * limit;

        let sql = `
          SELECT * FROM kunden 
          WHERE (vorname LIKE ? OR nachname LIKE ? OR email LIKE ?)
        `;
        const params: any[] = [`%${search}%`, `%${search}%`, `%${search}%`];

        if (status) {
          sql += ` AND kundenstatus = ?`;
          params.push(status);
        }

        sql += ` LIMIT ? OFFSET ?`;
        params.push(limit, offset);

        const [results] = await pool.execute(sql, params) as any[];
        const customers = results;

        // Count total
        const countSql = `
          SELECT COUNT(*) as total FROM kunden 
          WHERE (vorname LIKE ? OR nachname LIKE ? OR email LIKE ?)
        `;
        const [countResult] = await pool.execute(countSql, [`%${search}%`, `%${search}%`, `%${search}%`]) as any[];
        const total = countResult[0].total;

        res.status(200).json({ customers, total, page });
        break;

      case 'POST':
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
        } = body;

        const insertSql = `
          INSERT INTO kunden 
          (vorname, nachname, email, telefonnummer, strasse, hausnummer, plz, stadt, unternehmen, kundenstatus)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        await pool.execute(insertSql, [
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
        ]);

        res.status(201).json({ message: 'Kunde erfolgreich angelegt!' });
        break;

      default:
        res.setHeader('Allow', ['GET', 'POST']);
        res.status(405).end('Method Not Allowed');
    }
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ error: 'Datenbankfehler' });
  }
}