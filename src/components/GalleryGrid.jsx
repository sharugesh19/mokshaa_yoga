import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const galleryData = {
  Classes: [
    { src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80", alt: "Hatha Yoga Class" },
    { src: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&q=80", alt: "Power Yoga Session" },
    { src: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=600&q=80", alt: "Morning Class" },
    { src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80", alt: "Senior Class" },
  ],
  Workshops: [
    { src: "https://images.unsplash.com/photo-1588286840104-8957b019727f?w=600&q=80", alt: "Pranayama Workshop" },
    { src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80", alt: "Weekend Workshop" },
    { src: "https://images.unsplash.com/photo-1601925228952-6d15fb9db99a?w=600&q=80", alt: "Therapeutic Workshop" },
  ],
  Meditation: [
    { src: "https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&q=80", alt: "Meditation Session" },
    { src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80", alt: "Group Meditation" },
  ],
  Events: [
    { src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80", alt: "Yoga Day Event" },
    { src: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=80", alt: "Community Event" },
    { src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80", alt: "Retreat" },
  ],
};

export default function GalleryGrid({ activeCategory = "Classes" }) {
  const [lightbox, setLightbox] = useState(null); // { images, index }
  const images = galleryData[activeCategory] || [];

  const open = (index) => setLightbox({ images, index });
  const close = () => setLightbox(null);
  const prev = () => setLightbox((l) => ({ ...l, index: (l.index - 1 + l.images.length) % l.images.length }));
  const next = () => setLightbox((l) => ({ ...l, index: (l.index + 1) % l.images.length }));

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {images.map((img, i) => (
          <motion.div
            key={img.src}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="aspect-square overflow-hidden rounded-xl cursor-pointer group"
            onClick={() => open(i)}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
            />
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 text-white p-2 hover:text-accent z-10">
              <ChevronLeft size={32} />
            </button>
            <motion.img
              key={lightbox.index}
              src={lightbox.images[lightbox.index].src}
              alt={lightbox.images[lightbox.index].alt}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 text-white p-2 hover:text-accent z-10">
              <ChevronRight size={32} />
            </button>
            <button onClick={close} className="absolute top-4 right-4 text-white hover:text-accent">
              <X size={28} />
            </button>
            <p className="absolute bottom-4 text-white/60 text-sm">
              {lightbox.index + 1} / {lightbox.images.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
