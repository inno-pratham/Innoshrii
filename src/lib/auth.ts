import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { pool, initDb } from "./db";

export function hashPassword(plain: string): string {
  return bcrypt.hashSync(plain, 10);
}

export function verifyPassword(plain: string, hashOrPlain: string): boolean {
  if (!hashOrPlain) return false;
  // If bcrypt hash
  if (hashOrPlain.startsWith("$2a$") || hashOrPlain.startsWith("$2b$") || hashOrPlain.startsWith("$2y$")) {
    return bcrypt.compareSync(plain, hashOrPlain);
  }
  // Plaintext match fallback
  return plain === hashOrPlain;
}

export async function verifyAdminSession(req: NextRequest) {
  try {
    await initDb();
    const token =
      req.cookies.get("admin_session")?.value ||
      req.headers.get("authorization")?.replace("Bearer ", "");

    if (!token) return null;

    const decoded = JSON.parse(Buffer.from(token, "base64").toString("utf-8"));
    if (!decoded || !decoded.id) return null;

    const res = await pool.query(
      "SELECT id, username, email, name, role FROM admin_users WHERE id = $1 LIMIT 1;",
      [decoded.id]
    );

    if (res.rows.length === 0) return null;
    return res.rows[0];
  } catch {
    return null;
  }
}
