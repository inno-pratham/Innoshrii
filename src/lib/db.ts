import { Pool } from "pg";

const globalForPg = global as unknown as { pgPool?: Pool };

export const pool =
  globalForPg.pgPool ||
  new Pool({
    host: process.env.PG_HOST || "localhost",
    port: parseInt(process.env.PG_PORT || "5432", 10),
    user: process.env.PG_USER || "postgres",
    password: process.env.PG_PASSWORD || "password",
    database: process.env.PG_DATABASE || "postgres",
    max: 10,
    idleTimeoutMillis: 30000,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPg.pgPool = pool;
}

let isInitialized = false;

export async function initDb() {
  if (isInitialized) return;

  try {
    // 1. Admin Users Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        email VARCHAR(180) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        name VARCHAR(120) NOT NULL DEFAULT 'Innoshri Administrator',
        role VARCHAR(50) NOT NULL DEFAULT 'superadmin',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Ensure default admin user
    const adminCheck = await pool.query(
      `SELECT COUNT(*) FROM admin_users WHERE username = 'admin' OR email = 'admin@innoshri.com';`
    );
    if (parseInt(adminCheck.rows[0].count, 10) === 0) {
      await pool.query(
        `INSERT INTO admin_users (username, email, password_hash, name, role)
         VALUES ($1, $2, $3, $4, $5);`,
        [
          "admin",
          "admin@innoshri.com",
          "password",
          "Innoshri Administrator",
          "superadmin",
        ]
      );
    }

    // 2. Job Openings Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS job_openings (
        id SERIAL PRIMARY KEY,
        slug VARCHAR(255) UNIQUE NOT NULL,
        title VARCHAR(255) NOT NULL,
        department VARCHAR(100) NOT NULL DEFAULT 'Engineering',
        location VARCHAR(150) NOT NULL DEFAULT 'Pune, India (Hybrid)',
        type VARCHAR(100) NOT NULL DEFAULT 'Full-time',
        experience VARCHAR(100) NOT NULL DEFAULT 'Senior-Role',
        description TEXT NOT NULL,
        responsibilities TEXT,
        requirements TEXT NOT NULL,
        benefits TEXT,
        status VARCHAR(50) NOT NULL DEFAULT 'Active',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 3. Job Applications Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS job_applications (
        id SERIAL PRIMARY KEY,
        job_id INT REFERENCES job_openings(id) ON DELETE SET NULL,
        job_title VARCHAR(255) NOT NULL,
        full_name VARCHAR(255) NOT NULL,
        email VARCHAR(180) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        linkedin VARCHAR(255),
        portfolio VARCHAR(255),
        experience_years VARCHAR(50),
        resume_file_name VARCHAR(255),
        resume_data TEXT,
        cover_note TEXT,
        status VARCHAR(50) NOT NULL DEFAULT 'New',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
      ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS resume_data TEXT;
    `);

    // Seed default role if empty
    const jobsCheck = await pool.query(`SELECT COUNT(*) FROM job_openings;`);
    if (parseInt(jobsCheck.rows[0].count, 10) === 0) {
      await pool.query(
        `
        INSERT INTO job_openings (
          slug, title, department, location, type, experience, description, responsibilities, requirements, benefits, status
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 'Active'
        )
      `,
        [
          "senior-ai-ml-engineer",
          "Senior AI/ML Engineer",
          "Engineering",
          "Pune, India (Hybrid)",
          "Full-Time",
          "Senior-Role",
          "Build and deploy machine learning models for predictive maintenance and anomaly detection across our ResilBiz-AI platform. Work directly with infrastructure data from airports, data centres and transport hubs.",
          "Contribute to core platform features and enterprise client deliverables\nMaintain high performance and security across mission-critical systems",
          "4+ years building production ML systems.\nStrong Python, PyTorch or TensorFlow.\nExperience with time-series and sensor data.\nComfortable working with domain experts outside engineering.",
          "Competitive salary & equity packages.\nComprehensive health & wellness coverage.\nFlexible hybrid working policy.",
        ]
      );
    }

    isInitialized = true;
  } catch (err) {
    console.error("Database initialization error:", err);
  }
}
