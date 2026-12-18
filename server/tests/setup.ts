import mongoose from 'mongoose';
import { afterAll, afterEach, beforeAll } from "vitest";
import { connectDB, disconnectDB } from "../src/db";

beforeAll(async() => {
    await connectDB();
});

afterEach(async() => {
    const collections = await mongoose.connection.db!.collections();
    for (const collection of collections) {
        await collection.deleteMany({});
    }
});

afterAll(async() => {
    await disconnectDB();
});