export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-4xl font-bold tracking-tight">{{ project_name }}</h1>
      <p className="text-neutral-500 max-w-md text-center">
        Next.js 16 (Turbopack) + React 19 + Tailwind CSS v4 + Zod + Pino.
      </p>
      <a href="/api/health" className="text-sm underline">
        Check /api/health
      </a>
    </main>
  );
}
