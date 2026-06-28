import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ScheduleTable from "../components/ScheduleTable";
import CTASection from "../components/CTASection";

export default function ClassTimings() {
  return (
    <>
      <section className="pt-32 pb-16 bg-dark text-white text-center">
        <div className="container-pad">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-secondary text-xs uppercase tracking-widest mb-3">Plan Your Practice</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display text-4xl md:text-6xl mb-4">
            Class Timings
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/70 max-w-xl mx-auto text-sm">
            Morning, evening, and weekend batches available — online and in-person — to fit your schedule.
          </motion.p>
        </div>
      </section>

      <section className="section-pad bg-bg">
        <div className="container-pad">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <ScheduleTable />
          </motion.div>

          {/* Note */}
          <div className="mt-8 p-5 bg-secondary/20 rounded-xl text-sm text-dark/70 max-w-2xl">
            <p><strong className="text-dark">Note:</strong> Timings are subject to minor adjustments during holidays and special events. WhatsApp us or check our social media for the latest updates. Therapeutic Yoga sessions are by appointment only.</p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link to="/registration" className="px-8 py-3.5 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary/80 transition-colors text-center">
              Book a Class
            </Link>
            <a
              href="https://wa.me/919876543210?text=Hello%20Mokshaa%2C%20I%20would%20like%20to%20check%20availability%20for%20a%20class."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 border border-primary text-primary rounded-full text-sm font-medium hover:bg-primary/10 transition-colors text-center"
            >
              Ask About Availability
            </a>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
