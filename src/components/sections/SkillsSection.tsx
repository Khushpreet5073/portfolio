"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Code2, Dna, BookOpenCheck } from "lucide-react";

export function SkillsSection() {
  const skillCategories = [
    {
      title: "Programming & Data Analysis",
      icon: <Code2 className="text-accent" size={24} />,
      skills: [
        { name: "Python", level: 90 },
        { name: "NumPy & Pandas", level: 85 },
        { name: "Machine Learning (TensorFlow/Scikit)", level: 75 },
        { name: "Data Visualization", level: 80 }
      ]
    },
    {
      title: "Biotechnology & Lab Skills",
      icon: <Dna className="text-accent" size={24} />,
      skills: [
        { name: "Microbiology Techniques", level: 85 },
        { name: "Molecular Biology", level: 80 },
        { name: "Experimental Design", level: 90 },
        { name: "Biofilm Cultivation", level: 85 }
      ]
    },
    {
      title: "Research & Analytical",
      icon: <BookOpenCheck className="text-accent" size={24} />,
      skills: [
        { name: "Scientific Literature Review", level: 95 },
        { name: "Data Interpretation", level: 90 },
        { name: "Dataset Preparation", level: 85 },
        { name: "Scientific Writing", level: 80 }
      ]
    }
  ];

  return (
    <SectionWrapper id="skills" title="Skills & Expertise" className="bg-secondary/20">
      <div className="grid lg:grid-cols-3 gap-8">
        {skillCategories.map((category, index) => (
          <div key={index} className="bg-background border border-border rounded-xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-secondary/50 rounded-lg border border-border/50">
                {category.icon}
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground">
                {category.title}
              </h3>
            </div>
            
            <div className="space-y-6">
              {category.skills.map((skill, i) => (
                <div key={i}>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-medium text-foreground/90">{skill.name}</span>
                    <span className="text-xs text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-primary"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
