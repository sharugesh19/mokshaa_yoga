import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { trainers } from "../data/trainers";
import CTASection from "../components/CTASection";

export default function Trainers() {
  return (
    <>
      <section className="pt-32 pb-16 bg-dark text-white text-center">
        <div className="container-pad">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-secondary text-xs uppercase tracking-widest mb-3">Expert Guidance</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display text-4xl md:text-6xl mb-4">
            Our Trainers
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/70 max-w-xl mx-auto text-sm">
            Three deeply trained, compassionate instructors who bring authenticity and expertise to every class.
          </motion.p>
        </div>
      </section>

      <section className="section-pad bg-bg">
        <div className="container-pad space-y-16">
          {trainers.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start"
            >
              <div className={i % 2 === 1 ? "md:order-3" : ""}>
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full h-80 object-cover object-top rounded-2xl"
                />
              </div>
              <div className="md:col-span-2">
                <span className="text-xs text-primary uppercase tracking-widest">{t.title}</span>
                <h2 className="font-display text-3xl md:text-4xl text-dark mt-1 mb-1">{t.name}</h2>
                <p className="text-accent font-medium text-sm mb-4">{t.experience} of Experience</p>
                <p className="text-dark/60 text-sm leading-relaxed mb-6">{t.bio}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-dark/40 mb-2">Certifications</p>
                    <ul className="space-y-1.5">
                      {t.certifications.map((c) => (
                        <li key={c} className="flex items-start gap-2 text-sm text-dark/70">
                          <BadgeCheck size={14} className="text-primary mt-0.5 flex-shrink-0" /> {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-dark/40 mb-2">Specializations</p>
                    <ul className="space-y-1.5">
                      {t.specializations.map((s) => (
                        <li key={s} className="flex items-start gap-2 text-sm text-dark/70">
                          <span className="text-accent mt-0.5">✦</span> {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
