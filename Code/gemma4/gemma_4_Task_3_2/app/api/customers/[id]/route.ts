import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const customers = await query('SELECT * FROM kunden WHERE id = ?', [params.id]);
    return NextResponse.json(customers[0]);
  } catch (error) {
    return NextResponse.json({ error: 'Fehler beim Abrufen' }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json();
    const { vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status } = body;

    const sql = `UPDATE kunden SET vorname=?, nachname=?, email=?, telefon=?, strasse_hausnummer=?, plz=?, stadt=?, unternehmen=?, status=? WHERE id=?`;
    await query(sql, [vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status, params.id]);
    
    return NextResponse.json({ message: 'Kunde aktualisiert' });
  } catch (error) {
    return NextResponse.json({ error: 'Fehler beim Aktualisieren' }, { status: 400 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    await query('DELETE FROM kunden WHERE id = ?', [params.id]);
    return NextResponse.json({ message: 'Kunde gelöscht' });
  } catch (error) {
    return NextResponse.json({ error: 'Fehler beim Löschen' }, { status: 500 });
  }
}