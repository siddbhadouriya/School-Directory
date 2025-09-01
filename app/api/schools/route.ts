import { NextRequest, NextResponse } from "next/server";
import { getPool } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const pool = getPool();
  const [rows] = await pool.query(
    "SELECT id, name, address, city, state, contact, image, email_id FROM schools ORDER BY id DESC"
  );
  return NextResponse.json(rows);
}
