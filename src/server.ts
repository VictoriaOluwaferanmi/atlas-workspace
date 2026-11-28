
import express from "express";

const app = express();

const PORT = Number(process.env.PORT) || 3000;
const APP_VERSION = process.env.APP_VERSION || "local";
const READY = process.env.READY !== "false";

app.use(express.json());

// Record every request and how long it takes
app.use((req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    console.log(
      JSON.stringify({
        timestamp: new Date().toISOString(),
        version: APP_VERSION,
        method: req.method,
        path: req.path,
        status: res.statusCode,
        durationMs: Date.now() - start,
      })
    );
  });

  next();
});

// Application information
app.get("/", (_req, res) => {
  res.json({
    message: "Atlas Workspace API",
    version: APP_VERSION,
    status: "running",
  });
});

// Liveness check
app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "healthy",
    version: APP_VERSION,
  });
});

// Readiness check
app.get("/ready", (_req, res) => {
  if (!READY) {
    return res.status(503).json({
      status: "not_ready",
      version: APP_VERSION,
    });
  }

  return res.status(200).json({
    status: "ready",
    version: APP_VERSION,
  });
});

// Application version
app.get("/version", (_req, res) => {
  res.json({
    application: "atlas-workspace",
    version: APP_VERSION,
    port: PORT,
  });
});

// Simulate a slow request
app.get("/slow", async (req, res) => {
  const delay = Math.min(
    Math.max(Number(req.query.ms) || 1000, 0),
    30000
  );

  await new Promise((resolve) => setTimeout(resolve, delay));

  res.json({
    message: "Slow request completed",
    version: APP_VERSION,
    delayMs: delay,
  });
});

// Simulate a backend error
app.get("/simulate-error", (_req, res) => {
  res.status(500).json({
    message: "Simulated backend error",
    version: APP_VERSION,
  });
});

// Graceful shutdown
const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(
    `Atlas Workspace ${APP_VERSION} listening on port ${PORT}`
  );
});

const shutdown = () => {
  console.log(`Shutting down ${APP_VERSION}...`);

  server.close(() => {
    console.log("Server closed.");
    process.exit(0);
  });
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
