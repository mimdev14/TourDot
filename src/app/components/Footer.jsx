import Link from "next/link";

const footerLinks = {
  Explore: [
    { label: "Home", href: "/" },
    { label: "Destinations", href: "/destinations" },
    { label: "How It Works", href: "/how-it-works" },
  ],
  Support: [
    { label: "Help Center", href: "/help" },
    { label: "Contact Us", href: "/contact" },
    { label: "Travel Guide", href: "/travel-guide" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link
            href="/"
            className="text-2xl font-extrabold tracking-tight text-white"
          >
            Tour<span className="text-emerald-400">Dot</span>
          </Link>

          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
            Discover memorable destinations and book your next adventure with
            confidence.
          </p>
        </div>

        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h3 className="font-semibold text-white">{title}</h3>

            <ul className="mt-4 space-y-3">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-emerald-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="font-semibold text-white">Newsletter</h3>

          <p className="mt-4 text-sm leading-6 text-slate-400">
            Get travel inspiration and special offers in your inbox.
          </p>

          <form className="mt-4 flex gap-2">
            <label htmlFor="email" className="sr-only">
              Email address
            </label>

            <input
              id="email"
              type="email"
              placeholder="Your email"
              className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-500"
            />

            <button
              type="submit"
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-center text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:text-left lg:px-8">
          <p>© {new Date().getFullYear()} TourDot. All rights reserved.</p>

          <div className="flex justify-center gap-4">
            <Link href="/privacy" className="hover:text-emerald-400">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-emerald-400">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}