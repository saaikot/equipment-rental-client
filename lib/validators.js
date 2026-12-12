// lib/validators.js
// Password rule from the assignment: uppercase + lowercase + at least 6 characters.
// Returns an error message, or null when the password is valid.
export function validatePassword(password) {
  if (!/[A-Z]/.test(password)) return "Password must have an uppercase letter";
  if (!/[a-z]/.test(password)) return "Password must have a lowercase letter";
  if (password.length < 6) return "Password must be at least 6 characters";
  return null;
}

// Only allow redirects to pages inside our own site (blocks "?next=https://evil.com")
export function safeNext(next) {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
}