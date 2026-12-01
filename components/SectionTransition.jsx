'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const SECTION_TITLES = {
  home: 'HOME',
  about: 'ABOUT',
  experience: 'EXPERIENCE',
  skills: 'SKILLS',
  projects: 'PROJECTS',
  contact: 'CONTACT',
};

export default function SectionTransition() {
  const curtainRef = useRef(null);
  const titleRef = useRef(null);
  const lineRef = useRef(null);
  const busyRef = useRef(false);
  const [activeTransition, setActiveTransition] = useState(null);

  useEffect(() => {
    const handleLinkClick = event => {
      const target = event.target;
      const anchor = target?.closest?.('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const id = href.slice(1);
      const label = SECTION_TITLES[id];
      const sectionEl = document.getElementById(id);
      if (!label || !sectionEl) return;

      event.preventDefault();

      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        if (id === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          sectionEl.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }

      if (busyRef.current) return;
      busyRef.current = true;
      setActiveTransition({ id, label });
    };

    document.addEventListener('click', handleLinkClick);
    return () => document.removeEventListener('click', handleLinkClick);
  }, []);

  useEffect(() => {
    if (!activeTransition) return undefined;

    const curtain = curtainRef.current;
    const title = titleRef.current;
    const line = lineRef.current;
    if (!curtain || !title || !line) {
      busyRef.current = false;
      setActiveTransition(null);
      return undefined;
    }

    const { id } = activeTransition;

    const tl = gsap.timeline({
      onComplete: () => {
        busyRef.current = false;
        setActiveTransition(null);
      },
    });

    gsap.set(curtain, { yPercent: 100 });
    gsap.set(title, { opacity: 0, y: 22 });
    gsap.set(line, { scaleX: 0, transformOrigin: '0% 50%' });

    tl.to(curtain, {
      yPercent: 0,
      duration: 0.42,
      ease: 'power4.out',
      onComplete: () => {
        if (id === 'home') {
          window.scrollTo({ top: 0, behavior: 'instant' });
        } else {
          document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
        }
      },
    })
      .to(
        title,
        {
          opacity: 1,
          y: 0,
          duration: 0.32,
          ease: 'power3.out',
        },
        '-=0.14'
      )
      .to(
        line,
        {
          scaleX: 1,
          duration: 0.5,
          ease: 'power2.inOut',
        },
        '-=0.14'
      )
      .to(
        title,
        {
          opacity: 0,
          y: -28,
          duration: 0.32,
          ease: 'power2.in',
        },
        '+=0.08'
      )
      .to(
        curtain,
        {
          yPercent: -115,
          duration: 0.7,
          ease: 'power4.inOut',
          onStart: () => {
            window.dispatchEvent(new CustomEvent('section-revealed', { detail: { id } }));
          },
        },
        '-=0.18'
      );

    return () => {
      tl.kill();
    };
  }, [activeTransition]);

  if (!activeTransition) return null;

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9998] flex items-center justify-center bg-[#141418]"
    >
      <div ref={titleRef} className="flex flex-col items-center px-6">
        <span className="text-4xl sm:text-6xl font-bold uppercase tracking-[0.08em] text-white">
          {activeTransition.label}
        </span>
        <div className="mt-3 h-[2px] w-full overflow-hidden bg-white/15">
          <div
            ref={lineRef}
            className="h-full w-full bg-gradient-to-r from-[#7c3aed] via-[#a855f7] to-white"
          />
        </div>
      </div>

      {/* Concave curved bottom edge */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute -bottom-[119px] left-0 h-[120px] w-full fill-[#141418]"
      >
        <path d="M0,0 L1440,0 L1440,120 Q720,0 0,120 Z" />
      </svg>
    </div>
  );
}
