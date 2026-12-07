import { query } from '@/lib/db';

async function getStats() {
  const total = await query('SELECT COUNT(*) as count FROM kunden');
  const active = await query('SELECT COUNT(*) as count FROM kunden WHERE status = "Aktiv"');
  return { total: total[0].count, active: active[0].count };
}

export default async function Dashboard() {
  const stats = await getStats();

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
          <p className="text-gray-500">Gesamtkunden</p>
          <p className="text-4xl font-bold">{stats.total}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
          <p className="text-gray-500">Aktive Kunden</p>
          <p className="text-4xl font-bold">{stats.active}</p>
        </div>
      </div>
    </div>
  );
}