import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Award, Clock, Users, Laptop, Calendar, Heart, MessageCircle, ArrowRight, Star
} from "lucide-react";
import ProgramCard from "../components/ProgramCard";
import TrainerCard from "../components/TrainerCard";
import TestimonialCard from "../components/TestimonialCard";
import FAQ from "../components/FAQ";
import CTASection from "../components/CTASection";
import { programs } from "../data/programs";
import { trainers } from "../data/trainers";
import { testimonials } from "../data/testimonials";
import { faqs } from "../data/faq";

const WHATSAPP_NUMBER = "919876543210";
const WHATSAPP_MSG = encodeURIComponent("Hello Mokshaa Yoga Centre, I would like to know more about your classes.");

const features = [
  { icon: Award, title: "Certified Trainers", desc: "RYT-500 certified instructors with decades of authentic practice." },
  { icon: Clock, title: "20+ Years Experience", desc: "Founded on a deep lineage of classical yoga and wellness traditions." },
  { icon: Users, title: "Personal Attention", desc: "Small batches of maximum 15 students ensure every learner is seen." },
  { icon: Laptop, title: "Online & Offline", desc: "Live online sessions available for all major programs, taught live." },
  { icon: Calendar, title: "Flexible Timings", desc: "Morning, evening and weekend batches to fit every lifestyle." },
  { icon: Heart, title: "Holistic Wellness", desc: "Not just asanas — pranayama, meditation, and lifestyle guidance." },
];

const schedule = [
  { batch: "Morning", times: "6:00 AM – 8:30 AM", days: "Monday – Saturday" },
  { batch: "Evening", times: "5:30 PM – 8:00 PM", days: "Monday – Friday" },
  { batch: "Weekend", times: "7:00 AM – 11:00 AM", days: "Saturday & Sunday" },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1545389336-cf090694435e?w=1600&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/50 to-dark/80" />

        <div className="relative z-10 container-pad text-center text-white">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-secondary text-sm uppercase tracking-[0.25em] mb-4"
          >
            Mokshaa Yoga Centre · Chennai
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl lg:text-7xl leading-tight mb-5 max-w-4xl mx-auto"
          >
            Transform Your Mind,<br />
            <span className="text-secondary italic">Body & Soul</span>{" "}
            Through Yoga
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/80 text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Experience authentic yoga practices designed to improve physical health, mental clarity, and inner peace.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/registration"
              className="px-8 py-4 bg-primary text-white rounded-full font-medium hover:bg-primary/80 transition-colors text-sm"
            >
              Book a Class
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-white/40 text-white rounded-full font-medium hover:bg-white/10 transition-colors text-sm flex items-center gap-2"
            >
              <MessageCircle size={16} /> WhatsApp Us
            </a>
          </motion.div>
          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 flex items-center justify-center gap-2"
          >
            <div className="flex -space-x-2">
              {["https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&q=80",
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&q=80",
                "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=60&q=80"].map((src, i) => (
                  <img key={i} src={src} alt="" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                ))}
            </div>
            <div className="flex items-center gap-1">
              {Array(5).fill(0).map((_, i) => <Star key={i} size={12} className="fill-accent text-accent" />)}
            </div>
            <p className="text-white/70 text-xs">500+ happy students in Chennai</p>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-5 h-8 border border-white/30 rounded-full flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* WHY CHOOSE MOKSHAA */}
      <section className="section-pad bg-bg">
        <div className="container-pad">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-primary text-xs uppercase tracking-[0.2em] mb-2">Our Difference</p>
            <h2 className="font-display text-3xl md:text-4xl text-dark">Why Choose Mokshaa</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 border border-secondary/20 hover:border-primary/30 transition-colors duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-secondary/20 flex items-center justify-center mb-4">
                  <f.icon size={20} className="text-primary" />
                </div>
                <h3 className="font-semibold text-dark mb-2">{f.title}</h3>
                <p className="text-sm text-dark/60 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-primary text-xs uppercase tracking-[0.2em] mb-2">What We Offer</p>
            <h2 className="font-display text-3xl md:text-4xl text-dark mb-3">Our Programs</h2>
            <p className="text-dark/60 max-w-xl mx-auto text-sm">
              From beginner Hatha to advanced therapeutic practice — there is a program designed for you.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((p, i) => <ProgramCard key={p.id} program={p} index={i} />)}
          </div>
          <div className="text-center mt-8">
            <Link to="/programs" className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all text-sm">
              View All Programs <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* SCHEDULE PREVIEW */}
      <section className="section-pad bg-dark text-white">
        <div className="container-pad">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <p className="text-secondary text-xs uppercase tracking-[0.2em] mb-2">Join Us</p>
            <h2 className="font-display text-3xl md:text-4xl text-white">Class Schedule</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {schedule.map((s, i) => (
              <motion.div
                key={s.batch}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 rounded-2xl p-6 border border-white/10 text-center"
              >
                <p className="text-accent text-xs uppercase tracking-widest mb-3">{s.batch} Batch</p>
                <p className="font-display text-2xl text-white mb-1">{s.times}</p>
                <p className="text-white/50 text-sm">{s.days}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link
              to="/timings"
              className="inline-flex items-center gap-2 px-7 py-3 border border-white/30 text-white rounded-full text-sm hover:bg-white/10 transition-colors"
            >
              View Full Schedule <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* TRAINERS */}
      <section className="section-pad bg-bg">
        <div className="container-pad">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-primary text-xs uppercase tracking-[0.2em] mb-2">Expert Guidance</p>
            <h2 className="font-display text-3xl md:text-4xl text-dark">Meet Our Trainers</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trainers.map((t, i) => <TrainerCard key={t.id} trainer={t} index={i} />)}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-primary text-xs uppercase tracking-[0.2em] mb-2">Student Stories</p>
            <h2 className="font-display text-3xl md:text-4xl text-dark">What Our Students Say</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t) => <TestimonialCard key={t.id} testimonial={t} />)}
          </div>
          <div className="text-center mt-8">
            <Link to="/testimonials" className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:gap-3 transition-all">
              Read More Stories <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ PREVIEW */}
      <section className="section-pad bg-bg">
        <div className="container-pad max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <p className="text-primary text-xs uppercase tracking-[0.2em] mb-2">Common Questions</p>
            <h2 className="font-display text-3xl md:text-4xl text-dark">Frequently Asked</h2>
          </motion.div>
          <FAQ faqs={faqs.slice(0, 5)} />
          <div className="text-center mt-6">
            <Link to="/contact" className="text-sm text-primary hover:underline">
              Have more questions? Contact us →
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
