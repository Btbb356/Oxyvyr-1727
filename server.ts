import { Hono } from "hono";
import { serveStatic } from "hono/bun";

const app = new Hono();

// API
app.get("/api/ping", (c) => c.json({ message: `Pong! ${Date.now()}` }));
app.get("/api/health", (c) => c.json({ status: "ok" }));

// Static files from web build
app.use("/*", serveStatic({ root: "./packages/web/dist" }));

// SPA fallback — all unmatched routes serve index.html
app.get("*", async (c) => {
  const html = await Bun.file("./packages/web/dist/index.html").text();
  return c.html(html);
});

const port = Number(process.env.PORT) || 3000;
console.log(`Server running on http://localhost:${port}`);

export default { port, fetch: app.fetch };
