"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { FolderGit2, ArrowUpRight } from "lucide-react";

export function ProjectsSection() {
  const projects = [
    {
      title: "Microplastic Detection AI System",
      category: "Computer Vision & Ecology",
      description: "An AI-powered pipeline to detect and classify microplastics from complex environmental samples using deep learning models.",
      techStack: ["Python", "TensorFlow", "OpenCV"],
      link: "#"
    },
    {
      title: "Biological Network Analyzer",
      category: "Graph Theory",
      description: "A Python toolset implementing graph domination algorithms to find key deterministic nodes in undirected biological networks.",
      techStack: ["NetworkX", "Pandas", "Matplotlib"],
      link: "#"
    },
    {
      title: "Antimicrobial Compound Testing Viewer",
      category: "Data Visualization",
      description: "A dashboard for visualizing inhibition zones, MIC values, and comparing the efficacy of various essential oils and compounds.",
      techStack: ["React", "D3.js", "Tailwind CSS"],
      link: "#"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
  };

  return (
    <SectionWrapper id="projects" title="Projects">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
      >
        {projects.map((project, i) => (
          <motion.div 
            variants={cardVariants}
            key={i} 
            className="glass-card glass-card-hover group flex flex-col justify-between rounded-xl p-6 md:p-8"
          >
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-accent/10 rounded-xl text-accent group-hover:bg-accent/20 transition-colors">
                  <FolderGit2 size={28} />
                </div>
                <a href={project.link} className="text-muted-foreground hover:text-accent transition-colors" aria-label={`View ${project.title}`}>
                  <ArrowUpRight size={22} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </div>
              <div className="text-xs font-semibold tracking-wider uppercase text-accent mb-3">
                {project.category}
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-400 transition-all duration-300">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                {project.description}
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-auto pt-5 border-t border-border/30">
              {project.techStack.map((tech, j) => (
                <span key={j} className="text-xs font-medium text-foreground/80 bg-secondary/40 px-3 py-1.5 rounded-md border border-white/5">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
