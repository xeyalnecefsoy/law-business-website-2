"use client";

import { CheckCircle2, Clock, Scale, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Legal emergencies don't wait for business hours. We are here when you need us most."
  },
  {
    icon: ShieldCheck,
    title: "Proven Track Record",
    description: "Thousands of successful cases and millions recovered for our clients."
  },
  {
    icon: Scale,
    title: "Free Case Evaluation",
    description: "Honest, transparent assessments of your legal options with no hidden fees."
  },
  {
    icon: CheckCircle2,
    title: "Client-Centric Approach",
    description: "We treat every client with dignity, keeping you informed at every stage."
  }
];

export function WhyUs() {
  return (
    <section className="py-24 bg-primary text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            <h4 className="text-secondary font-medium tracking-widest uppercase text-sm mb-4">Why Choose Justice & Partners</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Unrelenting Advocacy. Unparalleled Results.</h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Choosing the right legal representation can make all the difference. We combine big-firm resources with small-firm personal attention to deliver the best possible outcome for your case.
            </p>
            <div className="h-1 w-20 bg-secondary rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/5 p-6 rounded-lg backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors"
              >
                <feature.icon className="w-10 h-10 text-secondary mb-4" />
                <h3 className="text-xl font-bold mb-2 font-serif">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
