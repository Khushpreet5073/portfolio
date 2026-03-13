import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ArrowRight, Calendar } from "lucide-react";

export function BlogSection() {
  const posts = [
    {
      title: "Artificial Intelligence in Biotechnology: A New Frontier",
      date: "Nov 2024",
      excerpt: "Exploring how deep learning is revolutionizing drug discovery and complex biological data analysis.",
      readTime: "5 min read",
      link: "#"
    },
    {
      title: "Microplastics in the Environment: A Growing Threat",
      date: "Oct 2024",
      excerpt: "Understanding the impact of microplastics on ecosystems and novel detection methodologies.",
      readTime: "4 min read",
      link: "#"
    },
    {
      title: "Understanding Biofilms and Antibiotic Resistance",
      date: "Aug 2024",
      excerpt: "How bacteria form protective matrices and why essential oils might hold the key to disruption.",
      readTime: "6 min read",
      link: "#"
    }
  ];

  return (
    <SectionWrapper id="blog" title="Insights & Articles" className="bg-secondary/10">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post, i) => (
          <a key={i} href={post.link} className="group flex flex-col justify-between bg-background border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-3">
                <Calendar size={14} />
                {post.date} • {post.readTime}
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {post.excerpt}
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-accent mt-auto">
              Read Article <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </a>
        ))}
      </div>
    </SectionWrapper>
  );
}
