import { Shield, Lock, Terminal, Database, Code, Network } from 'lucide-react';

export function About() {
  const stats = [
    { label: 'Years Experience', value: '3+' },
    { label: 'Vulnerabilities Reviewed', value: '15K+' },
    { label: 'Critical Findings', value: '10+' },
    { label: 'Certifications', value: '2' }
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <div className="text-sm text-secondary font-mono mb-2">
            <span className="text-muted-foreground">$</span> cd /about
          </div>
          <h2 className="text-4xl font-mono text-primary mb-4">
            &gt; SYSTEM_INFO
          </h2>
          <div className="h-1 w-20 bg-primary shadow-[0_0_10px_rgba(0,255,65,0.8)]" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="bg-card border border-primary/30 p-6 rounded shadow-[0_0_15px_rgba(0,255,65,0.2)]">
              <div className="text-muted-foreground font-mono text-sm mb-4">
                <span className="text-secondary">root@dinesh:~#</span> cat biography.txt
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Product Security Engineer with 3+ years of experience specializing in
                application security, AI-driven security automation, and DevSecOps.
                Based in Bangalore, India.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I design and build LLM-powered security solutions that automate vulnerability
                triage, conduct VAPT across web, mobile, API, and network layers, and develop
                threat models to proactively identify attack vectors in products.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Currently pursuing M.Tech in Cybersecurity at IIT Sri City while working
                full-time at Sony India Software Centre, pushing the boundaries of AI-driven
                security automation.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {[Shield, Lock, Terminal, Database, Code, Network].map((Icon, i) => (
                <div
                  key={i}
                  className="bg-card border border-secondary/30 p-4 rounded shadow-[0_0_10px_rgba(0,212,255,0.2)] hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all duration-300"
                >
                  <Icon className="w-6 h-6 text-secondary" />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-card border border-primary/30 p-6 rounded text-center shadow-[0_0_15px_rgba(0,255,65,0.2)] hover:shadow-[0_0_25px_rgba(0,255,65,0.4)] transition-all duration-300"
              >
                <div className="text-3xl font-mono text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground font-mono">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
