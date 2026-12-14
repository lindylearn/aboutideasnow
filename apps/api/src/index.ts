import "dotenv/config";
// Must come before the routes, so errors in async handlers become 500s instead of crashes
import "express-async-errors";
import express, { Application } from "express";
import cors from "cors";
import { router } from "./routes/index.js";

// Setup express server
const app: Application = express();

// Process middleware
app.use(cors());
app.use(express.json({ limit: "5mb" }));

// Handle requests
app.use(router);

// Start server
const PORT: number = parseInt(process.env.PORT as string, 10) || 7101;
const server = app.listen(PORT, () => {
    console.log(`API listening on port ${PORT}`);
});

// Keep serving if a background task fails
process.on("unhandledRejection", (err) => console.error("Unhandled rejection", err));

// Finish open requests before a deploy stops the machine
for (const signal of ["SIGINT", "SIGTERM"]) {
    process.on(signal, () => server.close(() => process.exit(0)));
}
