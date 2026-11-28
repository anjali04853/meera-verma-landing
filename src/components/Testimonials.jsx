/**
 * Testimonials.jsx
 * Social proof section with quote cards.
 */

const TESTIMONIALS = [
  {
    name: "Riya Sharma",
    role: "UI/UX Designer at Infosys",
    avatar: "RS",
    quote:
      "Meera Verma's program completely transformed my career. Within three months I landed my first design role. The mobile-first curriculum made it easy to learn on my commute.",
    rating: 5,
  },
  {
    name: "Arjun Mehta",
    role: "Full-Stack Developer, Freelancer",
    avatar: "AM",
    quote:
      "The React and Node.js path is incredibly well structured. The community forums kept me accountable, and the certificate opened doors I didn't expect.",
    rating: 5,
  },
  {
    name: "Priya Nair",
    role: "Digital Marketer at Zomato",
    avatar: "PN",
    quote:
      "I completed the digital marketing path while working full-time. The flexible schedule and expert mentors made all the difference. Highly recommended!",
    rating: 5,
  },
];

/** Star icon component. */
function StarRating({ count }) {
  return (
    <div aria-label={`${count} out of 5 stars`} className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="h-4 w-4 fill-yellow-400" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

/** Individual testimonial card. */
function TestimonialCard({ name, role, avatar, quote, rating }) {
  return (
    <article className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      {/* Rating */}
      <StarRating count={rating} />

      {/* Quote */}
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-gray-600">
        "{quote}"
      </blockquote>

      {/* Author */}
      <footer className="mt-6 flex items-center gap-3">
        {/* Avatar initials */}
        <div
          aria-hidden="true"
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-brand-600 text-white text-xs font-bold select-none"
        >
          {avatar}
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900">{name}</p>
          <p className="text-xs text-gray-400">{role}</p>
        </div>
      </footer>
    </article>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <header className="mx-auto max-w-2xl text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-brand-600">
            Learner stories
          </span>
          <h2
            id="testimonials-heading"
            className="text-3xl font-extrabold text-gray-900 sm:text-4xl"
          >
            Loved by thousands of learners
          </h2>
        </header>

        {/* Cards grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}

