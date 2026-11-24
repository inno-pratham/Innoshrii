const { Pool } = require("pg");
const fs = require("fs");
const path = require("path");

async function main() {
  const pool = new Pool({
    host: process.env.PG_HOST || "localhost",
    port: parseInt(process.env.PG_PORT || "5432", 10),
    user: process.env.PG_USER || "postgres",
    password: process.env.PG_PASSWORD || "password",
    database: process.env.PG_DATABASE || "postgres",
  });

  const sqlPath = path.join(__dirname, "..", "schema.sql");
  const sql = fs.readFileSync(sqlPath, "utf8");

  console.log("Connecting to PostgreSQL and applying schema.sql...");
  try {
    await pool.query(sql);
    console.log("Successfully initialized PostgreSQL database with schema.sql!");
  } catch (err) {
    console.error("Database schema initialization failed:", err);
  } finally {
    await pool.end();
  }
}

main();
