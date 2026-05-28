export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-primary/30 bg-card/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-muted-foreground font-mono text-sm">
            <span className="text-secondary">$</span> echo "© {currentYear} Dinesh Kumar S. All rights reserved."
          </div>
          
          <div className="flex items-center gap-2 text-muted-foreground font-mono text-sm">
            <span className="text-secondary">[</span>
            <span>Secured by</span>
            <span className="text-primary">CIPHER-SEC-256</span>
            <span className="text-secondary">]</span>
          </div>
        </div>
        
        <div className="mt-4 text-center">
          <div className="text-xs text-muted-foreground font-mono">
            <span className="text-secondary">&gt; </span>
            Built with React + Tailwind CSS | 
            <span className="text-primary"> Status: SECURE</span> | 
            <span className="text-secondary"> Uptime: 99.99%</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
