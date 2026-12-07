import { useState } from 'react';
import Layout from '../components/Layout';
import CustomerCard from '../components/CustomerCard';
import CustomerForm from '../components/CustomerForm';
import SearchFilter from '../components/SearchFilter';

export default function Kunden() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [showForm, setShowForm] = useState(false);

  const fetchCustomers = async () => {
    try {
      const res = await fetch(
        `/api/kunden?search=${search}&status=${status}&page=${page}`
      );
      const data = await res.json();
      setCustomers(data.customers);
      setTotal(data.total);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSearch = (search: string, status: string) => {
    setSearch(search);
    setStatus(status);
    setPage(1);
    fetchCustomers();
  };

  const handleCreate = async (data: any) => {
    try {
      const res = await fetch('/api/kunden', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (res.ok) {
        setShowForm(false);
        fetchCustomers();
      } else {
        alert(result.error || 'Fehler beim Anlegen');
      }
    } catch (error) {
      alert('Netzwerkfehler');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Wollen Sie diesen Kunden wirklich löschen?')) return;
    try {
      const res = await fetch(`/api/kunden/${id}`, { method: 'DELETE' });
      const result = await res.json();
      if (res.ok) {
        fetchCustomers();
      } else {
        alert(result.error || 'Fehler beim Löschen');
      }
    } catch (error) {
      alert('Netzwerkfehler');
    }
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Kundenübersicht</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Neuen Kunden anlegen
        </button>
      </div>

      <SearchFilter onSearch={handleSearch} />

      {showForm && (
        <CustomerForm
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {customers.map((customer) => (
          <CustomerCard
            key={customer.id}
            customer={customer}
          />
        ))}
      </div>

      {customers.length === 0 && (
        <p className="text-center text-gray-500 py-4">
          Keine Kunden gefunden.
        </p>
      )}
    </Layout>
  );
}