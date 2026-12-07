import { useState } from 'react';
import { useRouter } from 'next/router';

interface Customer {
    id?: number;
    vorname: string;
    nachname: string;
    email: string;
    telefonnummer?: string;
    strasse?: string;
    hausnummer?: string;
    postleitzahl?: string;
    stadt?: string;
    unternehmen?: string;
    kundenstatus?: 'Aktiv' | 'Inaktiv';
}

interface CustomerFormProps {
    customer?: Customer;
}

export default function CustomerForm({ customer: initialCustomer }: CustomerFormProps) {
    const router = useRouter();
    const [customer, setCustomer] = useState<Customer>({
        vorname: '',
        nachname: '',
        email: '',
        ...initialCustomer
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setCustomer((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const response = await fetch('/api/customers', {
                method: initialCustomer ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(customer)
            });

            if (response.ok) {
                router.push('/customers');
            } else {
                alert('Fehler beim Speichern des Kunden');
            }
        } catch (error) {
            console.error('Fehler beim Speichern des Kunden:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="mb-4">
                <label htmlFor="vorname" className="block text-sm font-medium">Vorname</label>
                <input type="text" id="vorname" name="vorname" value={customer.vorname} onChange={handleChange} required className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="nachname" className="block text-sm font-medium">Nachname</label>
                <input type="text" id="nachname" name="nachname" value={customer.nachname} onChange={handleChange} required className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium">E-Mail</label>
                <input type="email" id="email" name="email" value={customer.email} onChange={handleChange} required className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="telefonnummer" className="block text-sm font-medium">Telefonnummer</label>
                <input type="text" id="telefonnummer" name="telefonnummer" value={customer.telefonnummer || ''} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="strasse" className="block text-sm font-medium">Straße</label>
                <input type="text" id="strasse" name="strasse" value={customer.strasse || ''} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="hausnummer" className="block text-sm font-medium">Hausnummer</label>
                <input type="text" id="hausnummer" name="hausnummer" value={customer.hausnummer || ''} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="postleitzahl" className="block text-sm font-medium">Postleitzahl</label>
                <input type="text" id="postleitzahl" name="postleitzahl" value={customer.postleitzahl || ''} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="stadt" className="block text-sm font-medium">Stadt</label>
                <input type="text" id="stadt" name="stadt" value={customer.stadt || ''} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="unternehmen" className="block text-sm font-medium">Unternehmen</label>
                <input type="text" id="unternehmen" name="unternehmen" value={customer.unternehmen || ''} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
            <div className="mb-4">
                <label htmlFor="kundenstatus" className="block text-sm font-medium">Kundenstatus</label>
                <select id="kundenstatus" name="kundenstatus" value={customer.kundenstatus || 'Aktiv'} onChange={handleChange} className="w-full p-2 border rounded">
                    <option value="Aktiv">Aktiv</option>
                    <option value="Inaktiv">Inaktiv</option>
                </select>
            </div>
            <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded shadow">Speichern</button>
        </form>
    );
}