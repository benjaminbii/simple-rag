import express from "express";
import "dotenv/config";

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

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
