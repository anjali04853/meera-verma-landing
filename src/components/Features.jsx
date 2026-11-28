/**
 * Features.jsx
 * Grid of feature cards highlighting the platform's key benefits.
 * DRY approach: feature data is defined once in a constant array.
 */

/** @type {{ icon: string; title: string; description: string }[]} */
const FEATURES = [
  {
    icon: "📱",
    title: "Mobile-First Design",
    description:
      "Every course and resource is built to look and work beautifully on any screen size, from phones to 4K monitors.",
  },
  {
    icon: "⚡",
    title: "Blazing Fast Loading",
    description:
      "Optimised assets and server-side rendering ensure your learning experience starts in under two seconds.",
  },
  {
    icon: "🎓",
    title: "Expert-Led Programs",
    description:
      "Learn from industry practitioners with real-world experience across design, development, marketing, and more.",
  },
  {
    icon: "🗓️",
    title: "Flexible Scheduling",
    description:
      "Study at your own pace. Live cohorts, recorded sessions, and self-paced tracks adapt to your calendar.",
  },
  {
    icon: "🏆",
    title: "Recognised Certificates",
    description:
      "Earn certificates on completion that are shared directly to your LinkedIn profile with a single click.",
  },
  {
    icon: "🤝",
    title: "Community Support",
    description:
      "Join active forums, peer reviews, and weekly Q&A calls to stay motivated and connected.",
  },
];

/** Reusable feature card component. */
function FeatureCard({ icon, title, description }) {
  return (
    <article className="group relative flex flex-col items-start rounded-2xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
      {/* Icon badge */}
      <div
        aria-hidden="true"
        className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-2xl group-hover:bg-brand-100 transition-colors"
      >
        {icon}
      </div>

      <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>
      <p className="text-sm leading-relaxed text-gray-500">{description}</p>
    </article>
  );
}

export default function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <header className="mx-auto max-w-2xl text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-brand-600">
            Why choose us
          </span>
          <h2
            id="features-heading"
            className="text-3xl font-extrabold text-gray-900 sm:text-4xl"
          >
            Everything you need to grow
          </h2>
          <p className="mt-4 text-base text-gray-500 leading-relaxed">
            Our platform is designed from the ground up to remove every barrier
            between you and your next skill milestone.
          </p>
        </header>

        {/* Feature grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

