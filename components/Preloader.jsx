'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './Preloader.css';

export default function Preloader({ text = 'Mohammed Anzil' }) {
  const [done, setDone] = useState(false);
  const overlayRef = useRef(null);
  const wordRef = useRef(null);
  const fillRef = useRef(null);

  useLayoutEffect(() => {
    if (done) return undefined;

    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      window.__preloaderDone = true;
      window.dispatchEvent(new CustomEvent('preloader-complete'));
      setDone(true);
      return undefined;
    }

    const overlay = overlayRef.current;
    const word = wordRef.current;
    const fill = fillRef.current;
    if (!overlay || !word || !fill) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      gsap.set(word, { opacity: 0, y: 18, scale: 0.96 });
      gsap.set(fill, { clipPath: 'inset(100% 0 0 0)' });

      const notifyReady = () => {
        if (window.__preloaderDone) return;
        window.__preloaderDone = true;
        window.dispatchEvent(new CustomEvent('preloader-complete'));
      };

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = prevOverflow;
          notifyReady();
          setDone(true);
        }
      });

      tl.to(word, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        ease: 'power3.out'
      })
        .to(
          fill,
          {
            clipPath: 'inset(0% 0 0 0)',
            duration: 1.35,
            ease: 'power2.inOut'
          },
          '-=0.1'
        )
        .to(word, {
          opacity: 0,
          y: -24,
          duration: 0.35,
          ease: 'power2.in'
        }, '+=0.15')
        .to(
          overlay,
          {
            yPercent: -100,
            duration: 0.7,
            ease: 'power4.inOut',
            onStart: () => {
              setTimeout(notifyReady, 220);
            }
          },
          '-=0.18'
        );
    }, overlayRef);

    return () => {
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, [done]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  if (done) return null;

  return (
    <div ref={overlayRef} className="preloader-overlay" aria-hidden="true">
      <div ref={wordRef} className="preloader-wordmark">
        <span className="preloader-text-base">{text}</span>
        <span ref={fillRef} className="preloader-text-fill">
          {text}
        </span>
      </div>
    </div>
  );
}
