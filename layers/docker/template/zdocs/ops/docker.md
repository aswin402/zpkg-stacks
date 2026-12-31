# Docker Multi-Stage Deployment

Multi-stage `Dockerfile` and `docker-compose.yml` configured for the `{{ runtime }}` runtime profile on port `{{ port }}`.

## Commands

- `docker build -t {{ project_name | kebab }} .` — Build the production image.
- `docker compose up --build` — Build and start locally with optional `.env` injection.

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| Non-root `USER` in final stage | Running app process as `root` | Limits blast radius of container compromise |
| Copy lockfile first, install deps, then copy source | `COPY . .` before install | Preserves Docker dependency layer cache |
| Pass secrets via runtime env / `env_file` | `COPY .env .` inside `Dockerfile` | Prevents secrets from being baked into image layers |
