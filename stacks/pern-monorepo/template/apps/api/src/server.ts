import { healthResponseSchema } from "@{{ project_name | kebab }}/shared";
import { Hono } from "hono";
import { cors } from "hono/cors";

const allowedOrigins = (process.env.CORS_ORIGINS ?? "http://localhost:5173")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

export const app = new Hono();

app.use(
  "*",
  cors({
    origin: (origin) => (allowedOrigins.includes(origin) ? origin : ""),
    credentials: true,
  }),
);

app.get("/health", (c) => {
  const payload = healthResponseSchema.parse({
    ok: true,
    service: "{{ project_name | kebab }}-api",
    timestamp: new Date().toISOString(),
  });
  return c.json(payload);
});

const port = Number(process.env.PORT ?? {{ api_port }});

export default {
  port,
  fetch: app.fetch,
};
