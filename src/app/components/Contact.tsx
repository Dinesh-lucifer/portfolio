import { Mail, MapPin, Terminal, Linkedin } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <div className="text-sm text-secondary font-mono mb-2">
            <span className="text-muted-foreground">$</span> ./contact.sh
          </div>
          <h2 className="text-4xl font-mono text-primary mb-4">
            &gt; ESTABLISH_CONNECTION
          </h2>
          <div className="h-1 w-20 bg-primary shadow-[0_0_10px_rgba(0,255,65,0.8)]" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Contact Info */}
          <div className="bg-card border border-primary/30 p-6 rounded shadow-[0_0_15px_rgba(0,255,65,0.2)]">
            <div className="text-sm text-secondary font-mono mb-4">
              <span className="text-muted-foreground">$</span> echo $CONTACT_INFO
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 group">
                <div className="p-2 bg-muted border border-primary/30 rounded shadow-[0_0_10px_rgba(0,255,65,0.3)] group-hover:shadow-[0_0_15px_rgba(0,255,65,0.5)] transition-all duration-300">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-mono">Email</div>
                  <a href="mailto:dineshkumarsundaresan@gmail.com" className="text-primary font-mono hover:underline break-all text-sm">
                    dineshkumarsundaresan@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 group">
                <div className="p-2 bg-muted border border-primary/30 rounded shadow-[0_0_10px_rgba(0,255,65,0.3)] group-hover:shadow-[0_0_15px_rgba(0,255,65,0.5)] transition-all duration-300">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-mono">Location</div>
                  <div className="text-primary font-mono text-sm">Bangalore, India</div>
                </div>
              </div>

              <div className="flex items-center gap-3 group">
                <div className="p-2 bg-muted border border-primary/30 rounded shadow-[0_0_10px_rgba(0,255,65,0.3)] group-hover:shadow-[0_0_15px_rgba(0,255,65,0.5)] transition-all duration-300">
                  <Linkedin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-mono">LinkedIn</div>
                  <a href="https://www.linkedin.com/in/dinesh-kumar-5b4bbb18a/" target="_blank" rel="noopener noreferrer" className="text-primary font-mono hover:underline text-sm break-all">
                    linkedin.com/in/dinesh-kumar-5b4bbb18a
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 group">
                <div className="p-2 bg-muted border border-primary/30 rounded shadow-[0_0_10px_rgba(0,255,65,0.3)] group-hover:shadow-[0_0_15px_rgba(0,255,65,0.5)] transition-all duration-300">
                  <Terminal className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-mono">Status</div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(0,255,65,0.8)] animate-pulse" />
                    <span className="text-primary font-mono text-sm">Open to Opportunities</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Message */}
          <div className="bg-card border border-secondary/30 p-6 rounded shadow-[0_0_15px_rgba(0,212,255,0.2)] flex flex-col justify-center">
            <div className="text-sm text-secondary font-mono mb-4">
              <span className="text-muted-foreground">$</span> cat message.txt
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Open to product security roles, AI security research, and building intelligent
              security agents that automate vulnerability triage, threat detection, and secure
              code analysis. With 3+ years securing web, mobile, and distributed systems at
              enterprise scale, I bring a blend of offensive security mindset and AI-driven
              automation to every challenge. Whether it's designing LLM-powered security
              pipelines, conducting deep-dive secure code reviews, or collaborating on
              open-source security tooling — let's build more secure systems together.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
