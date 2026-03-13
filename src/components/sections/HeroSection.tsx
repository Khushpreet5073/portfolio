"use client";

import { motion } from "framer-motion";
import { NetworkBackground } from "@/components/3d/NetworkBackground";
import { ArrowRight, Download, FileText, Mail } from "lucide-react";

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section id="hero" className="relative min-h-[100vh] flex items-center pt-20 overflow-hidden">
      <NetworkBackground />
      
      <div className="max-w-7xl mx-auto px-6 w-full z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.div variants={itemVariants} className="inline-block mb-4">
            <span className="bg-accent/10 flex items-center text-accent px-4 py-1.5 rounded-full text-sm font-medium border border-accent/20">
              <span className="w-2 h-2 rounded-full bg-accent mr-2 animate-pulse"></span>
              Available for Research Opportunities
            </span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-heading font-extrabold text-foreground leading-[1.1] tracking-tight mb-6">
            Khushpreet <span className="text-primary">Kaur</span>
          </motion.h1>
          
          <motion.h2 variants={itemVariants} className="text-2xl md:text-3xl text-muted-foreground font-medium mb-8">
            Biotechnology Research Student
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-foreground/80 max-w-2xl mb-12 leading-relaxed">
            Exploring the intersection of biotechnology, computational analysis, and artificial intelligence to solve biological problems.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <a href="#research" className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium hover:bg-primary/90 transition-colors shadow-sm">
              <FileText size={18} />
              View Research
            </a>
            <a href="#projects" className="flex items-center gap-2 bg-secondary text-secondary-foreground border border-border px-6 py-3 rounded-md font-medium hover:bg-secondary/70 transition-colors shadow-sm">
              <ArrowRight size={18} />
              View Projects
            </a>
            <a href="/resume.pdf" target="_blank" className="flex items-center gap-2 bg-transparent text-foreground border border-border px-6 py-3 rounded-md font-medium hover:bg-muted transition-colors shadow-sm">
              <Download size={18} />
              Resume
            </a>
            <a href="#contact" className="flex items-center gap-2 bg-transparent text-foreground border border-border px-6 py-3 rounded-md font-medium hover:bg-muted transition-colors shadow-sm">
              <Mail size={18} />
              Contact Me
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-medium text-muted-foreground tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-muted-foreground to-transparent"></div>
      </motion.div>
    </section>
  );
}
