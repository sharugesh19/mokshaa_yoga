import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo.png";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Programs", to: "/programs" },
  { label: "Timings", to: "/timings" },
  { label: "Trainers", to: "/trainers" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    setScrolled(window.scrollY > 60);
    return () => window.removeEventListener("scroll", onScroll);
  }, [location]);

  useEffect(() => setOpen(false), [location]);

  const isLight = scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled ? "bg-bg/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container-pad flex items-center justify-between h-16 md:h-20">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <img
            src={logo}
            alt="Mokshaa Yoga Centre"
            className="h-10 w-10 rounded-full object-cover ring-2 ring-white/20 group-hover:ring-primary/40 transition-all duration-300"
          />
          <span
            className={`font-display text-xl font-semibold tracking-wide transition-colors duration-300 ${
              isLight ? "text-dark" : "text-white"
            }`}
          >
            Mokshaa
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-body font-medium transition-colors duration-200 relative group ${
                location.pathname === link.to
                  ? "text-primary"
                  : isLight
                  ? "text-dark/70 hover:text-primary"
                  : "text-white/85 hover:text-white"
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-px transition-all duration-300 ${
                  location.pathname === link.to
                    ? "w-full bg-primary"
                    : isLight
                    ? "w-0 group-hover:w-full bg-primary"
                    : "w-0 group-hover:w-full bg-white"
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <Link
          to="/registration"
          className={`hidden md:inline-flex items-center px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${
            isLight
              ? "bg-primary text-white hover:bg-primary/90"
              : "bg-white text-primary hover:bg-white/90"
          }`}
        >
          Book a Class
        </Link>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden p-2 transition-colors duration-300 ${
            isLight ? "text-dark" : "text-white"
          }`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-bg border-t border-secondary/20 overflow-hidden"
          >
            <div className="container-pad py-6 flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-base font-medium ${
                    location.pathname === link.to ? "text-primary" : "text-dark/70"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/registration"
                className="mt-2 inline-flex justify-center items-center px-5 py-3 bg-primary text-white text-sm font-medium rounded-full"
              >
                Book a Class
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}