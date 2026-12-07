import Link from 'next/link';

interface Customer {
  id: number;
  vorname: string;
  nachname: string;
  email: string;
  kundenstatus: 'Aktiv' | 'Inaktiv';
}

export default function CustomerCard({ customer }: { customer: Customer }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow mb-4">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-gray-800">
            {customer.vorname} {customer.nachname}
          </h3>
          <p className="text-sm text-gray-600">{customer.email}</p>
          <span className={`inline-block px-2 py-1 text-xs rounded-full mt-1 ${
            customer.kundenstatus === 'Aktiv' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {customer.kundenstatus}
          </span>
        </div>
        <Link href={`/customers/${customer.id}`}>
          <button className="text-blue-600 hover:text-blue-800">Details</button>
        </Link>
      </div>
    </div>
  );
}