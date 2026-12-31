import { type HealthResponse, healthResponseSchema } from "@{{ project_name | kebab }}/shared";
import { useEffect, useState } from "react";

const apiBase = import.meta.env.VITE_API_URL ?? "http://localhost:{{ api_port }}";

export function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);

  useEffect(() => {
    fetch(`${apiBase}/health`)
      .then((r) => r.json())
      .then((data: unknown) => setHealth(healthResponseSchema.parse(data)))
      .catch(() => setHealth(null));
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-4xl font-bold">{{ project_name }}</h1>
      <p className="text-neutral-500">
        API status: {health ? `${health.service} (${health.ok ? "ok" : "down"})` : "offline"}
      </p>
    </main>
  );
}
