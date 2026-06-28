import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "../assets/logo.png";

const IconInstagram = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
);
const IconFacebook = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const IconYoutube = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/>
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-dark text-white/80">
      <div className="container-pad pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-4 group">
              <img
                src={logo}
                alt="Mokshaa Yoga Centre"
                className="h-11 w-11 rounded-full object-cover ring-2 ring-white/20 group-hover:ring-primary/50 transition-all duration-300"
              />
              <span className="font-display text-xl font-semibold text-white">Mokshaa</span>
            </Link>
            <p className="text-sm leading-relaxed mb-5 text-white/60">
              Authentic yoga practices for physical health, mental clarity, and inner peace — in the heart of Chennai.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <IconInstagram />
              </a>
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <IconFacebook />
              </a>
              <a href="#" aria-label="YouTube" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <IconYoutube />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                ["About Us", "/about"],
                ["Programs", "/programs"],
                ["Class Timings", "/timings"],
                ["Our Trainers", "/trainers"],
                ["Gallery", "/gallery"],
                ["Contact", "/contact"],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-white/60 hover:text-accent transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs — all linked */}
          <div>
            <h4 className="font-display text-lg text-white mb-4">Our Programs</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                ["Hatha Yoga",       "hatha-yoga"],
                ["Power Yoga",       "power-yoga"],
                ["Meditation",       "meditation"],
                ["Pranayama",        "pranayama"],
                ["Pregnancy Yoga",   "pregnancy-yoga"],
                ["Kids Yoga",        "kids-yoga"],
                ["Senior Yoga",      "senior-yoga"],
                ["Therapeutic Yoga", "therapeutic-yoga"],
              ].map(([label, slug]) => (
                <li key={slug}>
                  <Link
                    to={`/programs#${slug}`}
                    className="text-white/60 hover:text-accent transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg text-white mb-4">Get In Touch</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-white/60">
                <MapPin size={16} className="mt-0.5 text-accent flex-shrink-0" />
                <span>123, Anna Nagar East, Chennai – 600 102, Tamil Nadu</span>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <Phone size={16} className="text-accent flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-accent transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <Mail size={16} className="text-accent flex-shrink-0" />
                <a href="mailto:hello@mokshaayoga.in" className="hover:text-accent transition-colors">hello@mokshaayoga.in</a>
              </li>
            </ul>
            <Link
              to="/registration"
              className="mt-5 inline-flex items-center px-5 py-2.5 bg-primary text-white text-sm rounded-full hover:bg-primary/80 transition-colors"
            >
              Book a Class
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Mokshaa Yoga Centre, Chennai. All rights reserved.</p>
          <p>Designed with 🌿 for wellness</p>
        </div>
      </div>
    </footer>
  );
}