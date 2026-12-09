function CTA() {
  return (
    <section id="contact" className="bg-white px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 rounded-2xl bg-navy px-6 py-7 text-center sm:flex-row sm:px-10 sm:py-8 sm:text-left">
        <div>
          <h2 className="text-xl font-bold leading-tight text-white sm:text-2xl">
            Ready to find the right opportunity
            <br className="hidden sm:block" /> or the right people?
          </h2>

          <p className="mt-2 text-sm text-white/70">
            Get in touch with Favourlink today.
          </p>
        </div>

        <a
          href="#contact"
          className="shrink-0 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          Contact Us →
        </a>
      </div>
    </section>
  );
}

export default CTA;