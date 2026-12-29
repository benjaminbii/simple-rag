import { beforeEach, describe, it, expect, vi } from "vitest";
import express from "express";
import cookieParser from "cookie-parser";
import request from "supertest";
import jwt from "jsonwebtoken";

import { requireAuth, requireRole } from "../modules/auth/auth.middleware.js";
import { authConfig } from "../modules/auth/auth.config.js";
import { pool } from "../db.js";

// Mock database access so tests never modify real accounts.
vi.mock("../db.js", () => ({
  pool: {
    query: vi.fn(),
  },
}));

function createTestApp() {
  const app = express();

  app.use(cookieParser());

  app.get("/protected", requireAuth, requireRole("admin"), (_req, res) => {
    res.status(200).json({ message: "Access granted." });
  });

  return app;
}

function createToken(role: "admin" | "editor" = "admin") {
  return jwt.sign({ userId: 1, role }, authConfig.jwtSecret, {
    expiresIn: "1h",
  });
}

describe("Authentication middleware", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should reject requests without an authentication cookie", async () => {
    const app = createTestApp();

    const response = await request(app).get("/protected");

    expect(response.status).toBe(401);
    expect(response.body).toEqual({
      error: "Authentication required.",
    });

    expect(pool.query).not.toHaveBeenCalled();
  });

  it("should reject requests when the user no longer exists", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [],
    } as never);

    const app = createTestApp();

    const response = await request(app)
      .get("/protected")
      .set("Cookie", `${authConfig.cookieName}=${createToken()}`);

    expect(response.status).toBe(401);
    expect(response.body).toEqual({
      error: "User account no longer exists.",
    });
  });

  it("should use the current database role instead of the JWT role", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [{ id: 1, role: "editor" }],
    } as never);

    const app = createTestApp();

    // The JWT says admin, but the database says editor.
    const response = await request(app)
      .get("/protected")
      .set("Cookie", `${authConfig.cookieName}=${createToken("admin")}`);

    expect(response.status).toBe(403);
    expect(response.body).toEqual({
      error: "You do not have permission to perform this action.",
    });
  });

  it("should allow an existing admin to access protected routes", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [{ id: 1, role: "admin" }],
    } as never);

    const app = createTestApp();

    const response = await request(app)
      .get("/protected")
      .set("Cookie", `${authConfig.cookieName}=${createToken()}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      message: "Access granted.",
    });
  });

 it("should reject invalid authentication tokens", async () => {
    const app = createTestApp();

    const response = await request(app)
        .get("/protected")
        .set(
            "Cookie",
            `${authConfig.cookieName}=invalid.jwt.token`,
        );

    expect(response.status).toBe(401);
    expect(response.body).toEqual({
        error: "Invalid or expired authentication token.",
    });

    expect(pool.query).not.toHaveBeenCalled();
}); 
});
