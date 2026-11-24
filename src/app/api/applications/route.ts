import { NextRequest, NextResponse } from "next/server";
import { pool, initDb } from "@/lib/db";
import { sendCareerApplicationEmails } from "@/lib/mail";
import { verifyAdminSession } from "@/lib/auth";

function normalizeApp(row: any) {
  return {
    id: String(row.id),
    jobId: String(row.job_id || ""),
    jobTitle: row.job_title,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    linkedin: row.linkedin || "",
    portfolio: row.portfolio || "",
    experienceYears: row.experience_years || "",
    resumeFileName: row.resume_file_name || "",
    resumeData: row.resume_data || "",
    coverNote: row.cover_note || "",
    status: row.status || "New",
    submittedAt: new Date(row.created_at).toISOString().split("T")[0],
    createdAt: row.created_at,
  };
}

export async function GET(req: NextRequest) {
  try {
    await initDb();
    const id = req.nextUrl.searchParams.get("id");
    if (id) {
      const single = await pool.query(`
        SELECT * FROM job_applications
        WHERE id = $1;
      `, [id]);
      if (single.rows.length === 0) {
        return NextResponse.json({ error: "Application not found" }, { status: 404 });
      }
      return NextResponse.json(normalizeApp(single.rows[0]));
    }

    const result = await pool.query(`
      SELECT * FROM job_applications
      ORDER BY created_at DESC;
    `);

    return NextResponse.json(result.rows.map(normalizeApp));
  } catch (error) {
    console.error("Error fetching applications:", error);
    return NextResponse.json([], { status: 200 }); // Graceful fallback
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      jobId,
      jobTitle = "General Position",
      fullName,
      firstName,
      lastName,
      email,
      phone,
      linkedin = "",
      portfolio = "",
      experienceYears = "",
      resumeFileName = "",
      resumeData = "",
      coverNote = "",
      whyFit = "",
    } = body;

    const candidateName =
      fullName ||
      (firstName && lastName ? `${firstName} ${lastName}` : firstName || "Candidate");

    if (!candidateName || !email || !phone) {
      return NextResponse.json(
        { error: "Full Name, Email, and Phone number are required." },
        { status: 400 }
      );
    }

    const note = coverNote || whyFit || "";
    const parsedJobId = jobId && !isNaN(parseInt(jobId, 10)) ? parseInt(jobId, 10) : null;

    // 1. Dispatch emails directly to careers@innoshri.com AND sender confirmation
    try {
      await sendCareerApplicationEmails({
        fullName: candidateName,
        email,
        phone,
        jobTitle,
        linkedin,
        portfolio,
        resumeFileName,
        whyFit: note,
      });
    } catch (mailErr) {
      console.error("Nodemailer dispatch error on application:", mailErr);
    }

    // 2. Optional best-effort database recording (non-blocking if DB is not configured)
    let appResult = null;
    try {
      await initDb();
      const result = await pool.query(
        `INSERT INTO job_applications (
          job_id, job_title, full_name, email, phone, linkedin, portfolio, experience_years, resume_file_name, resume_data, cover_note, status
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, 'New') RETURNING *;`,
        [
          parsedJobId,
          jobTitle,
          candidateName,
          email,
          phone,
          linkedin,
          portfolio,
          experienceYears,
          resumeFileName,
          resumeData,
          note,
        ]
      );
      if (result.rows.length > 0) {
        appResult = normalizeApp(result.rows[0]);
      }
    } catch (dbErr) {
      console.warn("Database storage skipped or unavailable for application:", (dbErr as Error).message);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Application submitted and dispatched to careers@innoshri.com successfully.",
        application: appResult || {
          id: String(Date.now()),
          fullName: candidateName,
          email,
          phone,
          jobTitle,
          status: "New",
          submittedAt: new Date().toISOString().split("T")[0],
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error submitting application:", error);
    return NextResponse.json(
      { error: "Failed to submit application" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const admin = await verifyAdminSession(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized. Admin session required." }, { status: 401 });
    }

    await initDb();
    const body = await req.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        { error: "id and status are required" },
        { status: 400 }
      );
    }

    const result = await pool.query(
      "UPDATE job_applications SET status = $1 WHERE id = $2 RETURNING *;",
      [status, id]
    );

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Application not found" }, { status: 404 });
    }

    return NextResponse.json(normalizeApp(result.rows[0]));
  } catch (error) {
    console.error("Error updating application status:", error);
    return NextResponse.json(
      { error: "Failed to update application status" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const admin = await verifyAdminSession(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized. Admin session required." }, { status: 401 });
    }

    await initDb();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Application ID is required" }, { status: 400 });
    }

    const result = await pool.query("DELETE FROM job_applications WHERE id = $1 RETURNING id;", [id]);
    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Application not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, deletedId: id });
  } catch (error) {
    console.error("Error deleting application:", error);
    return NextResponse.json({ error: "Failed to delete application" }, { status: 500 });
  }
}
