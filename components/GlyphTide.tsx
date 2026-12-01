'use client';

import React, { useEffect, useRef } from 'react';

export interface GlyphTideProps {
  colors?: string[]; // [water, foam]
  backgroundColor?: string;
  contours?: number;
  wetSand?: number;
  depthFade?: number;
  brightness?: number;
  speed?: number;
  cursorRadius?: number;
  cursorStrength?: number;
  wake?: number;
  wakeLength?: number;
  rippleSize?: number;
  seed?: number;
  glyphRamp?: string;
  glyphSize?: number;
  fontFamily?: string;
  scale?: number;
  waterLevel?: number;
  paused?: boolean;
  dprMax?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

interface WakePoint {
  x: number;
  y: number;
  time: number;
  strength: number;
}

interface ClickRipple {
  x: number;
  y: number;
  time: number;
  strength: number;
}

export default function GlyphTide({
  colors = ['#5227FF', '#FF9FFC'],
  backgroundColor = 'transparent',
  contours = 1,
  wetSand = 1,
  depthFade = 0.5,
  brightness = 1.0,
  speed = 1.0,
  cursorRadius = 110,
  cursorStrength = 1.8,
  wake = 1.2,
  wakeLength = 2.0,
  rippleSize = 1.6,
  seed = 42,
  glyphRamp = ' .·:-=+*≈≋░▒▓#',
  glyphSize = 12,
  fontFamily = '"Geist Mono", monospace, ui-monospace',
  scale = 1.0,
  waterLevel = 0.5,
  paused = false,
  dprMax = 2,
  className = '',
  style = {},
  children,
}: GlyphTideProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const pointerRef = useRef<{
    x: number;
    y: number;
    active: boolean;
    lastX: number;
    lastY: number;
  }>({
    x: -1000,
    y: -1000,
    active: false,
    lastX: -1000,
    lastY: -1000,
  });

  const wakesRef = useRef<WakePoint[]>([]);
  const ripplesRef = useRef<ClickRipple[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = 0;
    let height = 0;
    let time = 0;
    let lastTimestamp = performance.now();

    const waterColor = colors[0] || '#5227FF';
    const foamColor = colors[1] || '#FF9FFC';

    // Cell spacing matching React Bits Pro radar/map aesthetic
    const cellW = 12;
    const cellH = 16;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(rect.width, window.innerWidth || 1200);
      const h = Math.max(rect.height, 600);

      const dpr = Math.min(window.devicePixelRatio || 1, dprMax);
      width = w;
      height = h;

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    // Track mouse globally across window so foreground text never blocks cursor motion
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const now = performance.now() / 1000;

      if (px >= -80 && px <= width + 80 && py >= -80 && py <= height + 80) {
        const dx = px - pointerRef.current.lastX;
        const dy = py - pointerRef.current.lastY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        pointerRef.current.x = px;
        pointerRef.current.y = py;
        pointerRef.current.active = true;

        if (dist > 6) {
          wakesRef.current.push({
            x: px,
            y: py,
            time: now,
            strength: Math.min(2.0, (dist / 12) * cursorStrength),
          });
          pointerRef.current.lastX = px;
          pointerRef.current.lastY = py;

          if (wakesRef.current.length > 50) {
            wakesRef.current.shift();
          }
        }
      } else {
        pointerRef.current.active = false;
      }
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      if (px >= 0 && px <= width && py >= 0 && py <= height) {
        const now = performance.now() / 1000;
        ripplesRef.current.push({
          x: px,
          y: py,
          time: now,
          strength: rippleSize * 2.2,
        });
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('click', onClick, { passive: true });

    // Procedural Topographic Landscape (exact organic shore/bay shapes like in demo)
    const terrain = (x: number, y: number) => {
      const sx = (x * 0.0032 + seed * 0.05) / scale;
      const sy = (y * 0.0042 + seed * 0.08) / scale;

      // Natural coastal contours: ocean basin and island landmasses
      const e1 = Math.sin(sx * 1.6 + 1.2) * Math.cos(sy * 1.4 + 0.4) * 0.42;
      const e2 = Math.sin(sx * 3.4 - sy * 2.8) * 0.22;
      const e3 = Math.cos(sx * 6.8 + sy * 5.2) * 0.14;
      const e4 = Math.sin(sx * 12.4 - sy * 9.6) * 0.06;

      // Slope from top to bottom
      const slope = (y / Math.max(1, height)) * 0.35 + (x / Math.max(1, width)) * 0.15;

      return slope + e1 + e2 + e3 + e4 + 0.4;
    };

    const render = (nowMs: number) => {
      const dt = Math.min(0.05, (nowMs - lastTimestamp) / 1000);
      lastTimestamp = nowMs;
      const now = nowMs / 1000;

      if (!paused) {
        time += dt * speed;
      }

      // Expire old wake points and ripples
      wakesRef.current = wakesRef.current.filter((w) => now - w.time < wakeLength);
      ripplesRef.current = ripplesRef.current.filter((r) => now - r.time < 3.0);

      ctx.clearRect(0, 0, width, height);

      if (backgroundColor && backgroundColor !== 'transparent') {
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, width, height);
      }

      ctx.font = `600 ${glyphSize}px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const cols = Math.ceil(width / cellW) + 1;
      const rows = Math.ceil(height / cellH) + 1;

      // Rhythmic ocean tide cycle: rising/flooding and falling/draining
      const tideFlood = Math.sin(time * 0.65) * 0.22 + Math.cos(time * 0.32) * 0.08;
      const activeTide = waterLevel + tideFlood;

      const wakes = wakesRef.current;
      const ripples = ripplesRef.current;
      const pointer = pointerRef.current;

      const foamChars = ['*', '#', '~', '+', '°', '×', '≈'];
      const waterChars = ['~', '-', ':', '=', '≈', '≋', '░', '▒'];

      for (let r = 0; r < rows; r++) {
        const y = r * cellH;

        for (let c = 0; c < cols; c++) {
          const x = c * cellW;

          // Topographic elevation at (x, y)
          const elevation = terrain(x, y);

          // Ocean swells & surface ripples
          const swell = Math.sin(x * 0.018 + time * 2.2) * 0.04
                      + Math.cos(y * 0.022 - time * 1.6) * 0.035;

          // Live Pointer Wave Displacement (acts like a hand dragging through water)
          let cursorSurge = 0;
          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < cursorRadius) {
              const push = (1 - dist / cursorRadius);
              // Pushes water up and outward around cursor
              cursorSurge = Math.sin(dist * 0.12 - time * 6) * push * cursorStrength * 0.42;
            }
          }

          // Trailing liquid wake trail behind cursor
          let wakeSurge = 0;
          if (wake > 0 && wakes.length > 0) {
            for (let i = 0; i < wakes.length; i++) {
              const pt = wakes[i];
              const age = now - pt.time;
              const decay = Math.max(0, 1 - age / wakeLength);
              const dx = x - pt.x;
              const dy = y - pt.y;
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < cursorRadius * 0.85) {
                const waveSpread = Math.sin(dist * 0.14 - age * 8) * (1 - dist / (cursorRadius * 0.85));
                wakeSurge += waveSpread * decay * pt.strength * wake * 0.28;
              }
            }
          }

          // Concentric click ripples
          let rippleSurge = 0;
          if (ripples.length > 0) {
            for (let i = 0; i < ripples.length; i++) {
              const rp = ripples[i];
              const age = now - rp.time;
              const rippleRadius = age * 260;
              const dx = x - rp.x;
              const dy = y - rp.y;
              const dist = Math.sqrt(dx * dx + dy * dy);
              const waveBand = Math.abs(dist - rippleRadius);
              if (waveBand < 45) {
                const amp = Math.cos((waveBand / 45) * Math.PI) * Math.max(0, 1 - age / 3.0);
                rippleSurge += amp * rp.strength * 0.24;
              }
            }
          }

          // Total water level at cell
          const currentWater = activeTide + swell + cursorSurge + wakeSurge + rippleSurge;

          // Depth: positive = submerged in water, negative = dry exposed flats
          const depth = currentWater - elevation;

          let char = '';
          let fill = '';

          if (depth > 0) {
            // FLOODED OCEAN WATER
            const isFoamLine = depth < 0.075 || Math.abs(cursorSurge + wakeSurge) > 0.15;

            if (isFoamLine) {
              // Waterline Foam (Pink / White sparkling border)
              const fIdx = Math.abs((c * 7 + r * 11 + Math.floor(time * 6)) % foamChars.length);
              char = foamChars[fIdx];
              fill = foamColor; // '#FF9FFC'
            } else {
              // Deep water body (Blue / Violet horizontal scanline glyphs)
              const dIndex = Math.min(
                waterChars.length - 1,
                Math.floor(depth * 10)
              );
              char = waterChars[dIndex] || '~';

              // Clean opacity depth fade
              const alpha = Math.min(0.95, 0.4 + depth * 1.5 * (1 - depthFade * 0.25)) * brightness;
              fill = waterColor.startsWith('#')
                ? `${waterColor}${Math.floor(alpha * 255).toString(16).padStart(2, '0')}`
                : waterColor;
            }
          } else {
            // EXPOSED DRY FLATS (RECEDED TIDE / TOPOGRAPHY)
            const exposedDist = Math.abs(depth);

            if (wetSand > 0 && exposedDist < 0.12) {
              // Wet sand left behind by receding tide
              const wIdx = Math.abs((c * 5 + r * 9 + Math.floor(time * 2)) % 3);
              char = ['.', '·', ':'][wIdx];
              fill = `${waterColor}66`;
            } else if (contours > 0) {
              // Topographic elevation contour lines (delicate dotted lines tracing landscape curves)
              const contourPhase = (elevation * 18) % 1;
              if (contourPhase < 0.14 || contourPhase > 0.86) {
                char = '·';
                fill = 'rgba(255, 255, 255, 0.22)';
              }
              // Else empty space: crisp black background!
            }
          }

          if (char && char !== ' ') {
            ctx.fillStyle = fill;
            ctx.fillText(char, x, y);
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', updateSize);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('click', onClick);
    };
  }, [
    colors,
    backgroundColor,
    contours,
    wetSand,
    depthFade,
    brightness,
    speed,
    cursorRadius,
    cursorStrength,
    wake,
    wakeLength,
    rippleSize,
    seed,
    glyphRamp,
    glyphSize,
    fontFamily,
    scale,
    waterLevel,
    paused,
    dprMax,
  ]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`.trim()}
      style={style}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block w-full h-full pointer-events-none"
        aria-hidden="true"
      />
      {children && <div className="relative z-10">{children}</div>}
    </div>
  );
}
