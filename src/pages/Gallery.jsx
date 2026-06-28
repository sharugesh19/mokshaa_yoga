import { useState } from "react";
import { motion } from "framer-motion";
import GalleryGrid from "../components/GalleryGrid";
import CTASection from "../components/CTASection";

const categories = ["Classes", "Workshops", "Meditation", "Events"];

export default function Gallery() {
  const [active, setActive] = useState("Classes");

  return (
    <>
      <section className="pt-32 pb-16 bg-dark text-white text-center">
        <div className="container-pad">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-secondary text-xs uppercase tracking-widest mb-3">A Glimpse Inside</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display text-4xl md:text-6xl mb-4">
            Gallery
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/70 max-w-xl mx-auto text-sm">
            From our daily classes to seasonal events — a window into life at Mokshaa.
          </motion.p>
        </div>
      </section>

      <section className="section-pad bg-bg">
        <div className="container-pad">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-3 mb-10 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  active === cat
                    ? "bg-primary text-white"
                    : "bg-white border border-secondary/30 text-dark/70 hover:border-primary/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <GalleryGrid activeCategory={active} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
