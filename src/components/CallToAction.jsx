/**
 * CallToAction.jsx
 * Bold full-width CTA section with a registration anchor.
 * The registration form integration point is marked with a TODO comment
 * so the future developer can drop in the form component directly.
 */

export default function CallToAction() {
  return (
    <section
      id="register"
      aria-labelledby="cta-heading"
      className="bg-brand-700 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
          {/* Copy */}
          <div className="text-center lg:text-left">
            <h2
              id="cta-heading"
              className="text-3xl font-extrabold sm:text-4xl"
            >
              Ready to start your journey?
            </h2>
            <p className="mt-4 max-w-md text-indigo-200 leading-relaxed lg:mx-0 mx-auto">
              Register today for free and get immediate access to our starter
              courses. No credit card required. Cancel anytime.
            </p>
          </div>

          {/* Registration form placeholder */}
          {/* TODO: Replace this card with the actual RegistrationForm component. */}
          <div className="mt-10 lg:mt-0">
            <div className="rounded-2xl bg-white/10 p-8 backdrop-blur-sm border border-white/20 shadow-xl">
              <form
                aria-label="Registration form"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Registration coming soon! 🎉");
                }}
                className="flex flex-col gap-4"
              >
                <div>
                  <label htmlFor="reg-name" className="block text-sm font-medium text-indigo-100 mb-1">
                    Full name
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    name="name"
                    required
                    placeholder="Meera Verma"
                    autoComplete="name"
                    className="w-full rounded-lg border-0 bg-white/20 px-4 py-2.5 text-white placeholder:text-indigo-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="reg-email" className="block text-sm font-medium text-indigo-100 mb-1">
                    Email address
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="w-full rounded-lg border-0 bg-white/20 px-4 py-2.5 text-white placeholder:text-indigo-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full rounded-lg bg-yellow-400 px-6 py-3 text-sm font-bold text-brand-900 shadow hover:bg-yellow-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-700"
                >
                  Create Free Account →
                </button>

                <p className="text-center text-xs text-indigo-300">
                  By registering you agree to our{" "}
                  <a href="#" className="underline hover:text-white transition-colors">
                    Terms of Service
                  </a>{" "}
                  &amp;{" "}
                  <a href="#" className="underline hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                  .
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

