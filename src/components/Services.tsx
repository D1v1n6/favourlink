function Services() {
  const services = [
    {
      number: "01",
      title: "Recruitment & Placement",
      description:
        "Connecting qualified candidates with suitable opportunities.",
    },
    {
      number: "02",
      title: "Staffing Solutions",
      description:
        "Helping businesses find capable and dependable staff.",
    },
    {
      number: "03",
      title: "HR Management",
      description:
        "Practical HR support for managing and developing your workforce.",
    },
    {
      number: "04",
      title: "Training & Development",
      description:
        "Building skills and workplace readiness through focused training.",
    },
  ];

  return (
    <section id="services" className="bg-white py-1 sm:py-3">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Our Services
          </p>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            HR solutions built around people.
          </h2>

          <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
            Practical recruitment, staffing and HR support for individuals and
            businesses.
          </p>
        </div>

        {/* Services */}
        <div className="mx-auto mt-9 grid max-w-5xl gap-4 sm:grid-cols-2 lg:mt-12">
          {services.map((service) => (
            <article
              key={service.number}
              className="rounded-xl border border-border bg-cream p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-md sm:p-6"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold text-xs font-bold text-navy">
                  {service.number}
                </div>

                <h3 className="text-base font-bold text-navy sm:text-lg">
                  {service.title}
                </h3>
              </div>

              <p className="mt-3 pl-13 text-sm leading-5 text-muted">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;