import { beforeEach, describe, it, expect, vi } from "vitest";
import request from "supertest";
import { generateAnswer } from "../rag/answer.js";

import app from "../app.js";

vi.mock("../rag/answer.js", () => ({
  generateAnswer: vi.fn(),
}));

describe("GET /", () => {
    it("should return a successful health-check response", async () => {
        const response = await request(app).get("/");

        expect(response.status).toBe(200);

        expect(response.body).toEqual({ message: "Simple RAG API is running!" });
    });
});


describe("POST /api/ask - validation", () => {
    it("should reject a missing question", async () => {
        const response = await request(app)
            .post("/api/ask")
            .send({});

        expect(response.status).toBe(400);

        expect(response.body).toEqual({
            error: "Question must be a string.",
        });
    });

    it("should reject an empty question", async () => {
        const response = await request(app)
            .post("/api/ask")
            .send({ question: "" });

        expect(response.status).toBe(400);

        expect(response.body).toEqual({
            error: "Question cannot be empty.",
        });
    });

    it("should reject a question containing only spaces", async () => {
        const response = await request(app)
            .post("/api/ask")
            .send({ question: "     " });

        expect(response.status).toBe(400);

        expect(response.body).toEqual({
            error: "Question cannot be empty.",
        });
    });

    it("should reject a question that is not a string", async () => {
        const response = await request(app)
            .post("/api/ask")
            .send({ question: 123 });

        expect(response.status).toBe(400);

        expect(response.body).toEqual({
            error: "Question must be a string.",
        });
    });
});

describe("POST /api/ask - success", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return an answer for a valid question", async () => {
    vi.mocked(generateAnswer).mockResolvedValue(
      "The Pro plan costs $15 per month.",
    );

    const response = await request(app)
      .post("/api/ask")
      .send({
        question: "How much does the Pro subscription cost?",
      });

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      question: "How much does the Pro subscription cost?",
      answer: "The Pro plan costs $15 per month.",
    });

    expect(generateAnswer).toHaveBeenCalledWith(
      "How much does the Pro subscription cost?",
    );
  });
});
