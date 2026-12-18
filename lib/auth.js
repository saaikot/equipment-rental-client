// lib/auth.js
// This file runs ONLY on the server. It sets up login, register and Google login.
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

// Reuse one MongoDB connection in development (Next.js reloads files often)
const globalForMongo = globalThis;
if (!globalForMongo._mongoClient) {
  globalForMongo._mongoClient = new MongoClient(process.env.MONGODB_URI);
}
const db = globalForMongo._mongoClient.db(process.env.DB_NAME);

export const auth = betterAuth({
  // BetterAuth saves users, sessions and accounts in MongoDB.
  // The users go to the "user" collection, which our Express middleware reads for roles.
  database: mongodbAdapter(db),
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  // Websites that are allowed to send login requests.
  // The live URL comes from BETTER_AUTH_URL, the localhost ones are for development.
  // filter(Boolean) removes empty values, so a missing env variable never breaks the config.
  trustedOrigins: [
    process.env.BETTER_AUTH_URL,
    "http://localhost:3001",
    "http://localhost:3000",
  ].filter(Boolean),

  // Email + password login (password min length 6, as the assignment requires)
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  // Google login. New Google users automatically get the "customer" role (see below).
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    },
  },

  // Extra fields saved on every user
  user: {
    additionalFields: {
      // input: false means a user can NOT choose their own role while registering.
      // Without this anyone could register as admin (a serious security hole).
      role: { type: "string", defaultValue: "customer", input: false },
      phone: { type: "string", required: false },
      address: { type: "string", required: false },
    },
  },
});