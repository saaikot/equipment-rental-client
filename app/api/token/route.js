// app/api/token/route.js
// After login, the browser calls this route to get a JWT.
// The browser then sends that JWT to our Express server in the Authorization header.
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import jwt from "jsonwebtoken";

export async function GET() {
  // Read the logged-in user from the BetterAuth session cookie
  const session = await auth.api.getSession({ headers: await headers() });

  // Not logged in -> no token
  if (!session) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  // Sign a token that the Express server can verify with the same JWT_SECRET.
  // We only put the email inside. The role is always read from the database on the server.
  const token = jwt.sign({ email: session.user.email, id: session.user.id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  return Response.json({ token });
}