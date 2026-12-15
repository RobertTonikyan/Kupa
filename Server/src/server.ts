import { createAPP } from './app';
import { config } from './config';
import { connectDB } from './db';

async function startServer() {
    await connectDB();

    const app = createAPP();
    app.listen(config.port, () => {
        console.log(`Server is running on  http://localhost:${config.port}`);
    });
}

startServer().catch((error) => {
    console.error("Failed to start server:", error);
    process.exit(1);
});