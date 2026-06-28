import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";

export default function TrainerCard({ trainer, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      <div className="relative h-72 overflow-hidden">
        <img
          src={trainer.image}
          alt={trainer.name}
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-dark/70 to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <p className="font-display text-2xl font-semibold">{trainer.name}</p>
          <p className="text-sm text-white/80">{trainer.title}</p>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs bg-secondary/30 text-primary px-3 py-1 rounded-full font-medium">
            {trainer.experience} Experience
          </span>
        </div>
        <p className="text-sm text-dark/60 leading-relaxed mb-4 line-clamp-3">{trainer.bio}</p>
        <div>
          <p className="text-xs font-semibold text-dark/40 uppercase tracking-wider mb-2">Specializes In</p>
          <div className="flex flex-wrap gap-2">
            {trainer.specializations.map((s) => (
              <span key={s} className="flex items-center gap-1 text-xs text-primary">
                <BadgeCheck size={12} /> {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
