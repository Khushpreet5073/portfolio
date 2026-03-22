
"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { GraduationCap, BookOpen } from "lucide-react";

export function EducationSection() {
  const education = [
    {
      degree: "BSc Biotechnology",
      institution: "Apeejay College of Fine Arts",
      duration: "2023 - Present",
      description: "Focused on molecular biology, bioinformatics, and genetic engineering. Participating in advanced research electives tailored to AI-driven biology.",
    },
    {
      degree: "Senior Secondary (Medical Stream)",
      institution: "MGN Public School, Urban Estate",
      duration: "Completed 2023",
      description: "Comprehensive study in Biology, Chemistry, and Physics. Graduated with honors.",
    }
  ];

  return (
    <SectionWrapper id="education" title="Research Journey">
      <div className="relative border-l-2 border-accent/20 ml-4 md:ml-6 pl-8 md:pl-10 space-y-12">
        {education.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            className="relative"
          >
            {/* Timeline Node */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.2 + 0.2 }}
              className="absolute -left-[45px] top-1 md:-left-[53px] md:top-2 p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full shadow-[0_0_15px_rgba(14,165,233,0.5)] flex items-center justify-center text-white"
            >
              <GraduationCap size={20} />
            </motion.div>

            <div className="glass-card glass-card-hover p-6 md:p-8 rounded-xl shadow-sm border border-border/50 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <BookOpen size={100} />
              </div>
              <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent text-xs font-semibold tracking-wider mb-4 border border-accent/20">
                {item.duration}
              </span>
              <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-400 transition-all duration-300">
                {item.degree}
              </h3>
              <div className="text-lg text-foreground/80 font-medium mb-4">
                {item.institution}
              </div>
              <p className="text-muted-foreground leading-relaxed relative z-10">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}