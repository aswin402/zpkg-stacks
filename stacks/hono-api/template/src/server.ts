import { serve } from "@hono/node-server";
import { app } from "./app";
import { env } from "./lib/env";
import { logger } from "./lib/logger";

const isBun = typeof (globalThis as { Bun?: unknown }).Bun !== "undefined";

if (!isBun) {
  serve({ fetch: app.fetch, port: env.PORT }, (info) => {
    logger.info({ port: info.port }, "{{ project_name }} listening (Node)");
  });
} else {
  logger.info({ port: env.PORT }, "{{ project_name }} ready (Bun)");
}

export default {
  port: env.PORT,
  fetch: app.fetch,
};
