import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="absolute left-0 right-0 top-0 z-50 overflow-hidden">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 sm:px-6">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-white"
          onClick={() => setIsMenuOpen(false)}
        >
          Favour<span className="text-gold">link</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            to="/"
            className="text-sm font-medium text-gold transition-colors"
          >
            Home
          </Link>

          <a
            href="#services"
            className="text-sm font-medium text-white/85 transition-colors hover:text-gold"
          >
            Services
          </a>

          <a
            href="#about"
            className="text-sm font-medium text-white/85 transition-colors hover:text-gold"
          >
            About
          </a>

          <a
            href="#contact"
            className="text-sm font-medium text-white/85 transition-colors hover:text-gold"
          >
            Contact
          </a>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="rounded-lg bg-gold px-5 py-3 text-sm font-semibold text-navy transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-lg p-2 text-white transition-colors hover:bg-white/10 md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden bg-navy/95 backdrop-blur-sm transition-all duration-300 md:hidden ${
          isMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-2">
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className="py-3 text-sm font-medium text-gold"
          >
            Home
          </Link>

          <a
            href="#services"
            onClick={() => setIsMenuOpen(false)}
            className="py-3 text-sm font-medium text-white/85"
          >
            Services
          </a>

          <a
            href="#about"
            onClick={() => setIsMenuOpen(false)}
            className="py-3 text-sm font-medium text-white/85"
          >
            About
          </a>

          <a
            href="#contact"
            onClick={() => setIsMenuOpen(false)}
            className="py-3 text-sm font-medium text-white/85"
          >
            Contact
          </a>

          <a
            href="#contact"
            onClick={() => setIsMenuOpen(false)}
            className="mb-2 mt-2 rounded-lg bg-gold px-5 py-3 text-center text-sm font-semibold text-navy transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            Get in Touch
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;