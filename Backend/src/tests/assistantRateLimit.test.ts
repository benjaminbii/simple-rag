import { describe, it, expect } from "vitest";
import express from "express";
import request from "supertest";
import { createAssistantRateLimit } from "../middleware/assistantRateLimit.js";

describe("Assistant rate limiter", () => {
  it("should reject requests after the allowed limit", async () => {
    const app = express();

    // Use a fresh limiter so this test does not affect the real application.
    app.post("/ask", createAssistantRateLimit(), (_req, res) => {
      res.status(200).json({ message: "Request accepted." });
    });

    // Simulate 20 accepted requests without calling the AI service.
    for (let i = 0; i < 20; i++) {
      const response = await request(app).post("/ask");

      expect(response.status).toBe(200);
    }

    // The next request should be rejected.
    const response = await request(app).post("/ask");

    expect(response.status).toBe(429);

    expect(response.body).toEqual({
      error: "Too many questions.",
      message: "Please try again in 15 minutes.",
    });
  });
});
