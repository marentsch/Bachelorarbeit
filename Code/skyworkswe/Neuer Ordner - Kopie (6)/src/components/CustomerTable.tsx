import Link from 'next/link';

interface Customer {
    id: number;
    vorname: string;
    nachname: string;
    email: string;
    telefonnummer?: string;
    strasse?: string;
    hausnummer?: string;
    postleitzahl?: string;
    stadt?: string;
    unternehmen?: string;
    kundenstatus: 'Aktiv' | 'Inaktiv';
}

interface CustomerTableProps {
    customers: Customer[];
}

export default function CustomerTable({ customers }: CustomerTableProps) {
    return (
        <table className="w-full border-collapse">
            <thead>
                <tr>
                    <th className="bg-gray-100 border p-2">Vorname</th>
                    <th className="bg-gray-100 border p-2">Nachname</th>
                    <th className="bg-gray-100 border p-2">E-Mail</th>
                    <th className="bg-gray-100 border p-2">Telefon</th>
                    <th className="bg-gray-100 border p-2">Status</th>
                    <th className="bg-gray-100 border p-2"></th>
                </tr>
            </thead>
            <tbody>
                {customers.map((customer) => (
                    <tr key={customer.id}>
                        <td className="border p-2">{customer.vorname}</td>
                        <td className="border p-2">{customer.nachname}</td>
                        <td className="border p-2">{customer.email}</td>
                        <td className="border p-2">{customer.telefonnummer}</td>
                        <td className="border p-2">{customer.kundenstatus}</td>
                        <td className="border p-2">
                            <div className="flex space-x-2">
                                <Link href={`/customers/${customer.id}`} className="bg-blue-500 text-white px-2 py-1 rounded shadow">Details</Link>
                                {/* <button className="bg-red-500 text-white px-2 py-1 rounded shadow">Löschen</button> */}
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}