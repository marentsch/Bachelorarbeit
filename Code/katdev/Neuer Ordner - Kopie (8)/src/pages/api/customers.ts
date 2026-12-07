import pool from '../../lib/db';

export default async function handler(req, res) {
  const { method } = req;

  try {
    switch (method) {
      case 'GET':
        const [customers] = await pool.execute(
          'SELECT * FROM kunden ORDER BY erstellungsdatum DESC'
        );
        res.status(200).json(customers);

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
          kundenstatus,
        } = req.body;

        if (!vorname || !nachname || !email) {
          return res.status(400).json({ error: 'Vorname, Nachname und E-Mail sind erforderlich.' });
        }

        const [result] = await pool.execute(
          'INSERT INTO kunden (vorname, nachname, email, telefonnummer, strasse, hausnummer, plz, stadt, unternehmen, kundenstatus) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          [vorname, nachname, email, telefonnummer, strasse, hausnummer, plz, stadt, unternehmen, kundenstatus]
        );

        res.status(201).json({ message: 'Kunde erfolgreich angelegt!', id: result.insertId });

      case 'PUT':
        const { id, ...updateData } = req.body;
        const fields = Object.keys(updateData).filter(key => updateData[key] !== undefined);
        const values = fields.map(key => updateData[key]);
        values.push(id);

        const query = `UPDATE kunden SET ${fields.map(f => `${f} = ?`).join(', ')} WHERE id = ?`;
        await pool.execute(query, values);
        res.status(200).json({ message: 'Kunde erfolgreich aktualisiert!' });

      case 'DELETE':
        const { customerId } = req.body;
        await pool.execute('DELETE FROM kunden WHERE id = ?', [customerId]);
        res.status(200).json({ message: 'Kunde erfolgreich gelöscht!' });

      default:
        res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
        res.status(405).end(`Methode ${method} nicht erlaubt`);
    }
  } catch (error) {
    console.error('API-Fehler:', error);
    res.status(500).json({ error: 'Interner Serverfehler' });
  }
}