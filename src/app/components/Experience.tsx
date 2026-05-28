export function Experience() {
  const experiences = [
    {
      period: 'Mar 2023 – Present',
      role: 'Product Security Engineer',
      company: 'Sony India Software Centre',
      description: 'Designing and deploying LLM-powered security solutions, conducting VAPT across web, mobile, network, and API surfaces, and building AI-driven security automation at enterprise scale.',
      achievementGroups: [
        {
          label: 'Application Security (AppSec) & Security Research',
          items: [
            'Executed large-scale SAST and Secure Code Reviews across C/C++, Java, Python, Go, JS, Kotlin — triaging 15,000+ findings.',
            'Performed deep-dive Mobile Security Testing via reverse-engineering (Android APKs), uncovering hidden flaws in decompiled code, API integrations, and local configurations.',
            'Developed comprehensive Threat Models to map attack vectors and proactive mitigation strategies for complex system architectures.',
            'Conducted full-spectrum VAPT across Web, Mobile, API, and Network environments, identifying and remediating critical vulnerabilities in high-stakes projects.',
          ],
        },
        {
          label: 'AI-Agent & OSS Tool Development',
          items: [
            'Architected and deployed an LLM-powered SAST analysis agent to automate vulnerability triage, reducing manual review overhead by 50% and significantly accelerating remediation cycles.',
            'Built enterprise-grade AI security solutions that enhanced classification accuracy and prioritization, directly contributing to increased client adoption and revenue growth.',
            'Developed a security automation platform for SBOM analysis, streamlining OSS vulnerability detection and ensuring global license compliance.',
            'Developed automated dashboards and analytics reports to track team performance and project progress.',
          ],
        },
      ],
    },
    {
      period: 'Sep 2022 – Mar 2023',
      role: 'Product Security Intern',
      company: 'IITM Pravartak Technologies Foundation (IIT Madras)',
      description: "Performed network security analysis and penetration testing, contributed to security R&D initiatives, and built threat detection systems at one of India's premier research institutes.",
      achievementGroups: [
        {
          label: 'Key Contributions',
          items: [
            'Developed Splunk-based detection system for password spraying attacks.',
            'Performed network security analysis and penetration testing.',
            'Contributed to security research and R&D for product security and system hardening.',
            'Gained hands-on experience in cloud security, access control, and network security architecture.',
          ],
        },
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <div className="text-sm text-secondary font-mono mb-2">
            <span className="text-muted-foreground">$</span> cat /var/log/career.log
          </div>
          <h2 className="text-4xl font-mono text-primary mb-4">
            &gt; WORK_HISTORY
          </h2>
          <div className="h-1 w-20 bg-primary shadow-[0_0_10px_rgba(0,255,65,0.8)]" />
        </div>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="relative bg-card border border-primary/30 p-6 rounded shadow-[0_0_15px_rgba(0,255,65,0.2)] hover:shadow-[0_0_25px_rgba(0,255,65,0.3)] transition-all duration-300"
            >
              <div className="absolute -left-3 top-8 w-6 h-6 bg-primary rounded-full border-4 border-background shadow-[0_0_15px_rgba(0,255,65,0.8)]" />

              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-mono text-primary mb-1">{exp.role}</h3>
                  <div className="text-secondary font-mono">{exp.company}</div>
                </div>
                <div className="mt-2 md:mt-0 px-3 py-1 bg-muted border border-primary/30 text-primary text-sm font-mono rounded inline-block shadow-[0_0_10px_rgba(0,255,65,0.3)]">
                  {exp.period}
                </div>
              </div>

              <p className="text-muted-foreground mb-5 leading-relaxed">{exp.description}</p>

              <div className="space-y-5">
                <div className="text-sm font-mono text-secondary mb-1">
                  <span className="text-muted-foreground">$</span> cat achievements.txt
                </div>
                {exp.achievementGroups.map((group, gi) => (
                  <div key={gi}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[#fc8c03] font-mono text-xs">[{String(gi + 1).padStart(2, '0')}]</span>
                      <span className="text-[#fc8c03] font-mono text-xs tracking-wide">{group.label}</span>
                    </div>
                    <div className="space-y-1.5 pl-2 border-l border-[#fc8c03]/20">
                      {group.items.map((item, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <span className="text-primary mt-1 shrink-0">▸</span>
                          <span className="text-sm text-muted-foreground">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
