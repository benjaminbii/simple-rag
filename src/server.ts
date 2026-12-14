import express from "express";
import "dotenv/config";
import askRouter from "./routes/ask.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware: allows Express to read JSON request bodies.
app.use(express.json());

// Simple health-check endpoint.
app.get("/", (_req, res) => {
    res.json({
        message: "Simple RAG API is running!",
    });
});

// Mount the question-answering route.
app.use("/api/ask", askRouter);
// Error handling middleware must come after routes.
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
