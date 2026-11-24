import { NextRequest, NextResponse } from "next/server";
import { pool, initDb } from "@/lib/db";
import { verifyAdminSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    await initDb();
    
    // Ensure table and columns exist
    await pool.query(`
      CREATE TABLE IF NOT EXISTS contact_inquiries (
        id SERIAL PRIMARY KEY,
        full_name VARCHAR(255) NOT NULL,
        email VARCHAR(180) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        sector VARCHAR(120),
        engagement VARCHAR(120),
        overview TEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'New',
        notes TEXT DEFAULT '',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Ensure status and notes columns exist if table was created previously
    await pool.query(`
      ALTER TABLE contact_inquiries 
      ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'New',
      ADD COLUMN IF NOT EXISTS notes TEXT DEFAULT '';
    `);

    const id = req.nextUrl.searchParams.get("id");
    if (id) {
      const single = await pool.query(`
        SELECT 
          id,
          full_name as "fullName",
          email,
          phone,
          sector,
          engagement,
          overview,
          COALESCE(status, 'New') as status,
          COALESCE(notes, '') as notes,
          created_at as "createdAt"
        FROM contact_inquiries
        WHERE id = $1;
      `, [id]);
      if (single.rows.length === 0) {
        return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
      }
      return NextResponse.json(single.rows[0]);
    }

    const result = await pool.query(`
      SELECT 
        id,
        full_name as "fullName",
        email,
        phone,
        sector,
        engagement,
        overview,
        COALESCE(status, 'New') as status,
        COALESCE(notes, '') as notes,
        created_at as "createdAt"
      FROM contact_inquiries
      ORDER BY created_at DESC;
    `);

    return NextResponse.json(result.rows);
  } catch (error) {
    console.error("Error fetching inquiries:", error);
    return NextResponse.json([], { status: 200 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    // Authenticate admin session
    const authUser = await verifyAdminSession(req);
    if (!authUser) {
      return NextResponse.json(
        { error: "Unauthorized. Admin credentials required." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { id, status, notes } = body;

    if (!id) {
      return NextResponse.json({ error: "Inquiry ID is required" }, { status: 400 });
    }

    const updateFields: string[] = [];
    const values: any[] = [];
    let paramIndex = 1;

    if (status) {
      updateFields.push(`status = $${paramIndex++}`);
      values.push(status);
    }
    if (typeof notes === "string") {
      updateFields.push(`notes = $${paramIndex++}`);
      values.push(notes);
    }

    if (updateFields.length === 0) {
      return NextResponse.json({ error: "Nothing to update" }, { status: 400 });
    }

    values.push(id);
    const query = `
      UPDATE contact_inquiries
      SET ${updateFields.join(", ")}
      WHERE id = $${paramIndex}
      RETURNING 
        id,
        full_name as "fullName",
        email,
        phone,
        sector,
        engagement,
        overview,
        status,
        notes,
        created_at as "createdAt";
    `;

    const res = await pool.query(query, values);
    if (res.rows.length === 0) {
      return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, inquiry: res.rows[0] });
  } catch (error) {
    console.error("Error updating inquiry:", error);
    return NextResponse.json({ error: "Failed to update inquiry" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const authUser = await verifyAdminSession(req);
    if (!authUser) {
      return NextResponse.json(
        { error: "Unauthorized. Admin credentials required." },
        { status: 401 }
      );
    }

    await initDb();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Inquiry ID is required" }, { status: 400 });
    }

    const res = await pool.query("DELETE FROM contact_inquiries WHERE id = $1 RETURNING id;", [id]);
    if (res.rows.length === 0) {
      return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, deletedId: id });
  } catch (error) {
    console.error("Error deleting inquiry:", error);
    return NextResponse.json({ error: "Failed to delete inquiry" }, { status: 500 });
  }
}
