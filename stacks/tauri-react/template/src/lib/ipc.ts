import { invoke } from "@tauri-apps/api/core";

export async function greetNative(name: string): Promise<string> {
  return invoke<string>("greet", { name });
}
