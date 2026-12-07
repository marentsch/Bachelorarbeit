import db from "@/src/db";
import Link from "next/link";

export default async function Customers() {
  const [rows] = await db.query("SELECT * FROM kunden");

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Kundenübersicht</h1>
      <Link href="/customers/new" className="bg-blue-500 text-white px-4 py-2 rounded mb-4">Neuer Kunde</Link>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Vorname</th>
            <th className="border p-2">Nachname</th>
            <th className="border p-2">E-Mail</th>
            <th className="border p-2">Status</th>
            <th className="border p-2"></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row: any) => (
            <tr key={row.id}>
              <td className="border p-2">{row.id}</td>
              <td className="border p-2">{row.vorname}</td>
              <td className="border p-2">{row.nachname}</td>
              <td className="border p-2">{row.email}</td>
              <td className="border p-2">{row.kundenstatus}</td>
              <td className="border p-2">
                <Link href={`/customers/${row.id}/edit`} className="text-blue-500 mr-2">Bearbeiten</Link>
                <Link href={`/customers/${row.id}/delete`} className="text-red-500">Löschen</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}