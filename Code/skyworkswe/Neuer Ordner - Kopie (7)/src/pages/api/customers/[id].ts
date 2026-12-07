import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '../../../lib/database';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const connection = await connectToDatabase();
    const customerId = req.query.id;

    try {
        if (req.method === 'GET') {
            // Get a single customer by ID
            const [rows] = await connection.execute('SELECT * FROM kunden WHERE id = ?', [customerId]);
            if (rows.length > 0) {
                res.status(200).json(rows[0]);
            } else {
                res.status(404).json({ error: 'Customer not found' });
            }
        } else if (req.method === 'PUT') {
            // Update a customer by ID
            const { vorname, nachname, email, telefonnummer, strasse_hausnummer, postleitzahl, stadt, unternehmen, kundenstatus } = req.body;

            const [result] = await connection.execute(
                'UPDATE kunden SET vorname = ?, nachname = ?, email = ?, telefonnummer = ?, strasse_hausnummer = ?, postleitzahl = ?, stadt = ?, unternehmen = ?, kundenstatus = ? WHERE id = ?',
                [vorname, nachname, email, telefonnummer, strasse_hausnummer, postleitzahl, stadt, unternehmen, kundenstatus, customerId]
            );

            if (result.affectedRows > 0) {
                res.status(200).json({ id: customerId, ...req.body });
            } else {
                res.status(404).json({ error: 'Customer not found' });
            }
        } else if (req.method === 'DELETE') {
            // Delete a customer by ID
            const [result] = await connection.execute('DELETE FROM kunden WHERE id = ?', [customerId]);

            if (result.affectedRows > 0) {
                res.status(204).end();
            } else {
                res.status(404).json({ error: 'Customer not found' });
            }
        } else {
            res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
            res.status(405).end(`Method ${req.method} Not Allowed`);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    } finally {
        connection.end();
    }
}