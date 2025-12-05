import Link from "next/link";
import { Scale, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6 text-white">
              <div className="bg-white/10 p-2 rounded-sm">
                 <Scale className="h-6 w-6" />
              </div>
              <span className="font-serif text-xl font-bold">Justice & Partners</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Providing top-tier legal representation with a focus on integrity, diligence, and results. We are here to serve you.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-secondary transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-secondary transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-secondary transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="hover:text-secondary transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="#" className="hover:text-secondary transition-colors">Home</Link></li>
              <li><Link href="#about" className="hover:text-secondary transition-colors">About Us</Link></li>
              <li><Link href="#practice-areas" className="hover:text-secondary transition-colors">Practice Areas</Link></li>
              <li><Link href="#testimonials" className="hover:text-secondary transition-colors">Testimonials</Link></li>
              <li><Link href="#contact" className="hover:text-secondary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Practice Areas Footer */}
          <div>
            <h4 className="text-white font-bold mb-6">Practice Areas</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="#" className="hover:text-secondary transition-colors">Corporate Law</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Family Law</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Criminal Defense</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Real Estate</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Civil Litigation</Link></li>
            </ul>
          </div>

          {/* Newsletter / Disclaimer */}
          <div>
             <h4 className="text-white font-bold mb-6">Newsletter</h4>
             <p className="text-sm mb-4">Subscribe to our newsletter for legal updates and news.</p>
             <form className="flex gap-2">
               <input type="email" placeholder="Your Email" className="bg-white/5 border border-white/10 rounded px-3 py-2 text-sm w-full focus:outline-none focus:border-secondary transition-colors" />
               <button className="bg-secondary text-primary px-3 py-2 rounded font-medium hover:bg-secondary/90 transition-colors">Go</button>
             </form>
          </div>

        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Justice & Partners Law Firm. All rights reserved.</p>
          <p className="mt-2 text-gray-600">
            Attorney Advertising. Prior results do not guarantee a similar outcome.
          </p>
        </div>
      </div>
    </footer>
  );
}
