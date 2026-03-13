"use client";

import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Mail, Send, Linkedin } from "lucide-react";

export function ContactSection() {
  return (
    <SectionWrapper id="contact" title="Get in Touch" className="bg-background">
      <div className="max-w-3xl mx-auto">
        <div className="bg-secondary/10 border border-border rounded-2xl p-8 md:p-12 shadow-sm flex flex-col md:flex-row gap-12">
          
          <div className="flex-1">
            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">
              Let's Connect
            </h3>
            <p className="text-muted-foreground mb-8">
              I'm open to research opportunities, collaborations, and discussions about the future of biotechnology and computational analysis.
            </p>
            
            <div className="space-y-4">
              <a href="mailto:khushikaursaini5073@gmail.com" className="flex items-center gap-4 text-foreground/80 hover:text-primary transition-colors">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-primary">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground font-medium mb-1">Email</div>
                  <div className="font-medium">khushikaursaini5073@gmail.com</div>
                </div>
              </a>
              
              <a href="https://www.linkedin.com/in/khushpreetkaur5073/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-foreground/80 hover:text-primary transition-colors">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-primary">
                  <Linkedin size={20} />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground font-medium mb-1">LinkedIn</div>
                  <div className="font-medium">Khushpreet Kaur</div>
                </div>
              </a>
            </div>
          </div>

          <div className="flex-1">
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">Name</label>
                <input 
                  type="text" 
                  id="name"
                  defaultValue="Khushpreet Kaur"
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  defaultValue="khushikaursaini5073@gmail.com"
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
                  placeholder="Message"
                ></textarea>
              </div>
              <button 
                type="button" 
                className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Message sent successfully (Demo).");
                }}
              >
                <Send size={18} /> Send Message
              </button>
            </form>
          </div>
          
        </div>
      </div>
    </SectionWrapper>
  );
}
