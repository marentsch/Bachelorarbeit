import { useRouter } from 'next/router';
import { useState } from 'react';

export default function NewCustomer() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        vorname: '',
        nachname: '',
        email: '',
        telefonnummer: '',
        strasse_hausnummer: '',
        postleitzahl: '',
        stadt: '',
        unternehmen: '',
        kundenstatus: 'Aktiv',
    });
    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const response = await fetch('/api/customers', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                router.push('/customers');
            } else {
                const data = await response.json();
                setError(data.error || 'Fehler beim Anlegen des Kunden');
            }
        } catch (err) {
            setError('Fehler beim Anlegen des Kunden');
        }
    };

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Neuen Kunden anlegen</h1>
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
                <button type="submit" className="bg-green-500 text-white p-2 rounded">Speichern</button>
            </form>
        </div>
    );
}