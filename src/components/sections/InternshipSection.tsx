import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Building2, Calendar, MapPin } from "lucide-react";

export function InternshipSection() {
  const internships = [
    {
      company: "CSIR – Central Scientific Instruments Organisation",
      role: "Research Internship",
      duration: "Expected timeline",
      location: "Chandigarh, India",
      description: "Worked on the development of a flow cytometer capable of detecting micron-sized particles.",
      responsibilities: [
        "Collaborated on optical system design for high-precision detection.",
        "Conducted particle detection experiments using standardized beads.",
        "Assisted in instrumentation research and data analysis of scatter signals."
      ]
    }
  ];

  return (
    <SectionWrapper id="experience" title="Experience" className="bg-background">
      <div className="space-y-8">
        {internships.map((internship, index) => (
          <div 
            key={index}
            className="group relative bg-secondary/10 border border-border rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-[100px] -z-10 group-hover:bg-accent/10 transition-colors"></div>
            
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
              <div>
                <h3 className="text-2xl font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {internship.role}
                </h3>
                <div className="flex items-center gap-2 text-lg text-primary/80 font-medium mb-4">
                  <Building2 size={20} />
                  {internship.company}
                </div>
              </div>
              
              <div className="flex flex-col gap-2 text-sm text-muted-foreground mt-1">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  {internship.duration}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  {internship.location}
                </div>
              </div>
            </div>
            
            <p className="text-foreground/80 mb-6 text-lg">
              {internship.description}
            </p>
            
            <div>
              <h4 className="font-semibold text-foreground mb-3">Key Responsibilities:</h4>
              <ul className="space-y-3">
                {internship.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0"></div>
                    <span className="leading-relaxed">{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
