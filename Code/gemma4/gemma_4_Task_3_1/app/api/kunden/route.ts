import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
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

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status } = body;

    const [result] = await pool.execute(
      `INSERT INTO kunden (vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [vorname, nachname, email, telefon, strasse_hausnummer, plz, stadt, unternehmen, status]
    );

    return NextResponse.json({ id: (result as any).insertId, message: 'Kunde erfolgreich angelegt' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}