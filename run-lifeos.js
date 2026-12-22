const http = require("http");
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const rootDir = path.resolve(__dirname, "..");
const backendDir = path.join(rootDir, "backend");
const frontendDir = path.join(rootDir, "lifeos_work");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2"
};

function startFrontend(port = 8000) {
  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url, `http://127.0.0.1:${port}`);
    let relPath = decodeURIComponent(reqUrl.pathname);
    if (relPath === "/") relPath = "/index.html";
    const filePath = path.join(frontendDir, relPath);
    if (!filePath.startsWith(frontendDir)) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      res.end(data);
    });
  });

  return new Promise((resolve, reject) => {
    server.on("error", reject);
    server.listen(port, "127.0.0.1", () => {
      console.log(`Frontend ready at http://127.0.0.1:${port}/index.html`);
      resolve(server);
    });
  });
}

function openBrowser(url) {
  if (process.platform === "win32") {
    spawn("cmd", ["/c", "start", "", url], { detached: true, stdio: "ignore" }).unref();
  }
}

function isUrlReachable(url) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      res.resume();
      resolve(res.statusCode >= 200 && res.statusCode < 500);
    });
    req.on("error", () => resolve(false));
    req.setTimeout(1500, () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function main() {
  const url = "http://127.0.0.1:8000/index.html";
  const backendUp = await isUrlReachable("http://127.0.0.1:5000/api/health");
  const frontendUp = await isUrlReachable(url);
  if (backendUp && frontendUp) {
    console.log("LifeOS is already running. Opening browser...");
    openBrowser(url);
    return;
  }

  const backendRequire = (id) => require(require.resolve(id, { paths: [backendDir] }));

  const dotenvPath = path.join(backendDir, ".env");
  if (fs.existsSync(dotenvPath)) {
    backendRequire("dotenv").config({ path: dotenvPath });
  }

  process.env.PORT = process.env.PORT || "5000";
  process.env.JWT_SECRET = process.env.JWT_SECRET || "local-dev-lifeos-jwt-secret-change-in-production-123456";
  process.env.JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";
  process.env.FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://127.0.0.1:8000,http://localhost:8000";

  let mongod = null;
  if (!backendUp) {
    if (!process.env.MONGODB_URI) {
      console.log("No MONGODB_URI found in backend/.env; starting in-memory MongoDB...");
      const { MongoMemoryServer } = backendRequire("mongodb-memory-server");
      mongod = await MongoMemoryServer.create();
      process.env.MONGODB_URI = mongod.getUri();
      console.log("In-memory MongoDB started.");
    }

    const { startServer } = require(path.join(backendDir, "server.js"));
    await startServer();
  }

  if (!frontendUp) {
    await startFrontend(8000);
  }

  console.log(`Opening ${url} ...`);
  openBrowser(url);

  const shutdown = async () => {
    if (mongod) await mongod.stop();
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

main().catch((err) => {
  console.error("Failed to start LifeOS:", err);
  process.exit(1);
});
