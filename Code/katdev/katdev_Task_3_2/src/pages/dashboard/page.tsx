import DashboardStats from '@/components/DashboardStats';
import Header from '@/components/Header';

export default async function Dashboard() {
  const res = await fetch('http://localhost:3000/api/customers', { cache: 'no-store' });
  const customers = await res.json();

  const totalCustomers = customers.length;
  const activeCustomers = customers.filter((c: any) => c.kundenstatus === 'Aktiv').length;
  const inactiveCustomers = totalCustomers - activeCustomers;

  return (
    <>
      <Header />
      <main className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
        <DashboardStats
          totalCustomers={totalCustomers}
          activeCustomers={activeCustomers}
          inactiveCustomers={inactiveCustomers}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {customers.slice(0, 6).map((customer: any) => (
            <CustomerCard key={customer.id} customer={customer} />
          ))}
        </div>
      </main>
    </>
  );
}

const CustomerCard = ({ customer }: { customer: any }) => (
  <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
    <div className="flex justify-between items-start">
      <div>
        <h3 className="text-xl font-semibold text-gray-800">
          {customer.vorname} {customer.nachname}
        </h3>
        <p className="text-gray-600">{customer.email}</p>
      </div>
      <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
        customer.kundenstatus === 'Aktiv' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
      }`}>
        {customer.kundenstatus}
      </span>
    </div>
    <a href={`/customers/${customer.id}`} className="mt-4 inline-block text-blue-600 hover:text-blue-800">
      Details anzeigen
    </a>
  </div>
);