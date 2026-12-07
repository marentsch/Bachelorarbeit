import Header from '../components/Header';
import DashboardStats from '../components/DashboardStats';

export default function Dashboard() {
  return (
    <>
      <Header />
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
        <DashboardStats />
      </div>
    </>
  );
}