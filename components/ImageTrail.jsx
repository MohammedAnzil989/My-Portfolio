'use client';

import { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import { gsap } from 'gsap';
import './ImageTrail.css';

const toCssLength = value => (typeof value === 'number' ? `${value}px` : value);

const POOL_SIZE = 6;

const ImageTrail = forwardRef(function ImageTrail(
  {
    skillImage = '',
    activeSkill = '',
    size = 140,
    aspectRatio = 1.1,
    radius = 12,
    threshold = 30,
    lifetime = 0.45,
    appearScale = 0.3,
    exitScale = 0.2,
    rotation = 10,
    className = '',
    children
  },
  ref
) {
  const containerRef = useRef(null);
  const config = useRef(null);
  const spawnRef = useRef(null);
  const clearRef = useRef(null);

  config.current = {
    skillImage,
    activeSkill,
    threshold,
    lifetime,
    appearScale,
    exitScale,
    rotation
  };

  useImperativeHandle(ref, () => ({
    spawnAt: (x, y) => {
      spawnRef.current?.(x, y);
    },
    clear: () => {
      clearRef.current?.();
    }
  }));

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const images = Array.from(container.querySelectorAll('[data-trail-image]')).map(el => ({
      el,
      inner: el.querySelector('.content__img-inner'),
      label: el.querySelector('.content__img-label')
    }));
    const total = images.length;
    if (!total) return;

    const last = { x: 0, y: 0 };
    let index = -1;
    let zIndex = 1000;
    let destroyed = false;

    const clearTrail = () => {
      images.forEach(img => {
        gsap.to(img.el, {
          duration: 0.18,
          opacity: 0,
          scale: 0.2,
          overwrite: 'auto'
        });
      });
      last.x = 0;
      last.y = 0;
    };
    clearRef.current = clearTrail;

    const spawn = (targetX, targetY) => {
      const cfg = config.current;
      // Strictly do not spawn if no skill is actively hovered
      if (!cfg.activeSkill || !cfg.skillImage || destroyed) return;

      index = (index + 1) % total;
      const img = images[index];

      if (img.inner) {
        img.inner.style.backgroundImage = `url("${cfg.skillImage}")`;
      }
      if (img.label) {
        img.label.textContent = cfg.activeSkill;
      }

      const width = img.el.offsetWidth || 140;
      const height = img.el.offsetHeight || 125;

      const angle = gsap.utils.random(-cfg.rotation, cfg.rotation);
      zIndex += 1;

      gsap.killTweensOf(img.el);

      const timeline = gsap.timeline();
      // Fast, lightweight spring in without heavy filter transitions
      timeline.fromTo(
        img.el,
        {
          opacity: 1,
          scale: cfg.appearScale,
          zIndex,
          x: targetX - width / 2,
          y: targetY - height / 2,
          rotation: angle * 0.5
        },
        {
          duration: 0.25,
          ease: 'power2.out',
          scale: 1,
          rotation: angle
        },
        0
      );

      timeline.to(
        img.el,
        {
          duration: 0.3,
          ease: 'power2.in',
          opacity: 0,
          scale: cfg.exitScale
        },
        cfg.lifetime
      );
    };

    spawnRef.current = (x, y) => {
      const cfg = config.current;
      if (!cfg.activeSkill || !cfg.skillImage) return;

      const dist = Math.hypot(x - last.x, y - last.y);
      if (last.x === 0 && last.y === 0) {
        last.x = x;
        last.y = y;
        spawn(x, y);
      } else if (dist > cfg.threshold) {
        last.x = x;
        last.y = y;
        spawn(x, y);
      }
    };

    return () => {
      destroyed = true;
      spawnRef.current = null;
      clearRef.current = null;
      images.forEach(img => gsap.killTweensOf(img.el));
    };
  }, []);

  const pool = Array.from({ length: POOL_SIZE });

  return (
    <div
      className={`content ${className}`.trim()}
      ref={containerRef}
      style={{
        '--trail-size': toCssLength(size),
        '--trail-aspect': String(aspectRatio),
        '--trail-radius': toCssLength(radius)
      }}
    >
      {pool.map((_, i) => (
        <div className="content__img" data-trail-image="" key={i}>
          <div className="content__img-inner" />
          <span className="content__img-label" />
        </div>
      ))}
      {children}
    </div>
  );
});

export default ImageTrail;
