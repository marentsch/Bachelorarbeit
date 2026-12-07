'use client';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, active: 0, inactive: 0 });

  useEffect(() => {
    fetch('/api/stats').then(res => res.json()).then(setStats);
  }, []);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Gesamtkunden" value={stats.total} color="bg-blue-500" />
        <StatCard title="Aktive Kunden" value={stats.active} color="bg-green-500" />
        <StatCard title="Inaktive Kunden" value={stats.inactive} color="bg-red-500" />
      </div>
    </div>
  );
}

function StatCard({ title, value, color }: { title: string, value: number, color: string }) {
  return (
    <div className={`${color} text-white p-6 rounded-xl shadow-md`}>
      <p className="text-lg opacity-80">{title}</p>
      <p className="text-4xl font-bold">{value}</p>
    </div>
  );
}