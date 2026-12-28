import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../../db.js";
import { authConfig } from "./auth.config.js";

/**
 * Verifies administrator credentials and creates an authentication token.
 *
 * Returns null when the credentials are invalid, without revealing
 * whether the email address or password was incorrect.
 */
export async function loginUser(email: string, password: string) {
  const result = await pool.query(
    `SELECT id, name, email, password_hash, role
         FROM users
         WHERE email = $1`,
    [email.toLowerCase().trim()],
  );

  const user = result.rows[0];

  // Reject unknown accounts without revealing which credential failed.
  if (!user) {
    return null;
  }

  // Compare the submitted password with its stored bcrypt hash.
  const passwordMatches = await bcrypt.compare(password, user.password_hash);

  if (!passwordMatches) {
    return null;
  }

  // Include only necessary, non-sensitive user information in the token.
  const token = jwt.sign(
    {
      userId: user.id,
      role: user.role,
    },
    authConfig.jwtSecret,
    {
      expiresIn: authConfig.expiresIn,
    },
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
}

/**
 * Creates a new editor account.
 *
 * Passwords are hashed before storage. Duplicate email addresses
 * are rejected without exposing database errors to the client.
 */
export async function registerUser(
  name: string,
  email: string,
  password: string,
) {
  const passwordHash = await bcrypt.hash(password, 12);

  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
         VALUES ($1, $2, $3, 'editor')
         ON CONFLICT (email) DO NOTHING
         RETURNING id, name, email, role`,
    [name.trim(), email.toLowerCase().trim(), passwordHash],
  );

  // No returned row means the email already exists.
  return result.rows[0] ?? null;
}

/**
 * Retrieves a user's current profile from the database.
 *
 * We fetch fresh details instead of relying on the JWT,
 * which may contain older user information.
 */
export async function getUserById(userId: number) {
  const result = await pool.query(
    `SELECT id, name, email, role
         FROM users
         WHERE id = $1`,
    [userId],
  );

  return result.rows[0] ?? null;
}
