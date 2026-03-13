export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t border-border py-12 mt-24">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center justify-center text-center">
        <h2 className="font-heading font-bold text-2xl text-primary mb-4">Khushpreet Kaur</h2>
        <p className="text-muted-foreground mb-8 max-w-md">
          Biotechnology Research Student exploring the intersection of biotechnology, computational analysis, and AI.
        </p>
        <div className="flex items-center space-x-6 mb-8 text-foreground/80">
          <a href="mailto:khushikaursaini5073@gmail.com" className="hover:text-primary transition-colors">
            Email
          </a>
          <a href="https://www.linkedin.com/in/khushpreetkaur5073/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
            LinkedIn
          </a>
        </div>
        <p className="text-sm text-muted-foreground/80">
          &copy; {new Date().getFullYear()} Khushpreet Kaur. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
