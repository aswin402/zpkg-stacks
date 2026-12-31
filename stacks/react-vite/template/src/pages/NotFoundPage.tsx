import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-3xl font-bold">404 — Not Found</h1>
      <Link to="/" className="underline">
        Return home
      </Link>
    </main>
  );
}
