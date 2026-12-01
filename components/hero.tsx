'use client';

import { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, Mail, RotateCw } from 'lucide-react';
import { gsap } from 'gsap';
import GradientASCII from './GradientASCII';
import HalftoneReveal from './HalftoneReveal';
import StarBorder from './StarBorder';
import FlipCard from './FlipCard';
import SplitText from './SplitText';

export default function Hero() {
  const [introReady, setIntroReady] = useState(false);
  const heroContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const win = window as Window & { __preloaderDone?: boolean };
    if (win.__preloaderDone) {
      setIntroReady(true);
      return undefined;
    }

    const handleReady = () => setIntroReady(true);
    window.addEventListener('preloader-complete', handleReady);

    // Safety fallback in case preloader is skipped or unmounted early
    const fallbackTimer = window.setTimeout(handleReady, 3200);

    return () => {
      window.removeEventListener('preloader-complete', handleReady);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  useEffect(() => {
    if (!introReady || !heroContentRef.current) return undefined;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.08,
          clearProps: 'transform,opacity',
        }
      );
    }, heroContentRef);

    return () => ctx.revert();
  }, [introReady]);

  return (
    <section id="home" className="relative min-h-[calc(100svh-5rem)] flex items-start justify-center overflow-hidden px-4 pt-5 pb-8 sm:pt-6 sm:pb-10 lg:pt-7 lg:pb-12">
      {/* React Bits Gradient ASCII Interactive Background - mounts after preloader so intro animation is visible */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {introReady && (
          <GradientASCII
            className="w-full h-full opacity-45"
            colors={['#5227FF', '#7c3aed', '#a855f7', '#38bdf8']}
            shape="horizon"
            characters=" =+xX0S8#@"
            cellSize={16}
            density={0.75}
            glow={0.35}
            gradientOpacity={0.55}
            glyphOpacity={0.8}
            flow={0.6}
            speed={0.9}
            mouseInteraction={true}
            clickEffect="wave"
            scrambleRadius={0.12}
            intro={true}
          />
        )}
      </div>

      <div
        ref={heroContentRef}
        className={`relative z-10 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-12 items-center max-w-6xl w-full pointer-events-auto transition-opacity duration-200 ${
          introReady ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex flex-col justify-center space-y-6">
          <div className="hero-stagger">
            <p className="text-cyan-400 font-semibold text-sm mb-2">Hi, I&apos;m</p>
            <h1 className="text-[2.5rem] sm:text-6xl lg:text-7xl font-bold text-balance leading-[0.98]">
              <span className="text-foreground">Mohammed Anzil</span>
              <span className="text-cyan-400"> M</span>
            </h1>
          </div>

          <div>
            {introReady ? (
              <>
                <SplitText
                  text="Full Stack Developer"
                  tag="h2"
                  className="text-2xl sm:text-3xl font-bold text-cyan-400 mb-4 block drop-shadow-[0_0_16px_rgba(34,211,238,0.25)]"
                  effect="rise"
                  splitType="chars"
                  delay={35}
                  duration={0.9}
                  trigger="load"
                  hoverEffect="lift"
                  textAlign="left"
                />
                <SplitText
                  text="I build production-grade web applications with Next.js, React, Prisma, PostgreSQL, Rest APIs integrations, and real-time dashboards."
                  tag="p"
                  className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-md block"
                  effect="rise"
                  splitType="words"
                  delay={25}
                  duration={0.7}
                  trigger="load"
                  hoverEffect="lift"
                  textAlign="left"
                />
              </>
            ) : (
              <>
                <h2 className="text-2xl sm:text-3xl font-bold text-cyan-400 mb-4 block">
                  Full Stack Developer
                </h2>
                <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-md block">
                  I build production-grade web applications with Next.js, React, Prisma, PostgreSQL, Rest APIs integrations, and real-time dashboards.
                </p>
              </>
            )}
          </div>

          <div className="hero-stagger flex flex-col sm:flex-row gap-4 pt-0">
            <StarBorder
              as="a"
              href="#projects"
              color="#c084fc"
              trailColor="#a855f7"
              duration={3.5}
              glow={0.7}
              radius={10}
              sparkle={true}
              backgroundColor="oklch(0.55 0.25 287.75)"
              textColor="#ffffff"
              className="w-full sm:w-auto px-6 py-3 rounded-lg font-semibold shadow-lg shadow-primary/20 inline-flex items-center justify-center gap-2"
            >
              View Projects
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </StarBorder>
            <StarBorder
              as="a"
              href="#contact"
              color="#a855f7"
              trailColor="#c084fc"
              duration={4}
              glow={0.5}
              radius={10}
              backgroundColor="transparent"
              textColor="var(--primary)"
              borderColor="rgba(168, 85, 247, 0.4)"
              className="w-full sm:w-auto px-6 py-3 rounded-lg font-semibold hover:bg-primary/10 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" aria-hidden="true" />
              Contact Me
            </StarBorder>
          </div>

          <div className="hero-stagger pt-1 border-t border-border/40">
            <p className="text-foreground/60 text-sm mb-4">Connect with me</p>
            <div className="flex gap-4">
              <a
                href="https://github.com/MohammedAnzil989"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg hover:bg-primary/10 border border-border/40 hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all text-foreground/70 hover:text-primary"
                aria-label="GitHub"
              >
                <Github className="w-6 h-6" aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com/in/mohammedanzil711"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg hover:bg-primary/10 border border-border/40 hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all text-foreground/70 hover:text-primary"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" aria-hidden="true" />
              </a>
              <a
                href="mailto:mohammedanzil989@gmail.com"
                className="p-3 rounded-lg hover:bg-primary/10 border border-border/40 hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all text-foreground/70 hover:text-primary"
                aria-label="Email"
              >
                <Mail className="w-6 h-6" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="hero-stagger relative flex justify-center items-center py-2 lg:py-0 w-full">
          {/* Subtle ambient backlight glow */}
          <div className="absolute w-64 h-64 sm:w-80 sm:h-80 bg-primary/20 rounded-full blur-3xl opacity-40 pointer-events-none" />

          {/* Interactive FlipCard Portrait: Front = Halftone Reveal, Back = Original Portrait */}
          <div className="relative w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[340px] h-[360px] sm:h-[410px] lg:h-[440px] rounded-2xl">
            <FlipCard
              front={
                <div className="relative w-full h-full bg-black overflow-hidden group/front">
                  {introReady && (
                    <HalftoneReveal
                      src="/IMG_1357.PNG"
                      fit="cover"
                      mode="mono"
                      shape="dot"
                      cellSize={6}
                      angle={45}
                      inkColor="#ffffff"
                      paperColor="#000000"
                      contrast={1.35}
                      brightness={0.02}
                      revealRadius={130}
                      softness={0.6}
                      linger={1.3}
                      wander={false}
                      clickBurst={false}
                      intro={true}
                      className="w-full h-full cursor-pointer"
                    />
                  )}
                  {/* Flip Icon Only */}
                  <div className="absolute bottom-3 right-3 z-20 pointer-events-none p-2 rounded-full bg-black/60 backdrop-blur-xs text-white/90 border border-white/20 shadow-lg">
                    <RotateCw className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  </div>
                </div>
              }
              back={
                <div className="relative w-full h-full bg-neutral-950 overflow-hidden flex flex-col justify-end group/back">
                  <img
                    src="/IMG_1357.PNG"
                    alt="Mohammed Anzil"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover/back:scale-105"
                  />
                  {/* Bottom gradient shadow for readable text */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                  {/* Name, Role & Flip Icon */}
                  <div className="relative z-10 p-4 flex items-end justify-between">
                    <div>
                      <p className="text-white font-bold text-base leading-tight">Mohammed Anzil</p>
                      <p className="text-purple-300 font-medium text-xs mt-0.5">Full-Stack Developer</p>
                    </div>
                    <div className="p-2 rounded-full bg-black/60 backdrop-blur-xs text-white/90 border border-white/20 shadow-lg">
                      <RotateCw className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              }
              width="100%"
              height="100%"
              radius={16}
              axis="y"
              flipOnClick={true}
              tilt={true}
              tiltMax={7}
              glare={true}
              glareOpacity={0.15}
              perspective={1100}
              shadow={true}
              shadowColor="#7c3aed"
              shadowOpacity={0.35}
              className="w-full h-full rounded-2xl border border-border/40 overflow-hidden shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
