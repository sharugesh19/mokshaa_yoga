import { motion } from "framer-motion";
import TestimonialCard from "../components/TestimonialCard";
import { testimonials } from "../data/testimonials";
import CTASection from "../components/CTASection";

export default function Testimonials() {
  return (
    <>
      <section className="pt-32 pb-16 bg-dark text-white text-center">
        <div className="container-pad">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-secondary text-xs uppercase tracking-widest mb-3">Real Stories</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display text-4xl md:text-6xl mb-4">
            Student Testimonials
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/70 max-w-xl mx-auto text-sm">
            Every transformation here is real. These are the words of our students, in their own voices.
          </motion.p>
        </div>
      </section>

      <section className="section-pad bg-bg">
        <div className="container-pad">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <TestimonialCard testimonial={t} />
              </motion.div>
            ))}
          </div>

          {/* Google Reviews CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center p-8 bg-white rounded-2xl border border-secondary/20"
          >
            <p className="font-display text-2xl text-dark mb-2">Find us on Google</p>
            <p className="text-dark/60 text-sm mb-4">We have 4.9 ★ from over 120 reviews on Google Maps.</p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-7 py-3 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary/80 transition-colors"
            >
              Read on Google
            </a>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
