import React from 'react';

interface DashboardStatsProps {
  totalCustomers: number;
  activeCustomers: number;
  inactiveCustomers: number;
}

export default function DashboardStats({ totalCustomers, activeCustomers, inactiveCustomers }: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-gray-600 text-sm font-semibold">Gesamtanzahl Kunden</h3>
        <p className="text-3xl font-bold text-blue-600">{totalCustomers}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-gray-600 text-sm font-semibold">Aktive Kunden</h3>
        <p className="text-3xl font-bold text-green-600">{activeCustomers}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-gray-600 text-sm font-semibold">Inaktive Kunden</h3>
        <p className="text-3xl font-bold text-red-600">{inactiveCustomers}</p>
      </div>
    </div>
  );
}