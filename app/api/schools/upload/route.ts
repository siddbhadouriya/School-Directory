import { NextRequest, NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import path from "path";
import fs from "fs";
import { randomUUID } from "crypto";

export const runtime = "nodejs"; // ensure Node runtime
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    // Parse multipart form
    const formData = await req.formData();

    const name = (formData.get("name") || "").toString().trim();
    const address = (formData.get("address") || "").toString().trim();
    const city = (formData.get("city") || "").toString().trim();
    const state = (formData.get("state") || "").toString().trim();
    const contact = (formData.get("contact") || "").toString().trim();
    const email_id = (formData.get("email_id") || "").toString().trim();
    const file = formData.get("image") as File | null;

    if (!name || !address || !city || !state || !contact || !email_id || !file) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Basic validations (server-side defense-in-depth)
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email_id);
    const contactOk = /^\d{7,15}$/.test(contact);
    if (!emailOk) return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    if (!contactOk) return NextResponse.json({ error: "Invalid contact" }, { status: 400 });

    // Save file to /public/schoolImages
    const bytes = Buffer.from(await file.arrayBuffer());
    const ext = path.extname(file.name || "").toLowerCase() || ".jpg";
    const allowed = [".jpg", ".jpeg", ".png", ".webp"];
    if (!allowed.includes(ext)) {
      return NextResponse.json({ error: "Unsupported image type" }, { status: 400 });
    }

    const filename = `${Date.now()}_${randomUUID()}${ext}`;
    const imagesDir = path.join(process.cwd(), "public", "schoolImages");
    if (!fs.existsSync(imagesDir)) fs.mkdirSync(imagesDir, { recursive: true });
    const filePath = path.join(imagesDir, filename);
    fs.writeFileSync(filePath, bytes);

    const relativePath = `/schoolImages/${filename}`;

    // Insert into DB
    const pool = getPool();
    await pool.execute(
      "INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, address, city, state, contact, relativePath, email_id]
    );

    return NextResponse.json({ success: true });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (e: any) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
