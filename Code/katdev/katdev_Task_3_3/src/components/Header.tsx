'use client';

export default function Header() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-semibold">Kundenverwaltung</h1>
        <div>
          <a href="/" className="px-3 hover:underline">Dashboard</a>
          <a href="/customers" className="px-3 hover:underline">Kunden</a>
        </div>
      </div>
    </nav>
  );
}