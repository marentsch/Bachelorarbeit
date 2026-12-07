import { NextResponse } from "next/server";
import { Kundendaten } from "../repositories/KundenRepository";
import { Request } from "next/server";

export async function GET(req: Request) {
  const status = req.query.status && (req.query.status.toLowerCase() === "aktiv" ? "Aktiv" : "Inaktiv") || undefined;
  const customers = await KundendatenRepository.getAllCustomers(status);
  return NextResponse.json({ customers });
}

export async function POST(req: Request) {
  const body = await req.json();
  // Pflichtfelder prüfen
  if (!body.vorname || !body.nachname || !body.email) {
    return NextResponse.json({ error: "Vorname, Nachname und E-Mail sind Pflichtfelder." }, { status: 400 });
  }
  // Email-Existenzprüfung
  const existiert = await KundendatenRepository.existsByEmail(body.email);
  if (existiert) {
    return NextResponse.json({ error: "E-Mail-Adresse bereits vergeben." }, { status: 400 });
  }
  // Kundenstatus auf Aktiv setzen
  body.kundenstatus = "Aktiv";
  const id = await KundendatenRepository.createCustomer(body);
  return NextResponse.json({ id });
}

export async function PUT(req: Request) {
  const { id } = parseInt(req.url.split("/").pop(), 10);
  if (isNaN(id)) return NextResponse.json({ error: "Keinen gültigen Kunden-ID" }, { status: 400 });
  const body = await req.json();
  await KundendatenRepository.updateCustomer(id, body);
  return NextResponse.json({ success: true });
}

export async function DELETE(req: Request) {
  const { id } = parseInt(req.url.split("/").pop(), 10);
  if (isNaN(id)) return NextResponse.json({ error: "Keinen gültigen Kunden-ID" }, { status: 400 });
  await KundendatenRepository.deleteCustomer(id);
  return NextResponse.json({ success: true });
}

// Hilfsfunktion für Email-Existenzprüfung
async function existsByEmail(email: string): Promise<boolean> {
  const conn = await db.getClient();
  const [rows] = await conn.query("SELECT id FROM kunden WHERE email = ?", [email]);
  await db.releaseConnection(conn);
  return rows.length > 0;
}