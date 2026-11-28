/**
 * Hero.jsx
 * Full-width landing hero with a headline, sub-copy, and two CTA buttons.
 * Uses a decorative SVG wave at the bottom to transition into the next section.
 */

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500 text-white"
    >
      {/* Decorative circles (purely visual) */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-white/10 blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
          {/* Copy column */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <span className="mb-6 inline-block rounded-full bg-white/20 px-4 py-1 text-xs font-semibold uppercase tracking-widest backdrop-blur-sm">
              Now accepting registrations
            </span>

            <h1
              id="hero-heading"
              className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl"
            >
              Skill Up.
              <br />
              <span className="text-yellow-300">Level Up.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-indigo-100 lg:mx-0 mx-auto">
              Join thousands of learners growing their careers with Meera Verma's
              curated programs. Expert-led, mobile-friendly, and designed around
              your schedule.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href="#register"
                className="rounded-lg bg-yellow-400 px-8 py-3.5 text-sm font-bold text-brand-900 shadow-lg hover:bg-yellow-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-700"
              >
                Get Started Free
              </a>
              <a
                href="#features"
                className="rounded-lg border border-white/60 bg-white/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                Learn More
              </a>
            </div>

            {/* Social proof */}
            <p className="mt-8 text-sm text-indigo-200">
              🎓 <strong className="text-white">12,000+</strong> learners enrolled &nbsp;·&nbsp;
              ⭐ <strong className="text-white">4.9</strong> avg. rating
            </p>
          </div>

          {/* Illustration column */}
          <div className="mt-16 lg:mt-0 flex justify-center">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96">
              {/* Placeholder illustration – replace with actual asset */}
              <div className="absolute inset-0 rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20 flex flex-col items-center justify-center gap-4 shadow-2xl">
                <div className="text-7xl select-none">🎯</div>
                <p className="text-sm font-semibold text-indigo-200 tracking-wide uppercase">Your next skill awaits</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div aria-hidden="true" className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-10 md:h-14">
          <path d="M0 60L1440 0V60H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}

