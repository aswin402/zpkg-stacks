import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "../store/useThemeStore";

export function HomePage() {
  const { theme, setTheme } = useThemeStore();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-4xl font-bold tracking-tight">{{ project_name }}</h1>
      <p className="text-neutral-500 dark:text-neutral-400 max-w-md text-center">
        React 19 + Vite 8 (Rolldown) + Tailwind CSS v4 + TanStack Query + Zustand.
      </p>
      <button
        type="button"
        onClick={toggleTheme}
        className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium hover:opacity-80"
      >
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        Toggle theme ({theme})
      </button>
    </main>
  );
}
