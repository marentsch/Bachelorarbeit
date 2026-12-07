import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const [rows]: any = await pool.execute('SELECT * FROM kunden WHERE id = ?', [params.id]);
    if (rows.length === 0) return NextResponse.json({ error: 'Nicht gefunden' }, { status: 404 });
    return NextResponse.json(rows[0]);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const { vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status } = body;

    await pool.execute(
      `UPDATE kunden SET vorname=?, nachname=?, email=?, telefon=?, strasse_hausnummer=?, plz=?, stadt=?, unternehmen=?, status=? WHERE id=?`,
      [vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status, params.id]
    );
    return NextResponse.json({ message: 'Kunde aktualisiert' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await pool.execute('DELETE FROM kunden WHERE id = ?', [params.id]);
    return NextResponse.json({ message: 'Kunde gelöscht' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}