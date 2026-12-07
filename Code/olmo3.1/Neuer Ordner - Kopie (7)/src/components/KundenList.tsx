import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Kundendaten } from "../repositories/KundenRepository";
import { db } from "../utils/db";

interface Kundensummary {
  id: number;
  vorname: string;
  nachname: string;
  email: string;
  kundenstatus: string;
}

export interface KundenListProps {
  status?: "Aktiv" | "Inaktiv" | undefined;
}

const KundenList: React.FC<KundenListProps> = ({ status }) => {
  const [customers, setCustomers] = useState<Kundensummary[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchCustomers = async () => {
      const c = await KundendatenRepository.getAllCustomers(status);
      setCustomers(c.map(c => ({
        ...c,
        // nur die wichtigsten Spalten anzeigen
      } as Kundensummary)));
    };
    fetchCustomers();
    // Update bei Status-Änderung
    router.asPath?.includes("/kunden") && router.events.on("routeChangeComplete", fetchCustomers);
  }, [status]);

  return (
    <div className="max-w-2xl mx-auto mt-8 p-4 border rounded">
      <h2 className="text-2xl font-semibold mb-4">Kundenübersicht</h2>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const newKundendata: Kundendaten = {
            vorname: formData.get("vorname") as string,
            nachname: formData.get("nachname") as string,
            email: formData.get("email") as string,
            telefonnummer: formData.get("telefonnummer") || "",
            strasse: formData.get("strasse") || "",
            hausnummer: formData.get("hausnummer") || "",
            plz: formData.get("plz") as string,
            stadt: formData.get("stadt") as string,
            unternehmen: formData.get("unternehmen") || "",
            kundenstatus: "Aktiv"
          };
          if (!newKundendata.vorname || !newKundendata.nachname || !newKundendata.email) {
            alert("Vorname, Nachname und E-Mail sind Pflichtfelder.");
            return;
          }
          try {
            const id = await KundendatenRepository.createCustomer(newKundendata);
            setCustomers(prev => [...prev, { ...newKundendata, id }]);
            alert("Kunde erfolgreich hinzugefügt.");
          } catch (err) {
            alert("Fehler beim Hinzufügen: " + (err.message || "Unbekannter Fehler."));
          }
        }}
      >
        <input
          name="vorname"
          placeholder="Vorname"
          required
          className="mb-2 p-2 border"
          type="text"
        />
        <input
          name="nachname"
          placeholder="Nachname"
          required
          className="mb-2 p-2 border"
          type="text"
        />
        <input
          name="email"
          placeholder="E-Mail"
          required
          className="mb-2 p-2 border"
          type="email"
        />
        <div className="flex gap-3 mb-3">
          <input name="telefonnummer" placeholder="Telefon" className="p-2 border" type="text" />
          <input name="strasse" placeholder="Straße" className="p-2 border" type="text" />
          <input name="hausnummer" placeholder="Hausnummer" className="p-2 border" type="text" />
          <input name="plz" placeholder="PLZ" className="p-2 border" type="text" />
          <input name="stadt" placeholder="Stadt" className="p-2 border" type="text" />
        </div>
        <input name="unternehmen" placeholder="Unternehmen (optional)" className="mt-2 p-2 border" type="text" />
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">Kunde hinzufügen</button>
      </form>
      <div className="mt-6 border-t border-gray-300">
        <table className="min-w-full border border-gray-300 divide-y divide-gray-100">
          <thead>
            <tr>
              <th>Vorname</th>
              <th>Nachname</th>
              <th>E-Mail</th>
              <th>Status</th>
              <th>Aktionen</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(k => (
              <tr key={k.id}>
                <td>{k.vorname}</td>
                <td>{k.nachname}</td>
                <td>{k.email}</td>
                <td>{k.kundenstatus}</td>
                <td>
                  <button
                    onClick={() =>
                      window.location.pathname = `/kunden/${k.id}`
                    }
                    className="px-2 py-1 bg-gray-100 rounded"
                  >
                    Bearbeiten
                  </button>
                  <button
                    onClick={() =>
                      fetch(`/api/kunden/${k.id}`, { method: "DELETE" })
                        .then(() => {
                          setCustomers(prev => prev.filter(c => c.id !== k.id));
                        })
                        .catch(() => {})
                    }
                    className="px-2 py-1 bg-red-600 text-white rounded"
                  >
                    Lösen
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4 text-sm text-gray-500">
          {customers.length === 0 && (
            <div>Noch keine Kunden eingetragen.</div>
          )}
        </div>
        <div className="mb-4">
          <label htmlFor="statusfilter" className="block mb-1">Status filter:</label>
          <select
            id="statusfilter"
            value={status}
            onChange={e => {
              setCustomers([]);
              // Neuaufnahme mit neuem status
              // (Alternativ: API aufrufen, aber hier lokal)
              const newStatus = e.target.value === "" ? undefined : e.target.value;
              if (newStatus) {
                const filtered = customers.filter(c => c.kundenstatus === newStatus);
                setCustomers(filtered);
              } else {
                setCustomers(await KundendatenRepository.getAllCustomers());
              }
            }}
            className="p-2 border"
          >
            <option value="" disabled>Alle</option>
            <option value="Aktiv">Aktiv</option>
            <option value="Inaktiv">Inaktiv</option>
          </select>
        </div>
      </div>
      <div className="mt-6 text-lg font-bold text-gray-800">
        <a href="/" className="text-blue-500 underline">Zurück zur Übersicht</a>
      </div>
    </div>
  );
};

export default KundenList;