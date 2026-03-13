import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Mic2, Presentation, Award } from "lucide-react";

export function PublicationsSection() {
  const items = [
    {
      type: "Conference",
      title: "Graph Domination Analysis of Early Menarche Determinants",
      venue: "Bioengineering Conference – SRMIST",
      role: "Oral Presentation",
      icon: <Mic2 size={24} className="text-accent" />,
      date: "2024"
    },
    {
      type: "Workshop",
      title: "Vaccine Technology Workshop",
      venue: "IIT Hyderabad",
      role: "Participant",
      icon: <Presentation size={24} className="text-accent" />,
      date: "2023"
    },
    {
      type: "Certification",
      title: "Molecular Genetics",
      venue: "SCIENSPUR",
      role: "Completed Certification",
      icon: <Award size={24} className="text-accent" />,
      date: "2023"
    }
  ];

  return (
    <SectionWrapper id="publications" title="Conferences & Certifications">
      <div className="grid md:grid-cols-3 gap-6">
        {items.map((item, i) => (
          <div key={i} className="bg-background border border-border rounded-xl p-6 shadow-sm hover:shadow-md hover:border-accent/30 transition-all flex flex-col h-full">
            <div className="mb-4 bg-secondary/30 w-12 h-12 rounded-lg flex items-center justify-center border border-border/50">
              {item.icon}
            </div>
            
            <div className="text-xs font-bold tracking-wider uppercase text-muted-foreground mb-2">
              {item.type} • {item.date}
            </div>
            
            <h3 className="text-lg font-heading font-bold text-foreground mb-4">
              {item.title}
            </h3>
            
            <div className="mt-auto">
              <div className="text-sm font-medium text-foreground/80 mb-1">{item.role}</div>
              <div className="text-sm text-primary font-medium">{item.venue}</div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
