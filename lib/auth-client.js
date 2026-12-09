// lib/auth-client.js
// Used inside React components (browser) to log in, register, log out and read the session.
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient();

export const { signIn, signUp, signOut, useSession } = authClient;