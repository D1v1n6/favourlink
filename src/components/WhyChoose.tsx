function WhyChoose() {
  const reasons = [
    {
      title: "Professional & Reliable Service",
      icon: "🤝",
    },
    {
      title: "Access to Qualified Candidates",
      icon: "★",
    },
    {
      title: "Tailored Solutions for Businesses",
      icon: "👥",
    },
    {
      title: "Dedicated Support Always",
      icon: "◉",
    },
  ];

  return (
    <section className="bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold" />

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Why Choose Favourlink
            </p>

            <span className="h-px w-8 bg-gold" />
          </div>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            A Partner You Can Rely On
          </h2>
        </div>

        <div className="mx-auto mt-7 grid max-w-5xl grid-cols-2 divide-x divide-y divide-border lg:grid-cols-4 lg:divide-y-0">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="flex items-center gap-3 px-4 py-4 lg:justify-center"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold/15 text-lg text-navy">
                {reason.icon}
              </span>

              <p className="max-w-[150px] text-xs font-semibold leading-4 text-navy sm:text-sm">
                {reason.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;