import { motion } from "framer-motion";
import { Leaf, Eye, Heart, Users } from "lucide-react";
import CTASection from "../components/CTASection";

const values = [
  { icon: Leaf, title: "Authenticity", desc: "We teach from classical lineages — Hatha, Ashtanga, and Krishnamacharya traditions — honouring the original teachings of yoga." },
  { icon: Eye, title: "Mindfulness", desc: "Every class weaves awareness into movement. We teach you to practise yoga not just on the mat but in every moment of life." },
  { icon: Heart, title: "Compassion", desc: "All bodies are welcome. Our instructors meet every student where they are, with patience, warmth and zero judgment." },
  { icon: Users, title: "Community", desc: "Mokshaa is not just a studio. It is a community of practitioners who support, inspire, and uplift one another." },
];

const benefits = [
  "Reduced chronic pain and improved joint mobility",
  "Lower cortisol levels and measurably reduced stress",
  "Better sleep quality and more consistent energy",
  "Increased lung capacity through pranayama",
  "Improved mental focus and cognitive clarity",
  "Emotional regulation and reduced anxiety",
  "Stronger immune system and hormonal balance",
  "A sustainable, lifelong wellness practice",
];

const timeline = [
  { year: "2003", event: "Kavitha Subramaniam begins teaching Hatha Yoga in her home in Chennai after completing advanced training at the Sivananda Vedanta Academy." },
  { year: "2008", event: "Mokshaa Yoga Centre opens its doors at Anna Nagar, Chennai, with one studio and two programs." },
  { year: "2012", event: "Arjun Krishnamurthy joins as a senior instructor, expanding our therapeutic and power yoga offerings significantly." },
  { year: "2016", event: "We introduce Children's Yoga and Pregnancy Yoga programs, serving the broader family community of Chennai." },
  { year: "2019", event: "Deepa Ramachandran joins the team, bringing specialised expertise in pre-natal and kids yoga." },
  { year: "2021", event: "Online classes launched in response to the pandemic — and kept permanently due to overwhelming demand from students across Tamil Nadu and beyond." },
  { year: "2024", event: "Mokshaa celebrates over 500 active students, with alumni across 12 countries. Our mission remains unchanged: authentic yoga for every person." },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pb-24 bg-dark text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1400&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/60 to-dark" />
        <div className="container-pad relative z-10 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-secondary text-xs uppercase tracking-[0.2em] mb-3"
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-6xl mb-5"
          >
            About Mokshaa
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-2xl mx-auto text-sm md:text-base leading-relaxed"
          >
            Two decades of practice, three certified instructors, and hundreds of transformed lives — all rooted in the timeless science of yoga.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-pad bg-bg">
        <div className="container-pad grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1545389336-cf090694435e?w=700&q=80"
              alt="Meditation at Mokshaa"
              className="rounded-2xl w-full h-80 object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <p className="text-primary text-xs uppercase tracking-widest mb-2">Our Mission</p>
              <h2 className="font-display text-3xl text-dark mb-3">Why We Exist</h2>
              <p className="text-dark/60 text-sm leading-relaxed">
                Mokshaa exists to make authentic, classical yoga accessible to every person in Chennai — regardless of age, body type, or fitness level. We believe yoga is not a fitness trend but a profound science for living well, and we are committed to preserving and sharing its full depth.
              </p>
            </div>
            <div>
              <p className="text-primary text-xs uppercase tracking-widest mb-2">Our Vision</p>
              <h2 className="font-display text-3xl text-dark mb-3">Where We're Headed</h2>
              <p className="text-dark/60 text-sm leading-relaxed">
                A Chennai where every family has access to the transformative tools of yoga — and a global community of Mokshaa alumni carrying these practices into their homes, workplaces, and communities worldwide.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-primary text-xs uppercase tracking-[0.2em] mb-2">What We Stand For</p>
            <h2 className="font-display text-3xl md:text-4xl text-dark">Our Values</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-4 p-6 bg-bg rounded-2xl border border-secondary/20"
              >
                <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <v.icon size={18} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-dark mb-1">{v.title}</h3>
                  <p className="text-sm text-dark/60 leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-pad bg-bg">
        <div className="container-pad max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-primary text-xs uppercase tracking-[0.2em] mb-2">Our Journey</p>
            <h2 className="font-display text-3xl md:text-4xl text-dark">Two Decades of Yoga</h2>
          </motion.div>
          <div className="relative pl-6 border-l-2 border-secondary/40 space-y-8">
            {timeline.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute -left-[29px] top-1 w-4 h-4 rounded-full bg-primary border-2 border-white" />
                <p className="text-accent font-semibold text-sm mb-1">{t.year}</p>
                <p className="text-dark/70 text-sm leading-relaxed">{t.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits of Yoga */}
      <section className="section-pad bg-primary text-white">
        <div className="container-pad">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <p className="text-secondary text-xs uppercase tracking-[0.2em] mb-2">Science-Backed</p>
            <h2 className="font-display text-3xl md:text-4xl text-white">Benefits of Regular Yoga</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {benefits.map((b, i) => (
              <motion.div
                key={b}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                viewport={{ once: true }}
                className="bg-white/10 rounded-xl p-4 text-sm text-white/80 flex items-start gap-2"
              >
                <span className="text-accent mt-0.5">✦</span>
                {b}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
