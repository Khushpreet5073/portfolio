import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Microscope, Dna, BrainCircuit, Leaf } from "lucide-react";

export function AboutSection() {
  const interests = [
    { name: "Computational Biology", icon: <Dna className="text-accent mb-2" size={28} strokeWidth={1.5} /> },
    { name: "Microbial Research", icon: <Microscope className="text-accent mb-2" size={28} strokeWidth={1.5} /> },
    { name: "AI in Biotechnology", icon: <BrainCircuit className="text-accent mb-2" size={28} strokeWidth={1.5} /> },
    { name: "Environmental Biotech", icon: <Leaf className="text-accent mb-2" size={28} strokeWidth={1.5} /> },
  ];

  return (
    <SectionWrapper id="about" title="About Me">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="space-y-6 text-lg text-foreground/80 leading-relaxed font-light">
          <p>
            I am a Biotechnology undergraduate student with a profound interest in bridging the gap between traditional experimental biology and modern computational techniques. 
          </p>
          <p>
            My work focuses on combining experimental biology with data analysis and machine learning approaches to uncover insights into microbial pathogenesis, microplastic detection, and complex biological networks.
          </p>
          <p>
            I believe that the future of biology is fundamentally data-driven, and I am driven by the curiosity to explore how algorithms can help us understand living systems better.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-heading font-semibold mb-6">
            Core Interests
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {interests.map((interest, i) => (
              <div 
                key={i} 
                className="bg-background border border-border rounded-xl p-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md hover:border-accent/40 transition-all duration-300"
              >
                {interest.icon}
                <span className="font-medium text-sm text-foreground/90 mt-2">{interest.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
