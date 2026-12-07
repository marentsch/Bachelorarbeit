import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search') || '';
  const status = searchParams.get('status') || '';

  let sql = 'SELECT * FROM kunden WHERE (vorname LIKE ? OR nachname LIKE ? OR email LIKE ?)';
  const params = [`%${search}%`, `%${search}%`, `%${search}%`];

  if (status) {
    sql += ' AND status = ?';
    params.push(status);
  }

  sql += ' ORDER BY nachname ASC';

  try {
    const customers = await query(sql, params);
    return NextResponse.json(customers);
  } catch (error) {
    return NextResponse.json({ error: 'Datenbankfehler' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status } = body;

    const sql = `INSERT INTO kunden (vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    
    await query(sql, [vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status]);
    return NextResponse.json({ message: 'Kunde erfolgreich angelegt' }, { status: 201 });
  } catch (error: any) {
    const msg = error.code === 'ER_DUP_ENTRY' ? 'E-Mail Adresse existiert bereits' : 'Fehler beim Speichern';
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}