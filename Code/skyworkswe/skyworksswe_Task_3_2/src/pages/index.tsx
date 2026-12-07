import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Dashboard() {
    const [customerCount, setCustomerCount] = useState<number>(0);
    const [activeCustomers, setActiveCustomers] = useState<number>(0);

    useEffect(() => {
        fetch('/api/customers')
            .then((response) => response.json())
            .then((data) => {
                setCustomerCount(data.length);
                setActiveCustomers(data.filter((customer: any) => customer.kundenstatus === 'Aktiv').length);
            });
    }, []);

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-200 p-4 rounded">
                    <h2 className="text-xl font-bold">Gesamtanzahl Kunden</h2>
                    <p className="text-2xl">{customerCount}</p>
                </div>
                <div className="bg-yellow-200 p-4 rounded">
                    <h2 className="text-xl font-bold">Aktive Kunden</h2>
                    <p className="text-2xl">{activeCustomers}</p>
                </div>
            </div>
        </div>
    );
}