'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import CustomerForm from '@/components/CustomerForm';

export default function CustomerDetail({ params }: { params: { id: string } }) {
  const [customer, setCustomer] = useState<any>(null);
  const [showEdit, setShowEdit] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/customers/${params.id}`).then(res => res.json()).then(setCustomer);
  }, [params.id]);

  const handleDelete = async () => {
    if (confirm('Kunden wirklich löschen?')) {
      await fetch(`/api/customers/${params.id}`, { method: 'DELETE' });
      router.push('/customers');
    }
  };

  if (!customer) return <p className="p-6">Lädt...</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Kundendetails</h2>
        <div className="space-x-2">
          <button onClick={() => setShowEdit(true)} className="bg-yellow-500 text-white px-4 py-2 rounded">Bearbeiten</button>
          <button onClick={handleDelete} className="bg-red-600 text-white px-4 py-2 rounded">Löschen</button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow grid grid-cols-1 md:grid-cols-2 gap-4">
        <p><strong>Vorname:</strong> {customer.vorname}</p>
        <p><strong>Nachname:</strong> {customer.nachname}</p>
        <p><strong>E-Mail:</strong> {customer.email}</p>
        <p><strong>Telefon:</strong> {customer.telefon || '-'}</p>
        <p><strong>Adresse:</strong> {customer.strasse_hausnummer}, {customer.plz} {customer.stadt}</p>
        <p><strong>Unternehmen:</strong> {customer.unternehmen || '-'}</p>
        <p><strong>Status:</strong> {customer.status}</p>
        <p><strong>Erstellt am:</strong> {new Date(customer.erstellt_am).toLocaleDateString()}</p>
      </div>

      {showEdit && <CustomerForm initialData={customer} onClose={() => setShowEdit(false)} refresh={() => router.refresh()} />}
    </div>
  );
}