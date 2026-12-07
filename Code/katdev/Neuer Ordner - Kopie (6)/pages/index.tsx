import Layout from '../components/Layout';
import DashboardStats from '../components/DashboardStats';

export default function Dashboard({ stats }: any) {
  return (
    <Layout>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Willkommen im Dashboard</h1>
        <p className="text-gray-600 mt-2">Übersicht über Ihre Kunden</p>
      </div>
      <DashboardStats stats={stats} />
    </Layout>
  );
}

export { getServerSideProps } from '../components/DashboardStats';