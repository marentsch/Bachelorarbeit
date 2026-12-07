import { useEffect, useState } from 'react';
import Link from 'next/link';

interface CustomerStats {
    total: number;
    active: number;
    inactive: number;
}

export default function Dashboard() {
    const [stats, setStats] = useState<CustomerStats | null>(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await fetch('/api/customers');
                const customers = await response.json();

                const total = customers.length;
                const active = customers.filter((c: any) => c.kundenstatus === 'Aktiv').length;
                const inactive = customers.filter((c: any) => c.kundenstatus === 'Inaktiv').length;

                setStats({ total, active, inactive });
            } catch (error) {
                console.error('Fehler beim Abrufen der Kundenstatistiken:', error);
            }
        };

        fetchStats();
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
            {stats ? (
                <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white p-4 rounded shadow">
                        <h2 className="text-xl font-semibold">Gesamtkunden</h2>
                        <p className="text-4xl">{stats.total}</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow">
                        <h2 className="text-xl font-semibold">Aktive Kunden</h2>
                        <p className="text-4xl">{stats.active}</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow">
                        <h2 className="text-xl font-semibold">Inaktive Kunden</h2>
                        <p className="text-4xl">{stats.inactive}</p>
                    </div>
                </div>
            ) : (
                <p>Lade Kundendaten...</p>
            )}
            <div className="mt-8">
                <Link href="/customers" className="bg-blue-500 text-white px-4 py-2 rounded shadow">Zu Kunden</Link>
            </div>
        </div>
    );
}