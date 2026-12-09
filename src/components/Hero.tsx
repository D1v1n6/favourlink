function Hero() {
  return (
    <section className="relative flex min-h-[600px] w-full items-center overflow-hidden sm:min-h-[650px]">
      {/* Background image (swap for next/image with fill + priority if on Next.js) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=75')",
        }}
      />

      {/* Navy overlay */}
      <div aria-hidden="true" className="absolute inset-0 bg-navy/85" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-4 flex flex-wrap items-center gap-3 sm:mb-5 sm:gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold sm:text-sm sm:tracking-[0.25em]">
              Favourlink Consultancy
            </p>
            <span className="h-px w-12 shrink-0 bg-gold sm:w-24" />
          </div>

          <h1 className="break-words text-[2rem] font-bold leading-[1.1] tracking-tight text-white min-[400px]:text-4xl sm:text-5xl lg:text-6xl">
            Connecting Capability.{" "}
            <span className="block text-gold">With Opportunity.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:mt-6 sm:text-lg">
            Professional human resource management and staffing solutions
            helping businesses find the right people and individuals discover
            the right opportunities.
          </p>

          <div className="mt-7 flex flex-row gap-3 sm:mt-8 sm:gap-4">
            <a
              href="#contact"
              className="flex-1 rounded-full bg-gold px-4 py-3.5 text-center text-sm font-semibold text-navy transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:flex-none sm:px-7 sm:text-base"
            >
              Looking for Work
            </a>

            <a
              href="#contact"
              className="flex-1 rounded-full border border-white px-4 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-white hover:text-navy motion-reduce:transition-none sm:flex-none sm:px-7 sm:text-base"
            >
              Need Staff?
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
