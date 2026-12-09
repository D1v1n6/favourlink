function AudienceSection() {
  return (
    <section className="bg-navy py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 md:grid-cols-2">
          {/* Job Seekers */}
          <div className="rounded-2xl bg-white p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              For Individuals
            </p>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy">
              Looking for work?
            </h2>

            <p className="mt-3 text-sm leading-6 text-muted">
              Take the next step in your career. Favourlink helps connect
              capable individuals with opportunities that match their skills
              and experience.
            </p>

            <a
              href="#contact"
              className="mt-5 inline-flex items-center rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-navy transition hover:-translate-y-0.5 hover:shadow-md"
            >
              Find an Opportunity →
            </a>
          </div>

          {/* Employers */}
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              For Businesses
            </p>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">
              Need staff?
            </h2>

            <p className="mt-3 text-sm leading-6 text-white/70">
              Build a stronger team with staffing and recruitment support
              designed around your organisation's workforce needs.
            </p>

            <a
              href="#contact"
              className="mt-5 inline-flex items-center rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-navy"
            >
              Talk to Favourlink →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AudienceSection;