import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.26),_transparent_35%),radial-gradient(circle_at_bottom_left,_rgba(14,165,233,0.18),_transparent_40%)]" />

      <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-300">
            Plan less. Experience more.
          </p>

          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Your next great journey starts with{" "}
            <span className="text-emerald-400">TourDot.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            Explore handpicked tours, discover amazing places, and book travel
            experiences made for unforgettable memories.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/destinations"
              className="rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Explore Tours
            </Link>

            <Link
              href="/how-it-works"
              className="rounded-lg border border-slate-600 px-6 py-3 font-semibold text-white transition hover:border-emerald-400 hover:text-emerald-300"
            >
              How It Works
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 text-sm">
            <div>
              <p className="text-2xl font-bold text-white">500+</p>
              <p className="mt-1 text-slate-400">Travel experiences</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">50+</p>
              <p className="mt-1 text-slate-400">Destinations worldwide</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">4.9/5</p>
              <p className="mt-1 text-slate-400">Traveler rating</p>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="absolute -inset-5 rounded-[2rem] bg-emerald-500/20 blur-3xl" />

          <div className="relative rounded-[2rem] border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Featured destination
            </p>

            <h2 className="mt-4 text-4xl font-bold text-white">
              Mountains, lakes, and stories worth telling.
            </h2>

            <p className="mt-5 text-slate-300">
              Find guided escapes, cultural adventures, beach holidays, and
              more—all in one place.
            </p>

            <Link
              href="/destinations"
              className="mt-8 inline-block font-semibold text-emerald-300 hover:text-emerald-200"
            >
              Find your adventure →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}