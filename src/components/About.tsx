function About() {
  return (
    <section id="about" className="bg-cream py-10 sm:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        {/* Image */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -bottom-3 -left-3 h-16 w-16 rounded-xl bg-gold/20" />

          <div className="relative overflow-hidden rounded-2xl">
            <img
              src="/favourlink-about-photo.webp"
              alt="Favourlink Consultancy representative"
              className="h-[360px] w-full object-cover object-[center_25%] sm:h-[420px]"
            />
          </div>

          <div className="absolute -right-2 -top-2 h-10 w-10 rounded-full border-4 border-cream bg-gold" />
        </div>

        {/* Content */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            About Favourlink
          </p>

          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-navy sm:text-3xl">
            Connecting capability with opportunity.
          </h2>

          <p className="mt-4 text-sm leading-6 text-muted sm:text-base">
            Favourlink Consultancy provides human resource management and
            staffing support, helping individuals find suitable opportunities
            while helping businesses connect with capable people.
          </p>

          <p className="mt-3 text-sm leading-6 text-muted">
            Our focus is on creating the right connections and providing
            practical support throughout the process.
          </p>

          {/* Focus areas */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-white p-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-gold">01</span>
                <h3 className="text-sm font-semibold text-navy">
                  For Individuals
                </h3>
              </div>

              <p className="mt-2 text-xs leading-5 text-muted">
                Connecting job seekers with suitable opportunities.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-white p-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-gold">02</span>
                <h3 className="text-sm font-semibold text-navy">
                  For Businesses
                </h3>
              </div>

              <p className="mt-2 text-xs leading-5 text-muted">
                Supporting businesses with reliable staffing solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;