// app/api/auth/[...all]/route.js
// One catch-all route that handles every BetterAuth request (login, register, session, Google...)
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { GET, POST } = toNextJsHandler(auth);