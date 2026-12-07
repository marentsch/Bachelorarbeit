import CustomerForm from '@/components/CustomerForm';
import CustomerCard from '@/components/CustomerCard';
import Header from '@/components/Header';
import Search from '@/components/Search';
import { useState } from 'react';

export default function CustomersPage() {
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const handleSearch = async () => {
    const params = new URLSearchParams();
    if (searchTerm) params.append('term', searchTerm);
    if (filterStatus) params.append('status', filterStatus);

    const res = await fetch(`/api/customers/search?${params}`);
    const customers = await res.json();
    return customers;
  };

  return (
    <>
      <Header />
      <main className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-8">Kunden</h1>

        <Search
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filterStatus={filterStatus}
          setFilterStatus={setFilterStatus}
          onSearch={handleSearch}
        />

        <div className="mb-6 flex justify-between items-center">
          <button
            onClick={() => setShowForm(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Neuen Kunden anlegen
          </button>
        </div>

        {showForm && (
          <CustomerForm
            onSubmit={async (data) => {
              const res = await fetch('/api/customers', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
              });
              const result = await res.json();
              if (res.ok) {
                alert('Kunde erfolgreich erstellt!');
                setShowForm(false);
              } else {
                alert(`Fehler: ${result.error}`);
              }
            }}
            onCancel={() => setShowForm(false)}
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CustomerList searchTerm={searchTerm} filterStatus={filterStatus} />
        </div>
      </main>
    </>
  );
}

const Search = ({
  searchTerm,
  setSearchTerm,
  filterStatus,
  setFilterStatus,
  onSearch,
}: {
  searchTerm: string;
  setSearchTerm: (s: string) => void;
  filterStatus: string;
  setFilterStatus: (s: string) => void;
  onSearch: () => Promise<any[]>;
}) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-lg font-semibold mb-4">Suche & Filter</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          type="text"
          placeholder="Nach Name oder E-Mail suchen..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Alle Status</option>
          <option value="Aktiv">Aktiv</option>
          <option value="Inaktiv">Inaktiv</option>
        </select>
        <button
          onClick={onSearch}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Suchen
        </button>
      </div>
    </div>
  );
};

const CustomerList = async ({ searchTerm, filterStatus }: { searchTerm: string; filterStatus: string }) => {
  const params = new URLSearchParams();
  if (searchTerm) params.append('term', searchTerm);
  if (filterStatus) params.append('status', filterStatus);

  const res = await fetch(`/api/customers/search?${params}`, { cache: 'no-store' });
  const customers = await res.json();

  if (customers.length === 0) {
    return <p className="text-center text-gray-500">Keine Kunden gefunden</p>;
  }

  return customers.map((customer: any) => (
    <CustomerCard key={customer.id} customer={customer} />
  ));
};