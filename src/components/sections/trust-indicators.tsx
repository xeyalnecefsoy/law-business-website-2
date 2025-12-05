import { Award, Shield, Star, ThumbsUp, Users } from "lucide-react";

const trustItems = [
  { icon: Shield, text: "Bar Association" },
  { icon: Star, text: "Top Rated 2024" },
  { icon: Award, text: "Super Lawyers" },
  { icon: Users, text: "1000+ Clients" },
  { icon: ThumbsUp, text: "98% Success Rate" },
];

export function TrustIndicators() {
  return (
    <section className="bg-primary text-primary-foreground py-12 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <p className="text-center text-sm uppercase tracking-widest text-gray-400 mb-8 font-medium">Trusted by Leading Organizations & Clients</p>
        <div className="flex flex-wrap justify-center gap-12 md:gap-20 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          {trustItems.map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-2 group cursor-default">
              <item.icon className="h-10 w-10 text-secondary group-hover:scale-110 transition-transform duration-300" />
              <span className="font-serif font-medium text-lg text-gray-300 group-hover:text-white transition-colors">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
