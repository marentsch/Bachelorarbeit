import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function GET() {
  try {
    const [[{ total }]: any] = await pool.execute('SELECT COUNT(*) as total FROM kunden');
    const [[{ active }]: any] = await pool.execute('SELECT COUNT(*) as active FROM kunden WHERE status = "Aktiv"');
    return NextResponse.json({ total, active, inactive: total - active });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}