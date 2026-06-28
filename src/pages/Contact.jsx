import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import FAQ from "../components/FAQ";
import { faqs } from "../data/faq";
import CTASection from "../components/CTASection";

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

const WHATSAPP_NUMBER = "919876543210";
const WHATSAPP_MSG = encodeURIComponent("Hello Mokshaa Yoga Centre, I would like to know more about your classes.");

export default function Contact() {
  return (
    <>
      <section className="pt-32 pb-16 bg-dark text-white text-center">
        <div className="container-pad">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-secondary text-xs uppercase tracking-widest mb-3">Reach Out</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display text-4xl md:text-6xl mb-4">
            Contact Us
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/70 max-w-xl mx-auto text-sm">
            We'd love to hear from you. Reach us by phone, email, or just pop in for a visit.
          </motion.p>
        </div>
      </section>

      <section className="section-pad bg-bg">
        <div className="container-pad grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl text-dark mb-6">Get In Touch</h2>

            <div className="space-y-5 mb-8">
              <a href="tel:+919876543210" className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Phone size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-dark/40 uppercase tracking-wider">Phone</p>
                  <p className="text-dark font-medium">+91 98765 43210</p>
                </div>
              </a>

              <a href="mailto:hello@mokshaayoga.in" className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Mail size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-dark/40 uppercase tracking-wider">Email</p>
                  <p className="text-dark font-medium">hello@mokshaayoga.in</p>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-dark/40 uppercase tracking-wider">Address</p>
                  <p className="text-dark font-medium">123, 4th Street, Anna Nagar East<br />Chennai – 600 102, Tamil Nadu</p>
                </div>
              </div>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#25D366]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#25D366]/20 transition-colors">
                  <MessageCircle size={18} className="text-[#25D366]" />
                </div>
                <div>
                  <p className="text-xs text-dark/40 uppercase tracking-wider">WhatsApp</p>
                  <p className="text-dark font-medium">Chat with us instantly</p>
                </div>
              </a>
            </div>

            {/* Social */}
            <div>
              <p className="text-xs text-dark/40 uppercase tracking-wider mb-3">Follow Us</p>
              <div className="flex gap-3">
                {[
                  { icon: IconInstagram, label: "Instagram" },
                  { icon: IconFacebook, label: "Facebook" },
                  { icon: IconYoutube, label: "YouTube" },
                ].map(({ icon: Icon, label }) => (
                  <a key={label} href="#" aria-label={label} className="w-10 h-10 rounded-full border border-secondary/40 flex items-center justify-center text-dark/50 hover:text-primary hover:border-primary transition-colors">
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            {/* Hours */}
            <div className="mt-8 p-5 bg-white rounded-xl border border-secondary/20">
              <p className="font-semibold text-dark mb-3">Studio Hours</p>
              <div className="space-y-1.5 text-sm text-dark/60">
                <div className="flex justify-between"><span>Monday – Friday</span><span>5:30 AM – 9:00 PM</span></div>
                <div className="flex justify-between"><span>Saturday</span><span>5:30 AM – 7:00 PM</span></div>
                <div className="flex justify-between"><span>Sunday</span><span>6:00 AM – 5:30 PM</span></div>
              </div>
            </div>
          </motion.div>

          {/* Map + Contact Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
            {/* Google Maps Embed Placeholder */}
            <div className="rounded-2xl overflow-hidden h-56 bg-secondary/20 border border-secondary/30 flex items-center justify-center">
              <iframe
                title="Mokshaa Yoga Centre Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.1234567890!2d80.2107!3d13.0878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDA1JzE2LjEiTiA4MMKwMTInMzguNSJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                className="w-full h-full"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Simple Contact Form */}
            <div className="bg-white rounded-2xl p-6 border border-secondary/20">
              <h3 className="font-display text-2xl text-dark mb-5">Send a Message</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you for your message! We'll get back to you within 24 hours.");
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-dark/50 uppercase tracking-wider block mb-1.5">Name</label>
                    <input type="text" required placeholder="Your name" className="w-full border border-secondary/40 rounded-lg px-3 py-2.5 text-sm text-dark focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="text-xs text-dark/50 uppercase tracking-wider block mb-1.5">Phone</label>
                    <input type="tel" placeholder="+91 XXXXX XXXXX" className="w-full border border-secondary/40 rounded-lg px-3 py-2.5 text-sm text-dark focus:outline-none focus:border-primary" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-dark/50 uppercase tracking-wider block mb-1.5">Email</label>
                  <input type="email" required placeholder="your@email.com" className="w-full border border-secondary/40 rounded-lg px-3 py-2.5 text-sm text-dark focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="text-xs text-dark/50 uppercase tracking-wider block mb-1.5">Message</label>
                  <textarea rows={4} required placeholder="How can we help you?" className="w-full border border-secondary/40 rounded-lg px-3 py-2.5 text-sm text-dark focus:outline-none focus:border-primary resize-none" />
                </div>
                <button type="submit" className="w-full py-3 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary/80 transition-colors">
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-white">
        <div className="container-pad max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <p className="text-primary text-xs uppercase tracking-[0.2em] mb-2">Quick Answers</p>
            <h2 className="font-display text-3xl text-dark">Frequently Asked Questions</h2>
          </motion.div>
          <FAQ faqs={faqs} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
