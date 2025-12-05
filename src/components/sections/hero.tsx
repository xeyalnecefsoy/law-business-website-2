"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Scale } from "lucide-react";

export function Hero() {
  return (
    <section className="relative w-full h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Background Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat"
        style={{ filter: "grayscale(30%)" }}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 md:px-6 text-center max-w-4xl pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex justify-center mb-6"
        >
          <div className="bg-secondary/10 border border-secondary/30 text-secondary px-4 py-1.5 rounded-full text-sm font-medium uppercase tracking-widest backdrop-blur-sm flex items-center gap-2">
            <Scale className="w-4 h-4" />
            <span>Excellence in Law since 1998</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold font-serif text-white mb-6 leading-tight drop-shadow-lg"
        >
          Justice You Deserve, <br />
          <span className="text-secondary">Experience You Trust.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          We provide unwavering legal support and strategic counsel to help you navigate complex challenges. Your success is our priority.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button size="lg" className="h-14 px-8 text-base w-full sm:w-auto bg-secondary hover:bg-secondary/90 text-primary font-semibold">
            Practice Areas
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 text-base w-full sm:w-auto border-white text-white hover:bg-white/10 hover:text-white">
            Contact Us <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
