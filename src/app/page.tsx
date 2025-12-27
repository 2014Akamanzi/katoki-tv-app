import Link from "next/link";

const YT = process.env.KATOKI_TV_YOUTUBE_URL || "https://www.youtube.com";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto w-full max-w-5xl">
        <header className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
            Katoki Foundation
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Katoki TV
          </h1>
          <p className="mt-2 text-slate-600">
            Ubuntu messages, education, interviews, community programmes, and learning content.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href={YT}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Watch now
            </a>

            <Link
              href="/schedule"
              className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            >
              View schedule
            </Link>
          </div>
        </header>

        <section className="mt-8 grid gap-6 sm:grid-cols-2">
          <Link
            href="/tv"
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-xl font-bold text-slate-900">Programmes</h2>
            <p className="mt-2 text-slate-600">
              Explore our programme focus areas and what we publish on Katoki TV.
            </p>
            <div className="mt-5 text-sm font-semibold text-blue-700">Open →</div>
          </Link>

          <a
            href="mailto:info.tv@katokifoundation.org"
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-xl font-bold text-slate-900">Contact</h2>
            <p className="mt-2 text-slate-600">
              For partnerships, guest invites, and programme proposals.
            </p>
            <div className="mt-5 text-sm font-semibold text-blue-700">
              info.tv@katokifoundation.org →
            </div>
          </a>
        </section>
      </div>
    </main>
  );
}
