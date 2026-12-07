import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import CustomerForm from '../../components/CustomerForm';

export default function CustomerDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [customer, setCustomer] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchCustomer();
    }
  }, [id]);

  const fetchCustomer = async () => {
    try {
      const res = await fetch(`/api/kunden/${id}`);
      const data = await res.json();
      if (res.ok) {
        setCustomer(data);
      } else {
        alert(data.error || 'Kunde nicht gefunden');
        router.push('/kunden');
      }
    } catch (error) {
      alert('Netzwerkfehler');
      router.push('/kunden');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (data: any) => {
    try {
      const res = await fetch(`/api/kunden/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (res.ok) {
        alert('Kunde erfolgreich aktualisiert!');
        fetchCustomer();
      } else {
        alert(result.error || 'Fehler bei der Aktualisierung');
      }
    } catch (error) {
      alert('Netzwerkfehler');
    }
  };

  const handleDelete = async () => {
    if (!confirm('Wollen Sie diesen Kunden wirklich löschen?')) return;
    try {
      const res = await fetch(`/api/kunden/${id}`, { method: 'DELETE' });
      const result = await res.json();
      if (res.ok) {
        alert('Kunde erfolgreich gelöscht!');
        router.push('/kunden');
      } else {
        alert(result.error || 'Fehler beim Löschen');
      }
    } catch (error) {
      alert('Netzwerkfehler');
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Lade...</p>
        </div>
      </Layout>
    );
  }

  if (!customer) {
    return (
      <Layout>
        <div className="text-center py-12">
          <p className="text-gray-600">Kunde nicht gefunden</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <div className="bg-white p-6 rounded-lg shadow">
          <h1 className="text-2xl font-semibold text-gray-800 mb-6">
            Kunde bearbeiten
          </h1>
          <CustomerForm
            customer={customer}
            onSubmit={handleUpdate}
          />
          <button
            onClick={handleDelete}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Kunde löschen
          </button>
        </div>
      </div>
    </Layout>
  );
}