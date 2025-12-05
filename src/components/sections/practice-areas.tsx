"use client";

import { motion } from "framer-motion";
import { Briefcase, Gavel, HeartHandshake, Home, ShieldAlert, Users } from "lucide-react"; 

const practices = [
  {
    title: "Corporate Law",
    description: "Expert guidance for mergers, acquisitions, and business governance.",
    icon: Briefcase,
  },
  {
    title: "Family Law",
    description: "Compassionate support for divorce, custody, and family matters.",
    icon: Users, // Changed from HeartHandshake to Users for variety or similar
  },
  {
    title: "Criminal Defense",
    description: "Aggressive representation to protect your rights and freedom.",
    icon: ShieldAlert,
  },
  {
    title: "Real Estate",
    description: "Seamless transactions and property dispute resolution.",
    icon: Home,
  },
  {
    title: "Civil Litigation",
    description: "Strategic advocacy for complex civil disputes and mediation.",
    icon: Gavel,
  },
  {
    title: "Estate Planning",
    description: "Securing your legacy with wills, trusts, and probate services.",
    icon: HeartHandshake,
  },
];

export function PracticeAreas() {
  return (
    <section id="practice-areas" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h4 className="text-secondary font-medium tracking-widest uppercase text-sm mb-4">Our Expertise</h4>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Areas of Practice</h2>
          <p className="text-gray-600 text-lg">
            We offer a comprehensive range of legal services tailored to meet the unique needs of individuals and businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {practices.map((practice, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white p-8 rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-secondary/20 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <practice.icon className="w-24 h-24 text-secondary rotate-12 transform group-hover:scale-110 transition-transform duration-500" />
              </div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 bg-primary/5 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <practice.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-3 group-hover:text-secondary transition-colors">{practice.title}</h3>
                <p className="text-gray-600 mb-6 line-clamp-2">{practice.description}</p>
                <a href="#" className="inline-flex items-center text-sm font-medium text-primary group-hover:text-secondary transition-colors underline-offset-4 hover:underline">
                  Learn More
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
