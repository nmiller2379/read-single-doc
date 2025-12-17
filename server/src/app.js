import express from "express";
import cors from "cors";
import { notFoundHandler, errorHandler } from "./middleware.js";
import todoRouter from "./features/todos.js";

const app = express();

app.use(express.json());
app.use(cors());

// Health check
app.get("/health", (req, res) =>
  res.json({ ok: true, project: "get-single-doc" })
);

// API routes
app.use("/api/v1", todoRouter);

// Errors
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
