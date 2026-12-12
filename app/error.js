// app/error.js  (catches unexpected errors in any page)
"use client";
export default function Error({ reset }) {
  return (
    <section className="grid min-h-[60vh] place-items-center px-4 text-center">
      <div>
        <h1 className="text-2xl font-bold">Something went wrong</h1>
        <p className="mt-2 opacity-70">Please try again.</p>
        <button onClick={reset} className="btn btn-primary mt-6">Try again</button>
      </div>
    </section>
  );
}