import { NextRequest, NextResponse } from "next/server";
import { pool, initDb } from "@/lib/db";
import { verifyPassword, hashPassword } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    await initDb();
    const body = await req.json();
    const { usernameOrEmail, password } = body;

    if (!usernameOrEmail || !password) {
      return NextResponse.json(
        { error: "Username/Email and Password are required." },
        { status: 400 }
      );
    }

    const result = await pool.query(
      `SELECT id, username, email, password_hash, name, role 
       FROM admin_users 
       WHERE LOWER(username) = LOWER($1) OR LOWER(email) = LOWER($1)
       LIMIT 1;`,
      [usernameOrEmail.trim()]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: "Invalid username or password" },
        { status: 401 }
      );
    }

    const user = result.rows[0];

    // Check password with bcrypt support
    const isValid = verifyPassword(password, user.password_hash);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid username or password" },
        { status: 401 }
      );
    }

    // Auto-upgrade plaintext to bcrypt hash in database if needed
    if (!user.password_hash.startsWith("$2")) {
      const hashed = hashPassword(password);
      await pool.query("UPDATE admin_users SET password_hash = $1 WHERE id = $2;", [
        hashed,
        user.id,
      ]);
    }

    // Set simple secure session token
    const token = Buffer.from(
      JSON.stringify({
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        time: Date.now(),
      })
    ).toString("base64");

    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      token,
    });

    response.cookies.set("admin_session", token, {
      httpOnly: false, // Accessible to client for instant auth state sync
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      sameSite: "lax",
    });

    return response;
  } catch (error) {
    console.error("Admin login error:", error);
    return NextResponse.json(
      { error: "Internal server error during login" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    await initDb();
    const token =
      req.cookies.get("admin_session")?.value ||
      req.headers.get("authorization")?.replace("Bearer ", "");

    if (!token) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    try {
      const decoded = JSON.parse(
        Buffer.from(token, "base64").toString("utf-8")
      );
      const res = await pool.query(
        "SELECT id, username, email, name, role FROM admin_users WHERE id = $1;",
        [decoded.id]
      );

      if (res.rows.length === 0) {
        return NextResponse.json({ authenticated: false }, { status: 401 });
      }

      return NextResponse.json({
        authenticated: true,
        user: res.rows[0],
      });
    } catch {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }
  } catch (error) {
    console.error("Session verification error:", error);
    return NextResponse.json({ authenticated: false }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete("admin_session");
  return response;
}
