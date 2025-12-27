import Link from "next/link";

export default function SchedulePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto w-full max-w-5xl">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-blue-700"
            aria-label="Back to home"
          >
            ← Back to home
          </Link>
        </div>

        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">Weekly schedule</h1>
          <p className="mt-2 text-slate-600">
            We will publish a light, predictable weekly rhythm here (English and Swahili at different times).
          </p>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-slate-700">
            Coming next: your first version of the TV schedule table.
          </div>
        </div>
      </div>
    </main>
  );
}
