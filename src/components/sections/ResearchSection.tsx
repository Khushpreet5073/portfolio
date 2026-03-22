"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ChevronDown, Beaker, Network, Bug, Activity } from "lucide-react";

const researchData = [
  {
    id: 1,
    title: "Graph Domination Analysis of Early Menarche Determinants",
    category: "Computational Biology",
    icon: <Network className="text-accent" size={24} />,
    summary: "Computational biology project using graph theory to analyze biological network relationships.",
    details: {
      problem: "Identifying complex network relationships predicting early menarche onset in adolescent populations.",
      methodology: "Applied graph domination theory to model complex multi-factorial biological datasets, identifying key nodes (determinants).",
      tools: "Python, NetworkX, Pandas, Scikit-learn",
      outcome: "Identified a minimal set of dominating determinants allowing for predictive modeling of early menarche.",
      future: "Integrating larger multi-omic datasets to refine the predictive capability of the network."
    }
  },
  {
    id: 2,
    title: "Microplastic Detection using Machine Learning",
    category: "Environmental Biotechnology",
    icon: <Bug className="text-accent" size={24} />,
    summary: "Research involving dataset preparation and machine learning models for identifying microplastics in microscopy images.",
    details: {
      problem: "Manual identification of microplastics in environmental samples is slow and error-prone.",
      methodology: "Curated an annotated dataset of microscopy images of various microplastics, followed by training Convolutional Neural Networks (CNNs).",
      tools: "Python, TensorFlow, OpenCV, image augmentation techniques",
      outcome: "Achieved high classification accuracy, significantly reducing sample analysis time.",
      future: "Deploying the model to edge devices for real-time field analysis."
    }
  },
  {
    id: 3,
    title: "Antimicrobial Activity of Ethyl 2-Aminobenzoate",
    category: "Microbial Research",
    icon: <Beaker className="text-accent" size={24} />,
    summary: "Experimental study evaluating bacterial inhibition and quorum sensing interference.",
    details: {
      problem: "Rising antimicrobial resistance necessitates finding novel compounds that inhibit bacterial growth or virulence.",
      methodology: "Performed disk diffusion assays, minimum inhibitory concentration (MIC) determination, and biofilm inhibition assays against selective pathogens.",
      tools: "Microbiology laboratory techniques, spectrophotometry, statistical analysis",
      outcome: "Demonstrated significant inhibition of bacterial growth and disruption of quorum sensing pathways.",
      future: "In vivo toxicity testing and potential formulation optimization."
    }
  },
  {
    id: 4,
    title: "Essential Oils Against Biofilm Formation",
    category: "Antibiofilm Research",
    icon: <Activity className="text-accent" size={24} />,
    summary: "Investigation of natural compounds for inhibiting biofilm-forming pathogens.",
    details: {
      problem: "Biofilms protect bacteria from standard antibiotics, leading to chronic infections.",
      methodology: "Screened multiple essential oils for their ability to prevent initial attachment and eradicate mature biofilms using crystal violet assay.",
      tools: "Experimental Design, Fluorescence microscopy, biofilm cultivation",
      outcome: "Identified specific oil combinations that show synergistic antibiofilm properties.",
      future: "Investigating the molecular mechanism of action against specific biofilm matrix components."
    }
  }
];

export function ResearchSection() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
  };

  return (
    <SectionWrapper id="research" title="Research Experience">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid gap-6"
      >
        {researchData.map((item) => (
          <motion.div 
            variants={cardVariants}
            key={item.id} 
            className="glass-card glass-card-hover rounded-xl overflow-hidden"
          >
            <div 
              className="p-6 md:p-8 cursor-pointer flex justify-between items-start gap-4 group"
              onClick={() => toggleExpand(item.id)}
            >
              <div className="flex gap-4 md:gap-6 items-start">
                <div className="hidden sm:flex bg-secondary/30 p-3 rounded-lg border border-border/20 group-hover:bg-accent/20 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <div className="text-sm text-accent font-medium mb-2 uppercase tracking-wider">{item.category}</div>
                  <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-400 transition-all duration-300">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground line-clamp-2 md:line-clamp-none">
                    {item.summary}
                  </p>
                </div>
              </div>
              <button 
                className="mt-2 p-2 rounded-full group-hover:bg-accent/10 transition-colors text-muted-foreground"
                aria-label="Toggle details"
              >
                <motion.div
                  animate={{ rotate: expandedId === item.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={24} />
                </motion.div>
              </button>
            </div>
            
            <AnimatePresence>
              {expandedId === item.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden bg-secondary/10 backdrop-blur-md"
                >
                  <div className="p-6 md:p-8 border-t border-border/30 grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Problem Statement</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">{item.details.problem}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Methodology</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">{item.details.methodology}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Tools & Tech</h4>
                        <p className="text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-cyan-600 inline-block px-3 py-1 rounded-md mt-1 shadow-sm">{item.details.tools}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Key Outcome</h4>
                        <div className="bg-background/40 border border-white/5 p-4 rounded-lg">
                          <p className="text-foreground/90 text-sm leading-relaxed">{item.details.outcome}</p>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Future Work</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">{item.details.future}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
