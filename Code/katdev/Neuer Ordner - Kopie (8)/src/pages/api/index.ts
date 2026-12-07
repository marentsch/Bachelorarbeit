import pool from '../lib/db';

export default async function handler(req, res) {
  try {
    const [
      { total: totalCustomers },
      { active: activeCustomers },
      { inactive: inactiveCustomers },
    ] = await Promise.all([
      pool.execute('SELECT COUNT(*) as total FROM kunden')[0][0],
      pool.execute("SELECT COUNT(*) as active FROM kunden WHERE kundenstatus = 'Aktiv'")[0][0],
      pool.execute("SELECT COUNT(*) as inactive FROM kunden WHERE kundenstatus = 'Inaktiv'")[0][0],
    ]);

    res.status(200).json({
      total: totalCustomers,
      active: activeCustomers,
      inactive: inactiveCustomers,
    });
  } catch (error) {
    console.error('Dashboard-Fehler:', error);
    res.status(500).json({ error: 'Fehler beim Laden der Statistiken' });
  }
}