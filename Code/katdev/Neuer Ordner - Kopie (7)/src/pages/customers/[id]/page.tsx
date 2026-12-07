import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import CustomerForm from '@/components/CustomerForm';
import Header from '@/components/Header';

export default function CustomerDetail() {
  const params = useParams();
  const router = useRouter();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const res = await fetch(`/api/customers/${params.id}`);
        if (!res.ok) throw new Error('Kunde nicht gefunden');
        const data = await res.json();
        setCustomer(data);
      } catch (err) {
        setError('Fehler beim Laden des Kunden');
      } finally {
        setLoading(false);
      }
    };
    fetchCustomer();
  }, [params.id]);

  const handleDelete = async () => {
    if (!confirm('Wollen Sie diesen Kunden wirklich löschen?')) return;

    try {
      const res = await fetch(`/api/customers/${params.id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        alert('Kunde erfolgreich gelöscht');
        router.push('/customers');
      } else {
        alert('Fehler beim Löschen');
      }
    } catch (err) {
      alert('Netzwerkfehler');
    }
  };

  const handleUpdate = async (data: any) => {
    try {
      const res = await fetch(`/api/customers/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (res.ok) {
        alert('Kunde erfolgreich aktualisiert');
        setCustomer({ ...customer, ...data });
      } else {
        alert(`Fehler: ${result.error}`);
      }
    } catch (err) {
      alert('Netzwerkfehler');
    }
  };

  if (loading) return <div className="text-center mt-10">Laden...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;

  return (
    <>
      <Header />
      <main className="container mx-auto p-6">
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold">Kunde bearbeiten</h1>
          <button
            onClick={handleDelete}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
          >
            Kunde löschen
          </button>
        </div>

        {customer && (
          <CustomerForm
            customer={customer}
            onSubmit={handleUpdate}
            onCancel={() => router.back()}
          />
        )}
      </main>
    </>
  );
}