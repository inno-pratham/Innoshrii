import { NextRequest, NextResponse } from "next/server";
import { pool, initDb } from "@/lib/db";
import { verifyAdminSession } from "@/lib/auth";

function normalizeJob(row: any) {
  const resp = Array.isArray(row.responsibilities)
    ? row.responsibilities
    : row.responsibilities
    ? row.responsibilities.split("\n").filter(Boolean)
    : [];

  const reqs = Array.isArray(row.requirements)
    ? row.requirements
    : row.requirements
    ? row.requirements.split("\n").filter(Boolean)
    : [];

  return {
    id: String(row.id),
    slug: row.slug,
    title: row.title,
    department: row.department,
    location: row.location,
    type: row.type,
    experience: row.experience,
    description: row.description,
    responsibilities: resp,
    requirements: reqs,
    benefits: row.benefits || "",
    status: row.status || "Active",
    postedAt: new Date(row.created_at).toISOString().split("T")[0],
    createdAt: row.created_at,
  };
}

export async function GET(req: NextRequest) {
  try {
    await initDb();
    const url = new URL(req.url);
    const slug = url.searchParams.get("slug");
    const id = url.searchParams.get("id");

    if (slug) {
      const res = await pool.query(
        "SELECT * FROM job_openings WHERE slug = $1 LIMIT 1;",
        [slug]
      );
      if (res.rows.length === 0) {
        return NextResponse.json({ error: "Job not found" }, { status: 404 });
      }
      return NextResponse.json(normalizeJob(res.rows[0]));
    }

    if (id) {
      const res = await pool.query(
        "SELECT * FROM job_openings WHERE id = $1 LIMIT 1;",
        [id]
      );
      if (res.rows.length === 0) {
        return NextResponse.json({ error: "Job not found" }, { status: 404 });
      }
      return NextResponse.json(normalizeJob(res.rows[0]));
    }

    const result = await pool.query(
      "SELECT * FROM job_openings ORDER BY created_at DESC;"
    );
    const jobs = result.rows.map(normalizeJob);
    return NextResponse.json(jobs);
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return NextResponse.json([], { status: 200 }); // Graceful fallback
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await verifyAdminSession(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized. Admin session required." }, { status: 401 });
    }

    await initDb();
    const body = await req.json();
    const {
      title,
      department = "Engineering",
      location = "Pune, India (Hybrid)",
      type = "Full-Time",
      experience = "Senior-Role",
      description = "",
      responsibilities = [],
      requirements = [],
      benefits = "",
      status = "Active",
    } = body;

    if (!title || !description) {
      return NextResponse.json(
        { error: "Title and description are required." },
        { status: 400 }
      );
    }

    // Generate unique slug
    let baseSlug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    let slug = baseSlug;
    let counter = 1;

    while (true) {
      const check = await pool.query(
        "SELECT id FROM job_openings WHERE slug = $1;",
        [slug]
      );
      if (check.rows.length === 0) break;
      slug = `${baseSlug}-${counter++}`;
    }

    const respText = Array.isArray(responsibilities)
      ? responsibilities.join("\n")
      : String(responsibilities || "");
    const reqsText = Array.isArray(requirements)
      ? requirements.join("\n")
      : String(requirements || "");

    const result = await pool.query(
      `INSERT INTO job_openings (
        slug, title, department, location, type, experience, description, responsibilities, requirements, benefits, status
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *;`,
      [
        slug,
        title,
        department,
        location,
        type,
        experience,
        description,
        respText,
        reqsText,
        benefits,
        status,
      ]
    );

    return NextResponse.json(normalizeJob(result.rows[0]), { status: 201 });
  } catch (error) {
    console.error("Error creating job:", error);
    return NextResponse.json(
      { error: "Failed to create job opening" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const admin = await verifyAdminSession(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized. Admin session required." }, { status: 401 });
    }

    await initDb();
    const body = await req.json();
    const {
      id,
      title,
      department,
      location,
      type,
      experience,
      description,
      status,
    } = body;

    if (!id) {
      return NextResponse.json({ error: "Job ID required" }, { status: 400 });
    }

    const result = await pool.query(
      `UPDATE job_openings
       SET title = COALESCE($1, title),
           department = COALESCE($2, department),
           location = COALESCE($3, location),
           type = COALESCE($4, type),
           experience = COALESCE($5, experience),
           description = COALESCE($6, description),
           status = COALESCE($7, status)
       WHERE id = $8
       RETURNING *;`,
      [title, department, location, type, experience, description, status, id]
    );

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Job not found" }, { status: 404 });
    }

    return NextResponse.json(normalizeJob(result.rows[0]));
  } catch (error) {
    console.error("Error updating job:", error);
    return NextResponse.json(
      { error: "Failed to update job" },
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
    const url = new URL(req.url);
    const id = url.searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Job ID required" }, { status: 400 });
    }

    await pool.query("DELETE FROM job_openings WHERE id = $1;", [id]);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting job:", error);
    return NextResponse.json(
      { error: "Failed to delete job" },
      { status: 500 }
    );
  }
}
