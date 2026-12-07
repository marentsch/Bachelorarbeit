import { useEffect, useState } from 'react';

export default function DashboardStats() {
  const [stats, setStats] = useState({ total: 0, active: 0, inactive: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api')
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center text-gray-600">Lade Statistiken...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-700">Gesamt</h3>
        <p className="text-3xl font-bold text-blue-600">{stats.total}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-700">Aktiv</h3>
        <p className="text-3xl font-bold text-green-600">{stats.active}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-700">Inaktiv</h3>
        <p className="text-3xl font-bold text-red-600">{stats.inactive}</p>
      </div>
    </div>
  );
}