import { Mail, MapPin, Phone } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 sm:py-12">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr_1.2fr_auto] md:items-start">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white">
                <span className="text-xl font-bold text-navy">F</span>
              </div>

              <div>
                <h2 className="text-lg font-bold tracking-tight">
                  FAVOURLINK
                </h2>
                <p className="text-[10px] font-medium tracking-[0.25em] text-white/70">
                  CONSULTANCY
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm italic text-white/70">
              ...Connecting capability with opportunity.
            </p>
          </div>

          {/* Address */}
          <div>
            <div className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />

              <p className="text-sm leading-6 text-white/80">
                9A Nvuike Rd Road,
                <br />
                Okporo, Rumuodara, PH
              </p>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <a
              href="tel:07039844498"
              className="flex items-center gap-3 text-sm text-white/80 transition hover:text-gold"
            >
              <Phone className="h-5 w-5 shrink-0 text-gold" />
              <span>07039844498 | 08187050439</span>
            </a>

            <a
              href="mailto:favourlinkconsultancy@gmail.com"
              className="flex items-center gap-3 text-sm text-white/80 transition hover:text-gold"
            >
              <Mail className="h-5 w-5 shrink-0 text-gold" />
              <span className="break-all">
                favourlinkconsultancy@gmail.com
              </span>
            </a>
          </div>

          {/* Socials */}
          <div>
            <p className="text-sm font-semibold text-white">Follow Us</p>

            <div className="mt-3 flex gap-2">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-bold transition hover:bg-gold hover:text-navy"
              >
                f
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-bold transition hover:bg-gold hover:text-navy"
              >
                in
              </a>

              <a
                href="#"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-bold transition hover:bg-gold hover:text-navy"
              >
                ☎
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2025 Favourlink Consultancy. All rights reserved.</p>

          <div className="flex gap-3">
            <a href="#" className="transition hover:text-gold">
              Privacy Policy
            </a>

            <span>|</span>

            <a href="#" className="transition hover:text-gold">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;