import { useEffect, useState } from 'react';
import Link from 'next/link';
import CustomerTable from '../../../components/CustomerTable';

export default function Customers() {
    const [customers, setCustomers] = useState([]);

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const response = await fetch('/api/customers');
                const data = await response.json();
                setCustomers(data);
            } catch (error) {
                console.error('Fehler beim Abrufen der Kunden:', error);
            }
        };

        fetchCustomers();
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-4">Kunden</h1>
            <div className="mb-4">
                <Link href="/customers/new" className="bg-green-500 text-white px-4 py-2 rounded shadow">Neuer Kunde</Link>
            </div>
            <CustomerTable customers={customers} />
        </div>
    );
}