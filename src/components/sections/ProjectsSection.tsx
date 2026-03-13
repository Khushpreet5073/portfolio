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

  return (
    <SectionWrapper id="projects" title="Projects">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <div 
            key={i} 
            className="group flex flex-col justify-between bg-background border border-border rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-secondary rounded-lg text-primary">
                  <FolderGit2 size={24} />
                </div>
                <a href={project.link} className="text-muted-foreground hover:text-accent transition-colors" aria-label={`View ${project.title}`}>
                  <ArrowUpRight size={20} />
                </a>
              </div>
              <div className="text-xs font-semibold tracking-wider uppercase text-accent mb-2">
                {project.category}
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {project.description}
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-border/50">
              {project.techStack.map((tech, j) => (
                <span key={j} className="text-xs font-medium text-foreground/70 bg-secondary/50 px-2.5 py-1 rounded-md border border-border/50">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
