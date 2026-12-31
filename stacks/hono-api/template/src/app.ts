import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger as httpLogger } from "hono/logger";
import { corsOrigins } from "./lib/env";
import { globalErrorHandler } from "./middleware/error";

export const app = new Hono();

app.use("*", httpLogger());
app.use(
  "*",
  cors({
    origin: (origin) => (corsOrigins.includes(origin) ? origin : ""),
    credentials: true,
  }),
);

app.get("/health", (c) =>
  c.json({
    ok: true,
    service: "{{ project_name | kebab }}",
    timestamp: new Date().toISOString(),
  }),
);

app.notFound((c) => c.json({ ok: false, error: "Route not found" }, 404));
app.onError(globalErrorHandler);
