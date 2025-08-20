import { NextResponse } from 'next/server';
import { pool } from '../../../lib/db'; // 3x naik folder


export async function GET() {
  const { rows } = await pool.query('SELECT * FROM "Todo" ORDER BY "createdAt" DESC');
  return NextResponse.json(rows);
}


export async function POST(req) {
  const { title } = await req.json();
  await pool.query(
    'INSERT INTO "Todo" ("id","title","done","createdAt") VALUES (gen_random_uuid(), $1, false, NOW())',
    [title]
  );
  return NextResponse.json({ success: true });
}
