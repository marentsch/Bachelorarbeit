import Header from '../components/Header';
import { useEffect, useState } from 'react';
import CustomerCard from '../components/CustomerCard';
import SearchFilter from '../components/SearchFilter';
import CustomerForm from '../components/CustomerForm';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/customers')
      .then(res => res.json())
      .then(data => {
        setCustomers(data);
        setFilteredCustomers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSearch = (searchTerm: string, status: string) => {
    let filtered = customers;

    if (searchTerm) {
      filtered = filtered.filter(
        (c: any) =>
          c.vorname.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.nachname.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (status) {
      filtered = filtered.filter((c: any) => c.kundenstatus === status);
    }

    setFilteredCustomers(filtered);
  };

  const handleCreate = async (data: any) => {
    try {
      const res = await fetch('/api/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (res.ok) {
        const newCustomer = { ...data, id: result.id };
        setCustomers([newCustomer, ...customers]);
        setFilteredCustomers([newCustomer, ...filteredCustomers]);
        setShowForm(false);
      } else {
        alert(result.error || 'Fehler beim Anlegen des Kunden.');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdate = async (data: any) => {
    try {
      await fetch('/api/customers', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      setCustomers(customers.map(c => (c.id === data.id ? data : c)));
      setFilteredCustomers(filteredCustomers.map(c => (c.id === data.id ? data : c)));
      setEditingCustomer(null);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Wollen Sie diesen Kunden wirklich löschen?')) return;

    try {
      await fetch('/api/customers', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerId: id }),
      });

      setCustomers(customers.filter(c => c.id !== id));
      setFilteredCustomers(filteredCustomers.filter(c => c.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <div className="text-center text-gray-600">Lade Kunden...</div>;

  return (
    <>
      <Header />
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Kunden</h1>

        <div className="mb-6 flex justify-between items-center">
          <SearchFilter onSearch={handleSearch} />
          <button
            onClick={() => setShowForm(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Neuen Kunden anlegen
          </button>
        </div>

        {showForm && (
          <CustomerForm
            onSubmit={handleCreate}
            onCancel={() => setShowForm(false)}
          />
        )}

        {editingCustomer && (
          <CustomerForm
            customer={editingCustomer}
            onSubmit={handleUpdate}
            onCancel={() => setEditingCustomer(null)}
          />
        )}

        <div className="space-y-4">
          {filteredCustomers.length > 0 ? (
            filteredCustomers.map((customer: any) => (
              <CustomerCard
                key={customer.id}
                customer={customer}
              />
            ))
          ) : (
            <p className="text-gray-600">Keine Kunden gefunden.</p>
          )}
        </div>
      </div>
    </>
  );
}