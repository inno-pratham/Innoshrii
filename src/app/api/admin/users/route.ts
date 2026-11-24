import { NextRequest, NextResponse } from "next/server";
import { pool, initDb } from "@/lib/db";
import { verifyAdminSession, hashPassword } from "@/lib/auth";

// GET /api/admin/users - List all admin users
export async function GET(req: NextRequest) {
  try {
    const session = await verifyAdminSession(req);
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized access: Admin session required." },
        { status: 401 }
      );
    }

    await initDb();
    const result = await pool.query(
      `SELECT id, username, email, name, role, created_at as "createdAt"
       FROM admin_users 
       ORDER BY id ASC;`
    );

    return NextResponse.json(result.rows);
  } catch (error) {
    console.error("Failed to fetch admin users:", error);
    return NextResponse.json(
      { error: "Internal server error querying admin users." },
      { status: 500 }
    );
  }
}

// POST /api/admin/users - Create new admin user
export async function POST(req: NextRequest) {
  try {
    const session = await verifyAdminSession(req);
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized access: Admin session required." },
        { status: 401 }
      );
    }

    // Only superadmin can add new administrators
    if (session.role !== "superadmin") {
      return NextResponse.json(
        { error: "Permission denied: Only Superadmin can create new administrator accounts." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { username, email, name, role, password } = body;

    // Field validation
    if (!username || !email || !name || !password) {
      return NextResponse.json(
        { error: "Full Name, Username, Email, and Password are all required." },
        { status: 400 }
      );
    }

    const cleanUsername = username.trim().toLowerCase();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanUsername.length < 3) {
      return NextResponse.json(
        { error: "Username must be at least 3 characters long." },
        { status: 400 }
      );
    }

    if (!cleanEmail.includes("@") || !cleanEmail.includes(".")) {
      return NextResponse.json(
        { error: "Please provide a valid corporate email address." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    await initDb();

    // Check duplicate username or email
    const duplicateCheck = await pool.query(
      `SELECT id, username, email FROM admin_users 
       WHERE LOWER(username) = $1 OR LOWER(email) = $2 LIMIT 1;`,
      [cleanUsername, cleanEmail]
    );

    if (duplicateCheck.rows.length > 0) {
      const match = duplicateCheck.rows[0];
      if (match.username.toLowerCase() === cleanUsername) {
        return NextResponse.json(
          { error: `The username '${cleanUsername}' is already taken.` },
          { status: 409 }
        );
      }
      return NextResponse.json(
        { error: `The email '${cleanEmail}' is already assigned to an administrator.` },
        { status: 409 }
      );
    }

    const validRole = role === "superadmin" ? "superadmin" : "admin";
    const passwordHash = hashPassword(password);

    const insertResult = await pool.query(
      `INSERT INTO admin_users (username, email, password_hash, name, role, created_at)
       VALUES ($1, $2, $3, $4, $5, NOW())
       RETURNING id, username, email, name, role, created_at as "createdAt";`,
      [cleanUsername, cleanEmail, passwordHash, name.trim(), validRole]
    );

    return NextResponse.json(
      {
        success: true,
        user: insertResult.rows[0],
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create admin user:", error);
    return NextResponse.json(
      { error: "Internal server error creating user." },
      { status: 500 }
    );
  }
}

// PATCH /api/admin/users - Update user details or reset password
export async function PATCH(req: NextRequest) {
  try {
    const session = await verifyAdminSession(req);
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized access: Admin session required." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { id, name, email, role, newPassword } = body;

    if (!id) {
      return NextResponse.json(
        { error: "Target User ID is required." },
        { status: 400 }
      );
    }

    await initDb();

    // Verify user exists
    const userRes = await pool.query(
      `SELECT id, username, email, name, role FROM admin_users WHERE id = $1 LIMIT 1;`,
      [id]
    );

    if (userRes.rows.length === 0) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    const targetUser = userRes.rows[0];

    // If updating password
    if (newPassword) {
      if (typeof newPassword !== "string" || newPassword.length < 6) {
        return NextResponse.json(
          { error: "New password must be at least 6 characters long." },
          { status: 400 }
        );
      }

      // Non-superadmins can only update their own password
      if (session.role !== "superadmin" && session.id !== Number(id)) {
        return NextResponse.json(
          { error: "Permission denied: You can only update your own password." },
          { status: 403 }
        );
      }

      const newHash = hashPassword(newPassword);
      await pool.query(
        `UPDATE admin_users SET password_hash = $1 WHERE id = $2;`,
        [newHash, id]
      );
    }

    // If updating profile fields (name, email, role)
    if (name || email || role) {
      // Role change can only be done by superadmin
      if (role && role !== targetUser.role && session.role !== "superadmin") {
        return NextResponse.json(
          { error: "Permission denied: Only Superadmin can change administrator roles." },
          { status: 403 }
        );
      }

      // Prevent demoting the last superadmin
      if (role === "admin" && targetUser.role === "superadmin") {
        const superRes = await pool.query(
          `SELECT COUNT(*) FROM admin_users WHERE role = 'superadmin';`
        );
        const superCount = parseInt(superRes.rows[0].count, 10);
        if (superCount <= 1) {
          return NextResponse.json(
            { error: "Cannot demote the sole remaining Superadministrator." },
            { status: 400 }
          );
        }
      }

      // Check email uniqueness if email changed
      if (email && email.toLowerCase() !== targetUser.email.toLowerCase()) {
        const dupCheck = await pool.query(
          `SELECT id FROM admin_users WHERE LOWER(email) = LOWER($1) AND id != $2;`,
          [email.trim(), id]
        );
        if (dupCheck.rows.length > 0) {
          return NextResponse.json(
            { error: "This email address is already in use by another administrator." },
            { status: 409 }
          );
        }
      }

      const updatedName = name ? name.trim() : targetUser.name;
      const updatedEmail = email ? email.trim().toLowerCase() : targetUser.email;
      const updatedRole = role ? (role === "superadmin" ? "superadmin" : "admin") : targetUser.role;

      await pool.query(
        `UPDATE admin_users 
         SET name = $1, email = $2, role = $3 
         WHERE id = $4;`,
        [updatedName, updatedEmail, updatedRole, id]
      );
    }

    const updatedUserRes = await pool.query(
      `SELECT id, username, email, name, role, created_at as "createdAt"
       FROM admin_users WHERE id = $1;`,
      [id]
    );

    return NextResponse.json({
      success: true,
      message: "Administrator account updated successfully.",
      user: updatedUserRes.rows[0],
    });
  } catch (error) {
    console.error("Failed to update admin user:", error);
    return NextResponse.json(
      { error: "Internal server error updating user." },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/users?id=<id> - Remove admin user
export async function DELETE(req: NextRequest) {
  try {
    const session = await verifyAdminSession(req);
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized access: Admin session required." },
        { status: 401 }
      );
    }

    if (session.role !== "superadmin") {
      return NextResponse.json(
        { error: "Permission denied: Only Superadmin can delete administrator accounts." },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Target User ID is required in query parameter." },
        { status: 400 }
      );
    }

    const targetId = parseInt(id, 10);
    if (isNaN(targetId)) {
      return NextResponse.json({ error: "Invalid User ID format." }, { status: 400 });
    }

    // Safety: User cannot delete their own active account
    if (session.id === targetId) {
      return NextResponse.json(
        { error: "Safety violation: You cannot delete your own currently logged-in account." },
        { status: 400 }
      );
    }

    await initDb();

    // Check if target user exists and role
    const userRes = await pool.query(
      `SELECT id, role, username FROM admin_users WHERE id = $1 LIMIT 1;`,
      [targetId]
    );

    if (userRes.rows.length === 0) {
      return NextResponse.json({ error: "Administrator account not found." }, { status: 404 });
    }

    const targetUser = userRes.rows[0];

    // If target is superadmin, ensure it's not the last one
    if (targetUser.role === "superadmin") {
      const superRes = await pool.query(
        `SELECT COUNT(*) FROM admin_users WHERE role = 'superadmin';`
      );
      const superCount = parseInt(superRes.rows[0].count, 10);
      if (superCount <= 1) {
        return NextResponse.json(
          { error: "Cannot delete the sole remaining Superadministrator in the system." },
          { status: 400 }
        );
      }
    }

    await pool.query(`DELETE FROM admin_users WHERE id = $1;`, [targetId]);

    return NextResponse.json({
      success: true,
      message: `Administrator '${targetUser.username}' permanently removed.`,
    });
  } catch (error) {
    console.error("Failed to delete admin user:", error);
    return NextResponse.json(
      { error: "Internal server error deleting user." },
      { status: 500 }
    );
  }
}
