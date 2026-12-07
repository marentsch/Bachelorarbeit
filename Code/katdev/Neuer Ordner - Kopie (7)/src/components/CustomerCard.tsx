import Link from 'next/link';

interface CustomerCardProps {
  customer: {
    id: number;
    vorname: string;
    nachname: string;
    email: string;
    kundenstatus: 'Aktiv' | 'Inaktiv';
  };
}

export default function CustomerCard({ customer }: CustomerCardProps) {
  const statusColor = customer.kundenstatus === 'Aktiv' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';

  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">
            {customer.vorname} {customer.nachname}
          </h3>
          <p className="text-gray-600">{customer.email}</p>
        </div>
        <span className={`px-3 py-1 text-sm font-semibold rounded-full ${statusColor}`}>
          {customer.kundenstatus}
        </span>
      </div>
      <Link href={`/customers/${customer.id}`} className="mt-4 inline-block text-blue-600 hover:text-blue-800">
        Details anzeigen
      </Link>
    </div>
  );
}