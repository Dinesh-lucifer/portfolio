import { Shield, Cpu, Wrench, Award } from 'lucide-react';

export function Skills() {
  return (
    <section id="skills" className="py-20 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12">
          <div className="text-sm text-secondary font-mono mb-2">
            <span className="text-muted-foreground">$</span> ls -la /skills
          </div>
          <h2 className="text-4xl font-mono text-primary mb-4">
            &gt; CAPABILITIES
          </h2>
          <div className="h-1 w-20 bg-primary shadow-[0_0_10px_rgba(0,255,65,0.8)]" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">

          {/* Security */}
          <div className="bg-card border border-primary/30 rounded p-5 hover:border-primary/60 hover:shadow-[0_0_24px_rgba(0,255,65,0.18)] transition-all duration-300">
            <div className="flex items-center gap-3 mb-5 pb-3 border-b border-primary/20">
              <div className="p-2 bg-muted border border-primary/30 rounded shadow-[0_0_8px_rgba(0,255,65,0.2)]">
                <Shield className="w-4 h-4 text-primary" />
              </div>
              <div>
                <div className="text-muted-foreground font-mono text-xs">[01]</div>
                <div className="font-mono text-sm font-bold text-primary tracking-wider">SECURITY</div>
              </div>
              <div className="ml-auto w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(0,255,65,0.9)]" />
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                'VAPT / Pentest', 'SAST / DAST', 'Threat Modeling',
                'OWASP', 'MITRE ATT&CK', 'Secure Code Review',
                'Mobile Security', 'API Security', 'Vuln Triage',
              ].map((s, i) => (
                <span key={i} className="px-2.5 py-1 bg-muted border border-primary/40 text-primary text-xs font-mono rounded shadow-[0_0_6px_rgba(0,255,65,0.15)] hover:shadow-[0_0_12px_rgba(0,255,65,0.5)] hover:border-primary/80 transition-all duration-200 cursor-default">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* AI & Automation */}
          <div className="bg-card border border-secondary/30 rounded p-5 hover:border-secondary/60 hover:shadow-[0_0_24px_rgba(0,212,255,0.18)] transition-all duration-300">
            <div className="flex items-center gap-3 mb-5 pb-3 border-b border-secondary/20">
              <div className="p-2 bg-muted border border-secondary/30 rounded shadow-[0_0_8px_rgba(0,212,255,0.2)]">
                <Cpu className="w-4 h-4 text-secondary" />
              </div>
              <div>
                <div className="text-muted-foreground font-mono text-xs">[02]</div>
                <div className="font-mono text-sm font-bold text-secondary tracking-wider">AI & AUTOMATION</div>
              </div>
              <div className="ml-auto w-2 h-2 rounded-full bg-secondary animate-pulse shadow-[0_0_8px_rgba(0,212,255,0.9)]" />
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                'LLM Security', 'AI Agents', 'Agentic AI Dev',
                'Python', 'Go / Java / JS', 'DevSecOps',
                'Security Automation', 'SBOM Analysis',
              ].map((s, i) => (
                <span key={i} className="px-2.5 py-1 bg-muted border border-secondary/40 text-secondary text-xs font-mono rounded shadow-[0_0_6px_rgba(0,212,255,0.15)] hover:shadow-[0_0_12px_rgba(0,212,255,0.5)] hover:border-secondary/80 transition-all duration-200 cursor-default">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Tools & Platforms */}
          <div className="bg-card border border-[#fc8c03]/30 rounded p-5 hover:border-[#fc8c03]/60 hover:shadow-[0_0_24px_rgba(252,140,3,0.18)] transition-all duration-300">
            <div className="flex items-center gap-3 mb-5 pb-3 border-b border-[#fc8c03]/20">
              <div className="p-2 bg-muted border border-[#fc8c03]/30 rounded shadow-[0_0_8px_rgba(252,140,3,0.2)]">
                <Wrench className="w-4 h-4 text-[#fc8c03]" />
              </div>
              <div>
                <div className="text-muted-foreground font-mono text-xs">[03]</div>
                <div className="font-mono text-sm font-bold text-[#fc8c03] tracking-wider">TOOLS & PLATFORMS</div>
              </div>
              <div className="ml-auto w-2 h-2 rounded-full bg-[#fc8c03] animate-pulse shadow-[0_0_8px_rgba(252,140,3,0.9)]" />
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                'Burp Suite', 'Nmap', 'Fortify', 'Snyk',
                'Coverity', 'MobSF', 'Frida', 'Metasploit',
                'Wireshark', 'Splunk',
              ].map((s, i) => (
                <span key={i} className="px-2.5 py-1 bg-muted border border-[#fc8c03]/40 text-[#fc8c03] text-xs font-mono rounded shadow-[0_0_6px_rgba(252,140,3,0.15)] hover:shadow-[0_0_12px_rgba(252,140,3,0.5)] hover:border-[#fc8c03]/80 transition-all duration-200 cursor-default">
                  {s}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Certifications */}
        <div className="bg-card border border-primary/20 rounded p-6">
          <div className="text-sm text-secondary font-mono mb-4">
            <span className="text-muted-foreground">$</span> cat certifications.txt
          </div>
          <div className="flex flex-wrap gap-4">
            {['CEH – EC-Council', 'ECDE – EC-Council'].map((cert, i) => (
              <div key={i} className="flex items-center gap-2 bg-muted border border-primary/20 px-4 py-2.5 rounded font-mono text-sm text-primary hover:border-primary hover:shadow-[0_0_12px_rgba(0,255,65,0.5)] transition-all duration-300">
                <Award className="w-4 h-4 text-[#fc8c03] shrink-0" />
                {cert}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
