import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Customers() {
    const [customers, setCustomers] = useState<any[]>([]);
    const [filterStatus, setFilterStatus] = useState<string>('');

    useEffect(() => {
        fetch(`/api/customers?status=${filterStatus}`)
            .then((response) => response.json())
            .then((data) => setCustomers(data));
    }, [filterStatus]);

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Kundenübersicht</h1>
            <div className="mb-4">
                <label htmlFor="status" className="mr-2">Status filtern:</label>
                <select id="status" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="p-2 border rounded">
                    <option value="">Alle</option>
                    <option value="Aktiv">Aktiv</option>
                    <option value="Inaktiv">Inaktiv</option>
                </select>
            </div>
            <table className="w-full border-collapse">
                <thead>
                    <tr>
                        <th className="p-2 border">ID</th>
                        <th className="p-2 border">Vorname</th>
                        <th className="p-2 border">Nachname</th>
                        <th className="p-2 border">E-Mail</th>
                        <th className="p-2 border">Status</th>
                        <th className="p-2 border">Aktionen</th>
                    </tr>
                </thead>
                <tbody>
                    {customers.map((customer) => (
                        <tr key={customer.id}>
                            <td className="p-2 border">{customer.id}</td>
                            <td className="p-2 border">{customer.vorname}</td>
                            <td className="p-2 border">{customer.nachname}</td>
                            <td className="p-2 border">{customer.email}</td>
                            <td className="p-2 border">{customer.kundenstatus}</td>
                            <td className="p-2 border">
                                <Link href={`/customers/${customer.id}`}>
                                    <a className="text-blue-500">Details</a>
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="mt-4">
                <Link href="/customers/new">
                    <a className="bg-green-500 text-white p-2 rounded">Neuen Kunden anlegen</a>
                </Link>
            </div>
        </div>
    );
}