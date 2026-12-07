import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';
import { Kunde } from '@/types';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const [rows]: any = await pool.execute('SELECT * FROM kunden WHERE id = ?', [params.id]);
    if (rows.length === 0) return NextResponse.json({ error: 'Nicht gefunden' }, { status: 404 });
    return NextResponse.json(rows[0]);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const body: Kunde = await request.json();
    const query = `UPDATE kunden SET vorname=?, nachname=?, email=?, telefon=?, strasse=?, plz=?, stadt=?, unternehmen=?, status=? WHERE id=?`;
    const values = [body.vorname, body.nachname, body.email, body.telefon, body.strasse, body.plz, body.stadt, body.unternehmen, body.status, params.id];
    
    await pool.execute(query, values);
    return NextResponse.json({ message: 'Aktualisiert' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    await pool.execute('DELETE FROM kunden WHERE id = ?', [params.id]);
    return NextResponse.json({ message: 'Gelöscht' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}