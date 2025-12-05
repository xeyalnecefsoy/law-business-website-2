"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; // We need to create this or use standard inputs
import { Textarea } from "@/components/ui/textarea"; // Need to create
import { Mail, MapPin, Phone } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 overflow-hidden bg-white rounded-2xl shadow-xl">
          
          {/* Contact Info Side */}
          <div className="bg-primary text-white p-12 flex flex-col justify-between">
            <div>
              <h4 className="text-secondary font-bold tracking-widest uppercase text-sm mb-2">Get in Touch</h4>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8">Let&apos;s Discuss Your Case</h2>
              <p className="text-gray-300 mb-12">
                Contact us today for a free consultation. We are ready to listen and fight for you.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-secondary mt-1" />
                  <div>
                    <h5 className="font-bold text-lg mb-1">Visit Us</h5>
                    <p className="text-gray-300 leading-relaxed">123 Legal Avenue, Suite 400<br />New York, NY 10018</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-secondary mt-1" />
                  <div>
                    <h5 className="font-bold text-lg mb-1">Call Us</h5>
                    <p className="text-gray-300">
                      (212) 555-0123<br />
                      <span className="text-sm text-gray-400">Mon-Fri from 8am to 6pm</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-secondary mt-1" />
                  <div>
                    <h5 className="font-bold text-lg mb-1">Email Us</h5>
                    <p className="text-gray-300">contact@justicepartners.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10">
              <p className="text-sm text-gray-400">© 2024 Justice & Partners. All rights reserved.</p>
            </div>
          </div>

          {/* Form Side */}
          <div className="p-12 bg-white">
            <h2 className="text-2xl font-serif font-bold text-primary mb-6">Send Us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <Input type="text" id="name" placeholder="John Doe" className="py-6" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <Input type="email" id="email" placeholder="john@example.com" className="py-6" />
                </div>
              </div>
              
              <div>
                <label htmlFor="case-type" className="block text-sm font-medium text-gray-700 mb-2">Case Type</label>
                <select id="case-type" className="flex h-12 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                  <option value="">Select a Case Type</option>
                  <option value="corporate">Corporate Law</option>
                  <option value="family">Family Law</option>
                  <option value="criminal">Criminal Defense</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <Textarea id="message" rows={4} placeholder="Briefly describe your situation..." className="resize-none" />
              </div>

              <Button size="lg" className="w-full bg-secondary hover:bg-secondary/90 text-primary font-bold">
                Request Free Consultation
              </Button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
