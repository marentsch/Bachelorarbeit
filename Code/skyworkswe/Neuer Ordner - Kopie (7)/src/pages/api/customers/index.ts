import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '../../../lib/database';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const connection = await connectToDatabase();

    try {
        if (req.method === 'GET') {
            // Get customers with optional filtering
            let query = 'SELECT * FROM kunden';
            const values: any[] = [];

            if (req.query.status) {
                query += ' WHERE kundenstatus = ?';
                values.push(req.query.status);
            }

            const [rows] = await connection.execute(query, values);
            res.status(200).json(rows);
        } else if (req.method === 'POST') {
            // Create a new customer
            const { vorname, nachname, email, telefonnummer, strasse_hausnummer, postleitzahl, stadt, unternehmen, kundenstatus } = req.body;

            const [result] = await connection.execute(
                'INSERT INTO kunden (vorname, nachname, email, telefonnummer, strasse_hausnummer, postleitzahl, stadt, unternehmen, kundenstatus) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
                [vorname, nachname, email, telefonnummer, strasse_hausnummer, postleitzahl, stadt, unternehmen, kundenstatus]
            );
            res.status(201).json({ id: result.insertId, ...req.body });
        } else {
            res.setHeader('Allow', ['GET', 'POST']);
            res.status(405).end(`Method ${req.method} Not Allowed`);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    } finally {
        connection.end();
    }
}