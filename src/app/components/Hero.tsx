import { useEffect, useState } from 'react';
import { Terminal, Linkedin, Mail } from 'lucide-react';
import profilePhoto from '../../assets/profile.png';

export function Hero() {
  const [displayText, setDisplayText] = useState('');
  const fullText = '> whoami_';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 150);
    return () => clearInterval(timer);
  }, []);

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/dinesh-kumar-5b4bbb18a/', label: 'LinkedIn' },
    { icon: Mail,     href: 'mailto:dineshkumarsundaresan@gmail.com',          label: 'Email'    },
  ];

  return (
    <section className="min-h-screen relative overflow-hidden bg-[#0a0e14]">

      {/* ══ DESKTOP (md+) ══════════════════════════════════════════════════ */}

      {/* Full-bleed photo — no tint overlay */}
      <img
        src={profilePhoto}
        alt="Dinesh Kumar S"
        className="hidden md:block absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: '65% top' }}
      />

      {/* Bottom gradient into dark theme */}
      <div className="hidden md:block absolute bottom-0 left-0 right-0 h-56 bg-gradient-to-t from-[#0a0e14] to-transparent pointer-events-none" />

      {/* Bottom-left: terminal + name + role */}
      <div className="hidden md:block absolute bottom-10 left-14">
        <div className="mb-4 inline-flex items-center gap-2 bg-black/70 border border-[#fc8c03]/60 px-3 py-1.5 rounded backdrop-blur-sm shadow-[0_0_16px_rgba(252,140,3,0.4)]">
          <Terminal className="w-4 h-4 text-[#fc8c03] animate-pulse shrink-0" />
          <span className="font-mono text-sm text-[#fc8c03]">{displayText}</span>
        </div>
        <h1
          className="text-7xl font-mono tracking-tight whitespace-nowrap"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='16'%3E%3Crect width='40' height='16' fill='%230d0d0d'/%3E%3Ctext font-family='monospace' font-size='7' fill='%23383838'%3E%3Ctspan x='0' y='8'%3E01101%3C/tspan%3E%3Ctspan x='0' y='16'%3E10010%3C/tspan%3E%3C/text%3E%3C/svg%3E")`,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(255,255,255,0.5)',
            filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.25))',
          }}
        >
          DINESH KUMAR
        </h1>
        <div className="mt-4 font-mono space-y-1">
          <div className="text-xs text-[#fc8c03]">$ cat role.txt</div>
          <div className="text-secondary text-sm drop-shadow-[0_0_8px_rgba(0,212,255,0.7)]">&gt; Product Security Engineer | Secure Code Review</div>
          <div className="text-secondary text-sm drop-shadow-[0_0_8px_rgba(0,212,255,0.7)]">&gt; Threat Modelling | Cybersecurity Researcher</div>
          <div className="text-secondary text-sm drop-shadow-[0_0_8px_rgba(0,212,255,0.7)]">&gt; OSS Tool &amp; Agentic AI Developer</div>
        </div>
      </div>

      {/* Right side: description + CTAs + social */}
      <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 right-14 flex-col items-end gap-6 max-w-[28%]">
        <p className="text-[#111111] text-base leading-relaxed text-right drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
          Building LLM-powered security solutions, scaling vulnerability triage,
          and securing web, mobile, and distributed systems.
        </p>
        <div className="flex flex-col gap-3 items-end">
          <a href="#contact" className="px-5 py-2.5 border-2 border-primary text-primary bg-black/50 hover:bg-primary hover:text-background transition-all duration-300 rounded shadow-[0_0_12px_rgba(0,255,65,0.5)] hover:shadow-[0_0_22px_rgba(0,255,65,0.8)] font-mono text-sm whitespace-nowrap backdrop-blur-sm">
            CONTACT_ME
          </a>
          <a href="#projects" className="px-5 py-2.5 border-2 border-secondary text-secondary bg-black/50 hover:bg-secondary hover:text-background transition-all duration-300 rounded shadow-[0_0_12px_rgba(0,212,255,0.5)] hover:shadow-[0_0_22px_rgba(0,212,255,0.8)] font-mono text-sm whitespace-nowrap backdrop-blur-sm">
            VIEW_WORK
          </a>
        </div>
        <div className="flex gap-4">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a key={label} href={href} className="text-secondary hover:text-primary transition-colors duration-300 hover:drop-shadow-[0_0_8px_rgba(0,255,65,0.8)] p-1" aria-label={label}>
              <Icon className="w-6 h-6" />
            </a>
          ))}
        </div>
      </div>

      {/* ══ MOBILE (< md) — content top, photo bottom (Michael Carter style) */}
      <div className="md:hidden flex flex-col min-h-screen bg-[#f2f0ec]">

        {/* Top: all text content on light background */}
        <div className="px-5 pt-20 pb-6 flex flex-col gap-4">

          {/* Terminal badge */}
          <div className="inline-flex items-center gap-2 bg-black/8 border border-[#fc8c03]/40 px-3 py-1.5 rounded self-start shadow-[0_0_10px_rgba(252,140,3,0.15)]">
            <Terminal className="w-4 h-4 text-[#fc8c03] animate-pulse shrink-0" />
            <span className="font-mono text-sm text-[#fc8c03]">{displayText}</span>
          </div>

          {/* Name — single line */}
          <h1
            className="text-4xl font-mono tracking-tight whitespace-nowrap"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='16'%3E%3Crect width='40' height='16' fill='%230d0d0d'/%3E%3Ctext font-family='monospace' font-size='7' fill='%23383838'%3E%3Ctspan x='0' y='8'%3E01101%3C/tspan%3E%3Ctspan x='0' y='16'%3E10010%3C/tspan%3E%3C/text%3E%3C/svg%3E")`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              WebkitTextStroke: '1px rgba(255,255,255,0.5)',
            }}
          >
            DINESH KUMAR
          </h1>

          {/* Role */}
          <div className="font-mono space-y-0.5">
            <div className="text-xs text-[#fc8c03]">$ cat role.txt</div>
            <div className="text-secondary text-sm">&gt; Product Security Engineer | Secure Code Review</div>
            <div className="text-secondary text-sm">&gt; Threat Modelling | Cybersecurity Researcher</div>
            <div className="text-secondary text-sm">&gt; OSS Tool &amp; Agentic AI Developer</div>
          </div>

          {/* Description — deep black */}
          <p className="text-[#111111] text-sm leading-relaxed">
            Building LLM-powered security solutions, scaling vulnerability triage,
            and securing web, mobile, and distributed systems.
          </p>

          {/* CTA Buttons */}
          <div className="flex gap-3">
            <a href="#contact" className="px-5 py-2.5 border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all duration-300 rounded shadow-[0_0_12px_rgba(0,255,65,0.5)] hover:shadow-[0_0_22px_rgba(0,255,65,0.8)] font-mono text-sm whitespace-nowrap">
              CONTACT_ME
            </a>
            <a href="#projects" className="px-5 py-2.5 border-2 border-secondary text-secondary hover:bg-secondary hover:text-background transition-all duration-300 rounded shadow-[0_0_12px_rgba(0,212,255,0.5)] hover:shadow-[0_0_22px_rgba(0,212,255,0.8)] font-mono text-sm whitespace-nowrap">
              VIEW_WORK
            </a>
          </div>

          {/* Social */}
          <div className="flex gap-5">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} className="text-primary hover:text-secondary transition-colors duration-300 p-1" aria-label={label}>
                <Icon className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom: photo fills remaining space — aligned to show face */}
        <div className="flex-1 relative overflow-hidden" style={{ minHeight: '360px' }}>
          <img
            src={profilePhoto}
            alt="Dinesh Kumar S"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: 'center top' }}
          />
        </div>
      </div>

    </section>
  );
}
