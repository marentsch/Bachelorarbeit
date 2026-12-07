import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function GET() {
  try {
    const [[{ total }]] = await pool.execute('SELECT COUNT(*) as total FROM kunden');
    const [[{ active }]] = await pool.execute('SELECT COUNT(*) as active FROM kunden WHERE status = "Aktiv"');
    const [[{ inactive }]] = await pool.execute('SELECT COUNT(*) as inactive FROM kunden WHERE status = "Inaktiv"');

    return NextResponse.json({ 
        total: (total as number), 
        active: (active as number), 
        inactive: (inactive as number) 
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}