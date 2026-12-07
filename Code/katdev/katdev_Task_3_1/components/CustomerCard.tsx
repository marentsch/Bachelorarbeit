import Link from 'next/link';

interface Customer {
  id: number;
  vorname: string;
  nachname: string;
  email: string;
  kundenstatus: string;
}

export default function CustomerCard({ customer }: { customer: Customer }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 mb-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-gray-800">
            {customer.vorname} {customer.nachname}
          </h3>
          <p className="text-sm text-gray-600">{customer.email}</p>
        </div>
        <span
          className={`px-2 py-1 text-xs rounded ${
            customer.kundenstatus === 'Aktiv'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {customer.kundenstatus}
        </span>
      </div>
      <Link
        href={`/kunden/${customer.id}`}
        className="mt-2 text-blue-600 text-sm hover:underline"
      >
        Details anzeigen
      </Link>
    </div>
  );
}