import { ExternalLink, Github, Shield, Bug } from 'lucide-react';

export function Projects() {
  const projects = [
    {
      title: 'LLM-Powered SAST Agent',
      description: 'Enterprise-grade AI security solution that automatically triages and prioritizes vulnerabilities using LLMs, reducing manual review effort by 50%+ and accelerating remediation cycles.',
      tech: ['Python', 'LLM', 'SAST', 'AI Agents'],
      icon: Shield,
      github: null,
      demo: null,
      status: 'Production'
    },
    {
      title: 'SBOM Security Analyzer',
      description: 'Security automation tool for Software Bill of Materials (SBOM) analysis, including OSS vulnerability scanning and license compliance checks across enterprise codebases.',
      tech: ['Python', 'SBOM', 'OSS', 'Compliance'],
      icon: Bug,
      github: null,
      demo: null,
      status: 'Active'
    },
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <div className="text-sm text-secondary font-mono mb-2">
            <span className="text-muted-foreground">$</span> cd /projects && ls
          </div>
          <h2 className="text-4xl font-mono text-primary mb-4">
            &gt; RECENT_WORK
          </h2>
          <div className="h-1 w-20 bg-primary shadow-[0_0_10px_rgba(0,255,65,0.8)]" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group bg-card border border-primary/30 p-6 rounded shadow-[0_0_15px_rgba(0,255,65,0.2)] hover:shadow-[0_0_30px_rgba(0,255,65,0.4)] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-muted border border-primary/30 rounded shadow-[0_0_10px_rgba(0,255,65,0.3)]">
                  <project.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      className="p-2 text-muted-foreground hover:text-primary transition-colors duration-300"
                      aria-label="GitHub"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      className="p-2 text-muted-foreground hover:text-secondary transition-colors duration-300"
                      aria-label="Demo"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-mono text-primary mb-2">
                {project.title}
              </h3>

              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-muted border border-secondary/30 text-secondary text-xs font-mono rounded shadow-[0_0_5px_rgba(0,212,255,0.3)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(0,255,65,0.8)] animate-pulse" />
                <span className="text-xs font-mono text-primary">{project.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
