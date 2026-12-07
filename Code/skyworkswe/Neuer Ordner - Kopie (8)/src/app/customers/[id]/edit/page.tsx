import db from "@/src/db";
import { redirect } from "next/navigation";

export default async function EditCustomer({ params }: { params: { id: string } }) {
  const [rows] = await db.query("SELECT * FROM kunden WHERE id = ?", [params.id]);
  const customer = rows[0];

  if (typeof window === 'undefined') {
    return (
      <form action={async (formData) => {
        const vorname = formData.get('vorname');
        const nachname = formData.get('nachname');
        const email = formData.get('email');
        const telefonnummer = formData.get('telefonnummer');
        const strasse_hausnummer = formData.get('strasse_hausnummer');
        const postleitzahl = formData.get('postleitzahl');
        const stadt = formData.get('stadt');
        const unternehmen = formData.get('unternehmen');
        const kundenstatus = formData.get('kundenstatus');

        try {
          await db.execute(
            "UPDATE kunden SET vorname = ?, nachname = ?, email = ?, telefonnummer = ?, strasse_hausnummer = ?, postleitzahl = ?, stadt = ?, unternehmen = ?, kundenstatus = ? WHERE id = ?",
            [vorname, nachname, email, telefonnummer, strasse_hausnummer, postleitzahl, stadt, unternehmen, kundenstatus, params.id]
          );
          redirect('/customers');
        } catch (error) {
          console.error(error);
        }
      }} className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Kunde bearbeiten</h1>
        <div className="mb-4">
          <label htmlFor="vorname" className="block text-sm font-medium">Vorname</label>
          <input type="text" name="vorname" id="vorname" defaultValue={customer.vorname} required className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="nachname" className="block text-sm font-medium">Nachname</label>
          <input type="text" name="nachname" id="nachname" defaultValue={customer.nachname} required className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium">E-Mail</label>
          <input type="email" name="email" id="email" defaultValue={customer.email} required className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="telefonnummer" className="block text-sm font-medium">Telefonnummer</label>
          <input type="text" name="telefonnummer" id="telefonnummer" defaultValue={customer.telefonnummer} className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="strasse_hausnummer" className="block text-sm font-medium">Straße und Hausnummer</label>
          <input type="text" name="strasse_hausnummer" id="strasse_hausnummer" defaultValue={customer.strasse_hausnummer} className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="postleitzahl" className="block text-sm font-medium">Postleitzahl</label>
          <input type="text" name="postleitzahl" id="postleitzahl" defaultValue={customer.postleitzahl} className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="stadt" className="block text-sm font-medium">Stadt</label>
          <input type="text" name="stadt" id="stadt" defaultValue={customer.stadt} className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="unternehmen" className="block text-sm font-medium">Unternehmen</label>
          <input type="text" name="unternehmen" id="unternehmen" defaultValue={customer.unternehmen} className="mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="kundenstatus" className="block text-sm font-medium">Kundenstatus</label>
          <select name="kundenstatus" id="kundenstatus" defaultValue={customer.kundenstatus} className="mt-1 block w-full p-2 border border-gray-300 rounded">
            <option value="Aktiv">Aktiv</option>
            <option value="Inaktiv">Inaktiv</option>
          </select>
        </div>
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Speichern</button>
      </form>
    )
  }
}