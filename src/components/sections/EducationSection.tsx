import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { GraduationCap, BookOpen } from "lucide-react";

export function EducationSection() {
  return (
    <SectionWrapper id="education" title="Education" className="bg-secondary/30">
      <div className="relative border-l-2 border-accent/30 ml-4 md:ml-12 md:pl-10 py-4">
        {/* Timeline item */}
        <div className="mb-10 relative">
          <div className="absolute -left-[35px] md:-left-[63px] bg-background border-2 border-accent text-accent rounded-full p-2.5 shadow-sm">
            <GraduationCap size={24} />
          </div>
          
          <div className="bg-background border border-border p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative before:absolute before:content-[''] before:left-[-9px] before:top-8 before:w-4 before:h-4 before:bg-background before:border-l before:border-b before:border-border before:rotate-45 ml-4 md:ml-0">
            <div className="text-sm text-accent font-semibold tracking-widest uppercase mb-3">
              Expected Graduation 2027
            </div>
            <h3 className="text-2xl font-heading font-bold text-foreground mb-1">
              B.Tech Biotechnology
            </h3>
            <h4 className="text-lg text-muted-foreground mb-6">
              SRM Institute of Science and Technology
            </h4>
            
            <div className="space-y-4 pt-4 border-t border-border/50">
              <h5 className="font-medium text-foreground/90 flex items-center gap-2">
                <BookOpen size={18} className="text-muted-foreground" /> Key Focus Areas
              </h5>
              <div className="flex flex-wrap gap-2">
                <span className="bg-secondary text-secondary-foreground border border-border/50 px-4 py-1.5 rounded-full text-sm font-medium">Molecular Biology</span>
                <span className="bg-secondary text-secondary-foreground border border-border/50 px-4 py-1.5 rounded-full text-sm font-medium">Biotechnology</span>
                <span className="bg-secondary text-secondary-foreground border border-border/50 px-4 py-1.5 rounded-full text-sm font-medium">Biological Data Analysis</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
