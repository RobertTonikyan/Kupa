import "dotenv/config";
import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        environment: "node",
        setupFiles: ["./tests/setup.ts"],
        fileParallelism: false,
        env: {
            NODE_ENV: "test",
            MONGODB_URI: process.env.MONGODB_TEST_URI || "mongodb://127.0.0.1:27017/kupa_test",
            JWT_SECRET: "test-secret-test-secret-test-secret-123",
            CORS_ORIGIN: "http://localhost:3000",
        },
    },
})