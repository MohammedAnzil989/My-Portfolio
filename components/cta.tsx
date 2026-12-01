'use client';

import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlitchText from './GlitchText';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const CONTACT_WORDS = ['REACH', 'TALK', 'BUILD', 'CONNECT'];

const CONTACT_ROWS = [
  {
    label: 'EMAIL',
    value: 'mohammedanzil989@gmail.com',
    href: 'mailto:mohammedanzil989@gmail.com',
  },
  {
    label: 'LOCATION',
    value: 'Nagercoil, Tamil Nadu, India',
  },
  {
    label: 'AVAILABILITY',
    value: 'Open for Full-Stack Roles',
  },
];

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const playReveal = () => {
      gsap.fromTo(
        section.querySelectorAll('.contact-word-line'),
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power4.out',
          stagger: 0.08,
          overwrite: 'auto',
        }
      );

      gsap.fromTo(
        section.querySelectorAll('.contact-meta-reveal'),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          stagger: 0.1,
          overwrite: 'auto',
        }
      );
    };

    const ctx = gsap.context(() => {
      gsap.from('.contact-word-line', {
        yPercent: 110,
        opacity: 0,
        duration: 0.85,
        ease: 'power4.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.contact-meta-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          once: true,
        },
      });
    }, sectionRef);

    const handleSectionRevealed = (event: Event) => {
      const customEvent = event as CustomEvent<{ id?: string }>;
      if (customEvent.detail?.id === 'contact') {
        playReveal();
      }
    };

    window.addEventListener('section-revealed', handleSectionRevealed);

    return () => {
      window.removeEventListener('section-revealed', handleSectionRevealed);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden border-t border-border/40 bg-background py-14 sm:py-24 px-4"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-primary/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold">
            <GlitchText
              mode="slices"
              trigger="always"
              speed={0.8}
              intensity={0.4}
              offset={8}
              shadowColors={['#a855f7', '#22d3ee']}
              className="inline-block"
            >
              Contact
            </GlitchText>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          {/* Left: Giant Stacked Kinetic Typography */}
          <div className="lg:col-span-7 select-none">
            <div className="flex flex-col leading-[0.86] tracking-[-0.045em] font-black uppercase">
              {CONTACT_WORDS.map((word) => (
                <div key={word} className="overflow-hidden py-0.5">
                  <div className="contact-word-line inline-flex flex-wrap text-[clamp(2.65rem,11vw,7.25rem)] text-foreground/85">
                    {Array.from(word).map((char, idx) => (
                      <span
                        key={`${word}-${idx}`}
                        className="inline-block px-[0.015em] transition-all duration-150 hover:bg-[#5227FF] hover:text-white hover:-translate-y-1 cursor-default"
                      >
                        {char}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Editorial Copy + Structured Contact Table */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-12 lg:pb-3 lg:pr-10">
            <div className="contact-meta-reveal space-y-2.5 max-w-xs">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                Get In Touch
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-foreground/85 font-medium">
                Open to new projects, full-stack roles, &amp; honest conversations.
              </p>
            </div>

            <div className="contact-meta-reveal space-y-3.5 border-t border-border/50 pt-6 text-sm">
              {CONTACT_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[88px_1fr] sm:grid-cols-[105px_1fr] items-baseline gap-2.5 sm:gap-4"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/45">
                    {row.label}
                  </span>
                  {row.href ? (
                    <a
                      href={row.href}
                      className="font-medium text-foreground hover:text-primary transition-colors break-all"
                    >
                      {row.value}
                    </a>
                  ) : (
                    <span className="font-medium text-foreground/85">
                      {row.value}
                    </span>
                  )}
                </div>
              ))}

              <div className="grid grid-cols-[88px_1fr] sm:grid-cols-[105px_1fr] items-baseline gap-2.5 sm:gap-4 pt-1">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/45">
                  SOCIALS
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="https://github.com/MohammedAnzil989"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-foreground hover:text-primary transition-colors"
                  >
                    GitHub
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://linkedin.com/in/mohammedanzil711"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-foreground hover:text-primary transition-colors"
                  >
                    LinkedIn
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Edge Vertical Micro Label */}
        <div
          aria-hidden="true"
          className="hidden lg:flex items-center gap-2 absolute right-0 top-1/2 -translate-y-1/2 rotate-180 [writing-mode:vertical-rl] text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/35 select-none"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
          <span>Available For Work</span>
        </div>
      </div>
    </section>
  );
}
