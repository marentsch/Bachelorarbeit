import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white py-4 px-4 flex items-center justify-between">
      <div>
        <h1 className="font-bold text-3xl">Kundenverwaltung</h1>
      </div>
      <ul>
        <li>
          <Link href="/">Dashboard</Link>
        </li>
        <li>
          <Link href="/kunden">Kunden</Link>
        </li>
      </ul>
    </nav>
  );
}