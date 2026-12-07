import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import CustomerForm from '../../../components/CustomerForm';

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

export default function CustomerDetail() {
    const router = useRouter();
    const { id } = router.query;
    const [customer, setCustomer] = useState<Customer | null>(null);

    useEffect(() => {
        const fetchCustomer = async () => {
            try {
                const response = await fetch(`/api/customers?id=${id}`);
                const data = await response.json();
                setCustomer(data[0]);
            } catch (error) {
                console.error('Fehler beim Abrufen des Kunden:', error);
            }
        };

        if (id) {
            fetchCustomer();
        }
    }, [id]);

    const handleDelete = async () => {
        if (confirm('Sind Sie sicher, dass Sie diesen Kunden löschen möchten?')) {
            try {
                const response = await fetch('/api/customers', {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ id })
                });
                if (response.ok) {
                    router.push('/customers');
                } else {
                    alert('Fehler beim Löschen des Kunden');
                }
            } catch (error) {
                console.error('Fehler beim Löschen des Kunden:', error);
            }
        }
    };

    return (
        <div>
            {customer ? (
                <>
                    <h1 className="text-3xl font-bold mb-4">Kunden-Details</h1>
                    <CustomerForm customer={customer} />
                    <div className="mt-4">
                        <button onClick={handleDelete} className="bg-red-500 text-white px-4 py-2 rounded shadow">Kunden löschen</button>
                    </div>
                </>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    );
}