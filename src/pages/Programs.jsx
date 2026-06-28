import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CheckCircle, Clock, User } from "lucide-react";
import { programs } from "../data/programs";
import CTASection from "../components/CTASection";

export default function Programs() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-dark text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=1400&q=80')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/50 to-dark" />
        <div className="relative z-10 container-pad">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-secondary text-xs uppercase tracking-widest mb-3">What We Offer</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display text-4xl md:text-6xl mb-4">
            Our Programs
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/70 max-w-xl mx-auto text-sm leading-relaxed">
            Nine carefully crafted programs to serve every life stage, goal, and level of experience.
          </motion.p>
        </div>
      </section>

      {/* Programs Detail */}
      <section className="section-pad bg-bg">
        <div className="container-pad space-y-16">
          {programs.map((p, i) => (
            <motion.div
              key={p.id}
              id={p.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className={`grid grid-cols-1 md:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-72 object-cover rounded-2xl"
                />
              </div>
              <div>
                <span className="text-xs text-primary uppercase tracking-widest">{`Program ${p.id < 10 ? "0" + p.id : p.id}`}</span>
                <h2 className="font-display text-3xl md:text-4xl text-dark mt-1 mb-3">{p.title}</h2>
                <p className="text-dark/60 text-sm leading-relaxed mb-5">{p.description}</p>

                <div className="flex flex-wrap gap-4 mb-5 text-sm">
                  <span className="flex items-center gap-1.5 text-dark/60">
                    <Clock size={14} className="text-primary" /> {p.duration}
                  </span>
                  <span className="flex items-center gap-1.5 text-dark/60">
                    <User size={14} className="text-primary" /> {p.trainer}
                  </span>
                </div>

                <div className="mb-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-dark/40 mb-2">Benefits</p>
                  <ul className="space-y-1.5">
                    {p.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-dark/70">
                        <CheckCircle size={14} className="text-primary mt-0.5 flex-shrink-0" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6 p-4 bg-secondary/20 rounded-xl text-sm text-dark/70">
                  <span className="font-semibold text-dark">Who can join: </span>{p.whoCanJoin}
                </div>

                <Link
                  to="/registration"
                  className="inline-flex items-center px-7 py-3 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary/80 transition-colors"
                >
                  Book a Class
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
