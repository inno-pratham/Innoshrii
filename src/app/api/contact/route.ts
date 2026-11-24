import { NextRequest, NextResponse } from "next/server";
import { pool, initDb } from "@/lib/db";
import { sendContactEmails } from "@/lib/mail";

export async function POST(req: NextRequest) {
  try {
    await initDb();
    const body = await req.json();
    const { fullName, email, phone, sector, engagement, overview } = body;

    if (!fullName || !email || !phone || !overview) {
      return NextResponse.json(
        { error: "Full Name, Email, Phone, and System Overview are required." },
        { status: 400 }
      );
    }

    // Ensure contact_inquiries table exists
    await pool.query(`
      CREATE TABLE IF NOT EXISTS contact_inquiries (
        id SERIAL PRIMARY KEY,
        full_name VARCHAR(255) NOT NULL,
        email VARCHAR(180) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        sector VARCHAR(120),
        engagement VARCHAR(120),
        overview TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Insert inquiry
    const insertRes = await pool.query(
      `INSERT INTO contact_inquiries (full_name, email, phone, sector, engagement, overview)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *;`,
      [fullName, email, phone, sector || "", engagement || "", overview]
    );

    // Attempt sending emails (graceful if SMTP credentials take time)
    try {
      await sendContactEmails({
        fullName,
        email,
        phone,
        sector,
        engagement,
        overview,
      });
    } catch (mailError) {
      console.error("Nodemailer dispatch error on contact inquiry:", mailError);
    }

    return NextResponse.json(
      { success: true, inquiry: insertRes.rows[0] },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Internal server error submitting inquiry" },
      { status: 500 }
    );
  }
}
