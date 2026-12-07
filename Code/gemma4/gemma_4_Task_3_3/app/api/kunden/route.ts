import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';
import { Kunde } from '@/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search') || '';
  const status = searchParams.get('status') || '';

  try {
    let query = 'SELECT * FROM kunden WHERE (vorname LIKE ? OR nachname LIKE ? OR email LIKE ?)';
    const params = [`%${search}%`, `%${search}%`, `%${search}%`];

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    const [rows] = await pool.execute(query, params);
    return NextResponse.json(rows);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body: Kunde = await request.json();
    const query = `INSERT INTO kunden (vorname, nachname, email, telefon, strasse, plz, stadt, unternehmen, status) 
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    const values = [body.vorname, body.nachname, body.email, body.telefon, body.strasse, body.plz, body.stadt, body.unternehmen, body.status];
    
    await pool.execute(query, values);
    return NextResponse.json({ message: 'Kunde erfolgreich angelegt' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}