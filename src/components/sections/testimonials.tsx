"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    quote: "Justice & Partners guided me through the most difficult time of my life with compassion and professionalism. Their strategic approach commanded respect and achieved an outcome better than I hoped for.",
    author: "Eleanor C.",
    role: "Business Owner",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "I was impressed by their deep knowledge of corporate law. They handled our merger flawlessly, anticipating issues before they arose. A truly top-tier legal team.",
    author: "Michael R.",
    role: "CEO, TechStart Inc.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "Professional, responsive, and effective. They fought tirelessly for my family's rights. I felt heard and supported every step of the way. Highly recommended.",
    author: "Sarah J.",
    role: "Private Client",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop"
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      {/* Background Decorative */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h4 className="text-secondary font-medium tracking-widest uppercase text-sm mb-4">Client Stories</h4>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Voices of Satisfaction</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-slate-50 p-8 rounded-2xl border border-gray-100 relative group hover:shadow-lg transition-shadow"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-secondary/20" />
              <div className="flex gap-1 mb-6 text-secondary">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-8 relative z-10 leading-relaxed">
                &quot;{item.quote}&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
                   <Image src={item.image} alt={item.author} fill className="object-cover" />
                </div>
                <div>
                  <h5 className="font-bold text-primary font-serif">{item.author}</h5>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
