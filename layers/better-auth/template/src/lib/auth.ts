import { betterAuth } from "better-auth";

const secret = process.env.BETTER_AUTH_SECRET;
const baseURL = process.env.BETTER_AUTH_URL;

if (!secret || secret.length < 32) {
  throw new Error("BETTER_AUTH_SECRET must be set to at least 32 characters");
}

export const auth = betterAuth({
  secret,
  baseURL,
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
});

export type AuthSession = typeof auth.$Infer.Session;
