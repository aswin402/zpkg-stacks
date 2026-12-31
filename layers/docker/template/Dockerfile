{% if runtime == "bun" %}FROM oven/bun:1-alpine AS deps
WORKDIR /app
COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile || bun install

FROM oven/bun:1-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY . .
USER bun
EXPOSE {{ port }}
CMD ["bun", "run", "start"]
{% elif runtime == "node" %}FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml* package-lock.json* ./
RUN corepack enable && (pnpm install --frozen-lockfile 2>/dev/null || npm ci 2>/dev/null || npm install)
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
USER node
EXPOSE {{ port }}
CMD ["npm", "run", "start"]
{% elif runtime == "python" %}FROM ghcr.io/astral-sh/uv:python3.13-bookworm-slim AS builder
WORKDIR /app
COPY pyproject.toml uv.lock* ./
RUN uv sync --no-dev --no-install-project
COPY . .
RUN uv sync --no-dev

FROM python:3.13-slim-bookworm AS runner
WORKDIR /app
RUN useradd --create-home appuser
COPY --from=builder /app/.venv /app/.venv
COPY --from=builder /app/app /app/app
ENV PATH="/app/.venv/bin:$PATH"
USER appuser
EXPOSE {{ port }}
CMD ["granian", "--interface", "asgi", "--host", "0.0.0.0", "--port", "{{ port }}", "app.main:app"]
{% else %}FROM rust:1-bookworm AS builder
WORKDIR /app
COPY Cargo.toml Cargo.lock* ./
COPY src ./src
RUN cargo build --release

FROM debian:bookworm-slim AS runner
WORKDIR /app
RUN useradd --create-home appuser
COPY --from=builder /app/target/release/{{ project_name | kebab }} /usr/local/bin/app
USER appuser
EXPOSE {{ port }}
CMD ["/usr/local/bin/app"]
{% endif %}
