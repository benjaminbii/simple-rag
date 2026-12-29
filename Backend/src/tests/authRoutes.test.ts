import { beforeEach, describe, it, expect, vi } from "vitest";
import express from "express";
import cookieParser from "cookie-parser";
import request from "supertest";
import jwt from "jsonwebtoken";

import authRouter from "../modules/auth/auth.routes.js";
import { authConfig } from "../modules/auth/auth.config.js";
import {
  loginUser,
  registerUser,
  getUserById,
} from "../modules/auth/auth.service.js";
import { pool } from "../db.js";

vi.mock("../modules/auth/auth.service.js", () => ({
  loginUser: vi.fn(),
  registerUser: vi.fn(),
  getUserById: vi.fn(),
}));

vi.mock("../db.js", () => ({
  pool: {
    query: vi.fn(),
  },
}));

function createTestApp() {
  const app = express();

  app.use(express.json());
  app.use(cookieParser());
  app.use("/api/v1/auth", authRouter);

  return app;
}

function createToken(userId = 1) {
  return jwt.sign({ userId, role: "admin" }, authConfig.jwtSecret, {
    expiresIn: "1h",
  });
}

const trustedOrigin = "http://localhost:5173";

describe("Authentication routes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should reject login when credentials are invalid", async () => {
    vi.mocked(loginUser).mockResolvedValueOnce(null);

    const response = await request(createTestApp())
      .post("/api/v1/auth/login")
      .set("Origin", trustedOrigin)
      .send({
        email: "wrong@example.com",
        password: "incorrect-password",
      });

    expect(response.status).toBe(401);
    expect(response.body).toEqual({
      error: "Invalid email or password.",
    });
  });

  it("should reject login when required fields are missing", async () => {
    const response = await request(createTestApp())
      .post("/api/v1/auth/login")
      .set("Origin", trustedOrigin)
      .send({ email: "admin@example.com" });

    expect(response.status).toBe(400);
    expect(loginUser).not.toHaveBeenCalled();
  });

  it("should successfully log in and set a secure cookie", async () => {
    vi.mocked(loginUser).mockResolvedValueOnce({
      token: createToken(),
      user: {
        id: 1,
        name: "Test Admin",
        email: "admin@example.com",
        role: "admin",
      },
    });

    const response = await request(createTestApp())
      .post("/api/v1/auth/login")
      .set("Origin", trustedOrigin)
      .send({
        email: "admin@example.com",
        password: "a-valid-test-password",
      });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Login successful.");

    const cookie = response.headers["set-cookie"]?.[0];

    expect(cookie).toContain(`${authConfig.cookieName}=`);
    expect(cookie).toContain("HttpOnly");
    expect(cookie).toContain("SameSite=Lax");
  });

  it("should reject registration without authentication", async () => {
    const response = await request(createTestApp())
      .post("/api/v1/auth/register")
      .set("Origin", trustedOrigin)
      .send({
        name: "Test Editor",
        email: "editor@example.com",
        password: "a-valid-test-password",
      });

    expect(response.status).toBe(401);
    expect(registerUser).not.toHaveBeenCalled();
  });

  it("should reject registration by an editor", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [{ id: 2, role: "editor" }],
    } as never);

    const response = await request(createTestApp())
      .post("/api/v1/auth/register")
      .set("Origin", trustedOrigin)
      .set("Cookie", `${authConfig.cookieName}=${createToken(2)}`)
      .send({
        name: "Another Editor",
        email: "another@example.com",
        password: "a-valid-test-password",
      });

    expect(response.status).toBe(403);
    expect(registerUser).not.toHaveBeenCalled();
  });

  it("should allow an admin to register an editor", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [{ id: 1, role: "admin" }],
    } as never);

    vi.mocked(registerUser).mockResolvedValueOnce({
      id: 3,
      name: "Test Editor",
      email: "editor@example.com",
      role: "editor",
    });

    const response = await request(createTestApp())
      .post("/api/v1/auth/register")
      .set("Origin", trustedOrigin)
      .set("Cookie", `${authConfig.cookieName}=${createToken()}`)
      .send({
        name: "Test Editor",
        email: "editor@example.com",
        password: "a-valid-test-password",
      });

    expect(response.status).toBe(201);
    expect(response.body.user.role).toBe("editor");
    expect(registerUser).toHaveBeenCalledOnce();
  });

  it("should return the current user's profile", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [{ id: 1, role: "admin" }],
    } as never);

    vi.mocked(getUserById).mockResolvedValueOnce({
      id: 1,
      name: "Test Admin",
      email: "admin@example.com",
      role: "admin",
    });

    const response = await request(createTestApp())
      .get("/api/v1/auth/me")
      .set("Cookie", `${authConfig.cookieName}=${createToken()}`);

    expect(response.status).toBe(200);
    expect(response.body.user.role).toBe("admin");
    expect(getUserById).toHaveBeenCalledWith(1);
  });

  it("should successfully log out and clear the session cookie", async () => {
    const response = await request(createTestApp())
      .post("/api/v1/auth/logout")
      .set("Origin", trustedOrigin);

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Logout successful.");

    const cookie = response.headers["set-cookie"]?.[0];

    expect(cookie).toContain(`${authConfig.cookieName}=`);
    expect(cookie).toContain("Expires=Thu, 01 Jan 1970");
  });

  it("should reject registration when the email already exists", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
        rows: [{ id: 1, role: "admin" }],
    } as never);

    vi.mocked(registerUser).mockResolvedValueOnce(null);

    const response = await request(createTestApp())
        .post("/api/v1/auth/register")
        .set("Origin", trustedOrigin)
        .set("Cookie", `${authConfig.cookieName}=${createToken()}`)
        .send({
            name: "Test Editor",
            email: "existing@example.com",
            password: "a-valid-test-password",
        });

    expect(response.status).toBe(409);
    expect(response.body).toEqual({
        error: "An account with this email already exists.",
    });
});

it("should reject registration with invalid details", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
        rows: [{ id: 1, role: "admin" }],
    } as never);

    const response = await request(createTestApp())
        .post("/api/v1/auth/register")
        .set("Origin", trustedOrigin)
        .set("Cookie", `${authConfig.cookieName}=${createToken()}`)
        .send({
            name: "A",
            email: "invalid-email",
            password: "short",
        });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe("Invalid registration details.");
    expect(registerUser).not.toHaveBeenCalled();
});


it("should reject login requests from untrusted origins", async () => {
    const response = await request(createTestApp())
        .post("/api/v1/auth/login")
        .set("Origin", "https://evil.example")
        .send({
            email: "admin@example.com",
            password: "a-valid-test-password",
        });

    expect(response.status).toBe(403);
    expect(response.body).toEqual({
        error: "Request origin is not allowed.",
    });

    expect(loginUser).not.toHaveBeenCalled();
});

it("should reject session retrieval when the user no longer exists", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
        rows: [{ id: 1, role: "admin" }],
    } as never);

    vi.mocked(getUserById).mockResolvedValueOnce(null);

    const response = await request(createTestApp())
        .get("/api/v1/auth/me")
        .set("Cookie", `${authConfig.cookieName}=${createToken()}`);

    expect(response.status).toBe(401);
    expect(response.body).toEqual({
        error: "User account no longer exists.",
    });
});
});
