// pages/dashboard.tsx
import { getStatistiken } from "../lib/db";
import { Navbar } from "../components/Navbar";
import { Meldung } from "../components/Meldung";

export default async function Dashboard() {
  const [statistiken, setStatistiken] = useState<{ aktiv: number; inaktiv: number }>({ aktiv: 0, inaktiv: 0 });
  const [fehler, setFehler] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const rows = await db().query(
          `SELECT status, COUNT(*) as anz FROM kunden GROUP BY status`
        );
        const map = { aktiv: 0, inaktiv: 0 };
        for (const row of rows) {
          if (row.status === "aktiv") map.aktiv = row.anz;
          else if (row.status === "inaktiv") map.inaktiv = row.anz;
        }
        setStatistiken(map);
      } catch (e) {
        setFehler("Fehler beim Abrufen der Statistiken: " + e.message);
        setTimeout(() => setFehler(null), 3000);
      }
    }
    load();
  }, []);

  return (
    <div>
      <Navbar />
      <main className="px-8 py-8 max-w-md mx-auto md:px-0 bg-white rounded shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">Kundenübersicht – Dashboard</h1>
        {fehler && <Meldung art="error" text={fehler} />}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
          <div>
            <h2 className="mb-4 text-xl font-semibold">Aktive Kunden</h2>
            <div className="bg-gray-100 p-4 rounded">
              {statistiken.aktiv === 0 ? (
                <span>0</span>
              ) : (
                <span>{statistiken.aktiv}</span>
              )}
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-xl font-semibold">Inaktive Kunden</h2>
            <div className="bg-gray-100 p-4 rounded">
              {statistiken.inaktiv === 0 ? (
                <span>0</span>
              ) : (
                <span>{statistiken.inaktiv}</span>
              )}
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-xl font-semibold">Gesamtzahl</h2>
            <div className="bg-gray-100 p-4 rounded text-lg">
              {statistiken.aktiv + statistiken.inaktiv}
            </div>
          </div>
        </div>
        <div className="mt-8">
          <button
            onClick={() => {
              // Eventuell: Export als CSV oder weitere Statistiken
              alert("Export-Feature kommt bald!");
            }}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700"
          >
            Export als CSV
          </button>
        </div>
      </main>
    </div>
  );
}

// Hilfsfunktion für die Statistiken
export async function getStatistiken() {
  const pool = await db();
  const rows = await pool.query(
    `SELECT status, COUNT(*) as anz FROM kunden GROUP BY status`
  );
  const map = { aktiv: 0, inaktiv: 0 };
  for (const row of rows) {
    if (row.status === "aktiv") map.aktiv = row.anz;
    else if (row.status === "inaktiv") map.inaktiv = row.anz;
  }
  return map;
}