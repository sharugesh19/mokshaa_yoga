import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border-b border-secondary/30">
      <button
        className="w-full flex items-center justify-between py-5 text-left gap-4"
        onClick={onToggle}
      >
        <span className="font-body font-medium text-dark text-sm md:text-base">{faq.q}</span>
        <span className="flex-shrink-0 w-7 h-7 rounded-full border border-primary/30 flex items-center justify-center text-primary">
          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-dark/60 leading-relaxed">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <div className="divide-y-0">
      {faqs.map((faq, i) => (
        <FAQItem
          key={i}
          faq={faq}
          isOpen={openIndex === i}
          onToggle={() => setOpenIndex(openIndex === i ? null : i)}
        />
      ))}
    </div>
  );
}
