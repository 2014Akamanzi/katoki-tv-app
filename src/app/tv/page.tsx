import Link from "next/link";

const YT = process.env.KATOKI_TV_YOUTUBE_URL || "https://www.youtube.com";

export default function TvPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto w-full max-w-4xl">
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
          <h1 className="text-2xl font-bold text-slate-900">Katoki TV programmes</h1>
          <p className="mt-2 text-slate-600">
            We blend Ubuntu-inspired messages with education, interviews, counselling themes,
            mentorship, leadership reflection, and community engagement.
          </p>

          <a
            href={YT}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Open our YouTube channel
          </a>
        </div>
      </div>
    </main>
  );
}
