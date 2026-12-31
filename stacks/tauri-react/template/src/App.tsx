import { useState } from "react";
import { greetNative } from "./lib/ipc";

export function App() {
  const [name, setName] = useState("Rust");
  const [reply, setReply] = useState("");

  async function handleGreet() {
    const res = await greetNative(name);
    setReply(res);
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-3xl font-bold">{{ project_name }}</h1>
      <div className="flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded border px-3 py-1.5"
          placeholder="Your name"
        />
        <button
          type="button"
          onClick={handleGreet}
          className="rounded border px-4 py-1.5 font-medium"
        >
          Call Rust IPC
        </button>
      </div>
      {reply && <p className="text-sm text-neutral-500">{reply}</p>}
    </main>
  );
}
