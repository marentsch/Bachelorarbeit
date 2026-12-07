import { GetServerSideProps } from 'next';
import { pool } from '../../lib/database';

interface Stats {
  total: number;
  active: number;
  inactive: number;
}

export default function DashboardStats({ stats }: { stats: Stats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-600">Gesamtanzahl</h3>
        <p className="text-3xl font-bold text-blue-600">{stats.total}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-600">Aktive Kunden</h3>
        <p className="text-3xl font-bold text-green-600">{stats.active}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-600">Inaktive Kunden</h3>
        <p className="text-3xl font-bold text-red-600">{stats.inactive}</p>
      </div>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  try {
    const [results] = await pool.execute(`
      SELECT 
        COUNT(*) as total,
        COUNT(*) FILTER (WHERE kundenstatus = 'Aktiv') as active,
        COUNT(*) FILTER (WHERE kundenstatus = 'Inaktiv') as inactive
      FROM kunden
    `) as any[];

    const stats = results[0];

    return {
      props: { stats },
    };
  } catch (error) {
    return {
      props: { stats: { total: 0, active: 0, inactive: 0 } },
    };
  }
};