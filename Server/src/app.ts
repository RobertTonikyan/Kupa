import express from "express";
import healthRoutes from "./routes/health.routes";

export function createAPP() {
    const app = express();

    app.use(express.json());

    app.use("/api/health", healthRoutes);

    return app;
}