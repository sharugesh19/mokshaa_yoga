import { Star } from "lucide-react";

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-secondary/20 flex flex-col gap-4 h-full">
      <div className="flex items-center gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={14} className="fill-accent text-accent" />
        ))}
      </div>
      <p className="text-sm text-dark/70 leading-relaxed flex-1 italic">"{testimonial.review}"</p>
      <div className="flex items-center gap-3 pt-2 border-t border-secondary/20">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-semibold text-dark">{testimonial.name}</p>
          <p className="text-xs text-primary">{testimonial.program} · {testimonial.since}</p>
        </div>
      </div>
    </div>
  );
}
