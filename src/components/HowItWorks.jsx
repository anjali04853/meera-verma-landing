/**
 * HowItWorks.jsx
 * Step-by-step numbered process section.
 */

const STEPS = [
  {
    number: "01",
    title: "Create a free account",
    description:
      "Sign up in under 60 seconds – no credit card required. Access previews of every course instantly.",
  },
  {
    number: "02",
    title: "Choose your learning path",
    description:
      "Browse structured paths curated by industry experts, or build your own from individual modules.",
  },
  {
    number: "03",
    title: "Learn at your own pace",
    description:
      "Watch lessons, complete projects, and participate in live Q&As on any device, whenever works for you.",
  },
  {
    number: "04",
    title: "Earn your certificate",
    description:
      "Complete assessments, receive your certificate, and share it directly to LinkedIn with one click.",
  },
];

/** Single numbered step card. */
function Step({ number, title, description, isLast }) {
  return (
    <li className="relative flex gap-6">
      {/* Connector line (hidden on last item) */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="absolute left-6 top-14 bottom-0 w-0.5 bg-brand-100 hidden sm:block"
        />
      )}

      {/* Number badge */}
      <div className="relative flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-white font-bold text-sm shadow-lg">
        {number}
      </div>

      {/* Content */}
      <div className="pb-10">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-gray-500">{description}</p>
      </div>
    </li>
  );
}

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-brand-50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-start">
          {/* Heading column */}
          <header>
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-brand-600">
              The process
            </span>
            <h2
              id="how-it-works-heading"
              className="text-3xl font-extrabold text-gray-900 sm:text-4xl"
            >
              From zero to certified in four steps
            </h2>
            <p className="mt-4 max-w-md text-base text-gray-500 leading-relaxed">
              We've made the journey from complete beginner to job-ready
              professional as frictionless as possible.
            </p>
          </header>

          {/* Steps column */}
          <ol className="mt-12 lg:mt-0" aria-label="Steps to get started">
            {STEPS.map((step, idx) => (
              <Step
                key={step.number}
                {...step}
                isLast={idx === STEPS.length - 1}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

