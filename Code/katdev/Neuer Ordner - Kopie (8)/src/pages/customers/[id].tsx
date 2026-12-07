import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Header from '../../components/Header';
import CustomerForm from '../../components/CustomerForm';

export default function CustomerDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    fetch(`/api/customers?id=${id}`)
      .then(res => res.json())
      .then(data => {
        setCustomer(data[0]);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        router.push('/customers');
      });
  }, [id]);

  const handleUpdate = async (data: any) => {
    try {
      await fetch('/api/customers', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      setCustomer(data);
      alert('Kunde erfolgreich aktualisiert!');
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Wollen Sie diesen Kunden wirklich löschen?')) return;

    try {
      await fetch('/api/customers', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerId: customer.id }),
      });

      alert('Kunde erfolgreich gelöscht!');
      router.push('/customers');
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <div className="text-center text-gray-600">Lade Kunden...</div>;
  if (!customer) return <div className="text-center text-red-600">Kunde nicht gefunden</div>;

  return (
    <>
      <Header />
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Kunden-Details</h1>

        <CustomerForm
          customer={customer}
          onSubmit={handleUpdate}
          onCancel={() => router.push('/customers')}
        />

        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded">
          <p className="text-red-800 font-semibold">Achtung: Diese Aktion kann nicht rückgängig gemacht werden!</p>
          <button
            onClick={handleDelete}
            className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Kunde löschen
          </button>
        </div>
      </div>
    </>
  );
}