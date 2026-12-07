import db from "@/src/db";

export default async function Dashboard() {
  const [rows] = await db.query("SELECT COUNT(*) as total, SUM(kundenstatus = 'Aktiv') as active, SUM(kundenstatus = 'Inaktiv') as inactive FROM kunden");
  const stats = rows[0];

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-500 text-white p-4 rounded">
          <h2 className="text-lg font-bold">Gesamtanzahl Kunden</h2>
          <p className="text-3xl">{stats.total}</p>
        </div>
        <div className="bg-green-500 text-white p-4 rounded">
          <h2 className="text-lg font-bold">Aktive Kunden</h2>
          <p className="text-3xl">{stats.active}</p>
        </div>
        <div className="bg-red-500 text-white p-4 rounded">
          <h2 className="text-lg font-bold">Inaktive Kunden</h2>
          <p className="text-3xl">{stats.inactive}</p>
        </div>
      </div>
    </div>
  )
}