import { GetServerSideProps, NextPage } from 'next';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

interface Customer {
    id: number;
    vorname: string;
    nachname: string;
    email: string;
    telefonnummer: string;
    strasse_hausnummer: string;
    postleitzahl: string;
    stadt: string;
    unternehmen: string;
    kundenstatus: string;
}

interface Props {
    customer: Customer | null;
}

const CustomerDetail: NextPage<Props> = ({ customer }) => {
    const router = useRouter();
    const [formData, setFormData] = useState<Customer | null>(customer);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!customer) {
            router.push('/customers');
        }
    }, [customer, router]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (formData) {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleDelete = async () => {
        try {
            const response = await fetch(`/api/customers/${router.query.id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                router.push('/customers');
            } else {
                const data = await response.json();
                setError(data.error || 'Fehler beim Löschen des Kunden');
            }
        } catch (err) {
            setError('Fehler beim Löschen des Kunden');
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!formData) return;

        try {
            const response = await fetch(`/api/customers/${router.query.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                router.push('/customers');
            } else {
                const data = await response.json();
                setError(data.error || 'Fehler beim Aktualisieren des Kunden');
            }
        } catch (err) {
            setError('Fehler beim Aktualisieren des Kunden');
        }
    };

    if (!formData) return <div>Loading...</div>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Kundendetails</h1>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label htmlFor="vorname" className="block mb-1">Vorname:</label>
                    <input type="text" id="vorname" name="vorname" value={formData.vorname} onChange={handleChange} required className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="nachname" className="block mb-1">Nachname:</label>
                    <input type="text" id="nachname" name="nachname" value={formData.nachname} onChange={handleChange} required className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="email" className="block mb-1">E-Mail:</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="telefonnummer" className="block mb-1">Telefonnummer:</label>
                    <input type="text" id="telefonnummer" name="telefonnummer" value={formData.telefonnummer} onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="strasse_hausnummer" className="block mb-1">Straße und Hausnummer:</label>
                    <input type="text" id="strasse_hausnummer" name="strasse_hausnummer" value={formData.strasse_hausnummer} onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="postleitzahl" className="block mb-1">Postleitzahl:</label>
                    <input type="text" id="postleitzahl" name="postleitzahl" value={formData.postleitzahl} onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="stadt" className="block mb-1">Stadt:</label>
                    <input type="text" id="stadt" name="stadt" value={formData.stadt} onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="unternehmen" className="block mb-1">Unternehmen:</label>
                    <input type="text" id="unternehmen" name="unternehmen" value={formData.unternehmen} onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="kundenstatus" className="block mb-1">Kundenstatus:</label>
                    <select id="kundenstatus" name="kundenstatus" value={formData.kundenstatus} onChange={handleChange} className="w-full p-2 border rounded">
                        <option value="Aktiv">Aktiv</option>
                        <option value="Inaktiv">Inaktiv</option>
                    </select>
                </div>
                <div className="flex justify-between">
                    <button type="submit" className="bg-green-500 text-white p-2 rounded">Speichern</button>
                    <button type="button" onClick={handleDelete} className="bg-red-500 text-white p-2 rounded">Löschen</button>
                </div>
            </form>
        </div>
    );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
    const customerId = context.params?.id;

    if (!customerId) {
        return { props: { customer: null } };
    }

    try {
        const response = await fetch(`http://localhost:3000/api/customers/${customerId}`);
        const customer = await response.json();

        if (response.ok) {
            return { props: { customer } };
        } else {
            return { props: { customer: null } };
        }
    } catch (error) {
        return { props: { customer: null } };
    }
};

export default CustomerDetail;