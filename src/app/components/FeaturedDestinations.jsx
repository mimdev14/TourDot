import Link from "next/link";

const tours = [
  {
    id: 1,
    title: "Cox's Bazar Beach Escape",
    location: "Cox's Bazar, Bangladesh",
    duration: "3 Days / 2 Nights",
    price: 8500,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "Sajek Valley Adventure",
    location: "Rangamati, Bangladesh",
    duration: "2 Days / 1 Night",
    price: 6500,
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "Sylhet Tea Garden Tour",
    location: "Sylhet, Bangladesh",
    duration: "4 Days / 3 Nights",
    price: 9900,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
];

export default function FeaturedDestinations() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
              Explore Bangladesh
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Featured destinations
            </h2>

            <p className="mt-4 text-slate-600">
              Browse popular trips selected for beach lovers, mountain seekers,
              and culture explorers.
            </p>
          </div>

          <Link
            href="/destinations"
            className="font-semibold text-emerald-700 transition hover:text-emerald-900"
          >
            View all destinations →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour) => (
            <article
              key={tour.id}
              className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={tour.image}
                alt={tour.title}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">
                <p className="text-sm font-medium text-emerald-700">
                  📍 {tour.location}
                </p>

                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  {tour.title}
                </h3>

                <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
                  <span>🗓 {tour.duration}</span>
                  <span className="font-semibold text-amber-500">★ 4.8</span>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                  <p className="text-lg font-bold text-slate-900">
                    ৳{tour.price.toLocaleString()}
                    <span className="text-sm font-normal text-slate-500">
                      {" "}
                      / person
                    </span>
                  </p>

                  <Link
                    href={`/destinations/${tour.id}`}
                    className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}