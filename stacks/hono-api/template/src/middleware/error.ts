import type { ErrorHandler } from "hono";
import type { ContentfulStatusCode } from "hono/utils/http-status";
import { ZodError } from "zod";
import { logger } from "../lib/logger";

export class HttpError extends Error {
  constructor(
    public readonly status: ContentfulStatusCode,
    message: string,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export const globalErrorHandler: ErrorHandler = (err, c) => {
  if (err instanceof HttpError) {
    return c.json({ ok: false, error: err.message }, err.status);
  }
  if (err instanceof ZodError) {
    return c.json({ ok: false, error: "Validation failed", issues: err.issues }, 400);
  }
  logger.error({ err, path: c.req.path, method: c.req.method }, "unhandled error");
  return c.json({ ok: false, error: "Internal server error" }, 500);
};
