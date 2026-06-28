import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "919876543210";
const WHATSAPP_MSG = encodeURIComponent(
  "Hello Mokshaa Yoga Centre, I would like to know more about your classes."
);

export default function CTASection() {
  return (
    <section className="section-pad bg-primary relative overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/5" />
      <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-white/5" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="container-pad text-center relative z-10"
      >
        <p className="text-secondary text-sm uppercase tracking-[0.2em] mb-3">Start Your Journey</p>
        <h2 className="font-display text-3xl md:text-5xl text-white mb-4 leading-tight">
          Ready to Begin Your<br />Yoga Journey?
        </h2>
        <p className="text-white/70 max-w-xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
          Join hundreds of students in Chennai who have transformed their health and wellbeing with Mokshaa. Your first step is just one click away.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/registration"
            className="px-8 py-3.5 bg-white text-primary font-medium rounded-full text-sm hover:bg-secondary transition-colors duration-200"
          >
            Book a Class
          </Link>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 border border-white/40 text-white font-medium rounded-full text-sm hover:bg-white/10 transition-colors duration-200 flex items-center gap-2"
          >
            <MessageCircle size={16} /> WhatsApp Us
          </a>
        </div>
      </motion.div>
    </section>
  );
}
