import express from "express";
import askRouter from "./routes/ask.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";
import categoryRouter from "./modules/categories/category.routes.js";
import articleRouter from "./modules/articles/article.routes.js";
import assistantRouter from "./modules/assistant/assistant.routes.js";

const app = express();

const PORT = process.env.PORT || 3000;

// Reject excessively large JSON requests before processing them.
app.use(express.json({ limit: "64kb" }));

// Simple health-check endpoint.
app.get("/", (_req, res) => {
    res.json({
        message: "Simple RAG API is running!",
    });
});

// Mount the question-answering route.
app.use("/api/ask", askRouter);

//categories
app.use("/api/v1/categories", categoryRouter);

//articles
app.use("/api/v1/articles", articleRouter);

//assistant
app.use("/api/v1/assistant", assistantRouter);

//Handle unknown routes with a 404 response.
app.use(notFound);

// Error handling middleware must come after routes.
app.use(errorHandler);

export default app;