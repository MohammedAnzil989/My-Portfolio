'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import './FlipCard.css';

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export default function FlipCard({
  front = null,
  back = null,
  flipped,
  defaultFlipped = false,
  onFlipChange,
  axis = 'y',
  flipOnClick = true,
  tilt = true,
  tiltMax = 8,
  glare = true,
  glareOpacity = 0.22,
  hoverScale = 1.02,
  perspective = 1100,
  width = 320,
  height = 420,
  radius = 16,
  background = '#0c0a14',
  color = '#f5f5f5',
  shadow = true,
  shadowColor = '#000000',
  shadowOpacity = 0.45,
  disabled = false,
  ariaLabel = 'Flip card',
  className = ''
}) {
  const [internalFlipped, setInternalFlipped] = useState(defaultFlipped);
  const isFlipped = flipped !== undefined ? flipped : internalFlipped;

  const [tiltAngles, setTiltAngles] = useState({ x: 0, y: 0 });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, sheen: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (flipped !== undefined) {
      setInternalFlipped(flipped);
    }
  }, [flipped]);

  const toggleFlip = useCallback(() => {
    if (disabled) return;
    const next = !isFlipped;
    if (flipped === undefined) {
      setInternalFlipped(next);
    }
    onFlipChange?.(next);
  }, [disabled, isFlipped, flipped, onFlipChange]);

  const handlePointerMove = e => {
    if (!tilt || disabled || e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = clamp((e.clientX - r.left) / r.width, 0, 1);
    const py = clamp((e.clientY - r.top) / r.height, 0, 1);
    const tx = (0.5 - py) * 2 * tiltMax;
    const ty = (px - 0.5) * 2 * tiltMax;
    setTiltAngles({ x: tx, y: ty });
    setGlarePos({ x: px * 100, y: py * 100, sheen: 1 });
  };

  const handlePointerEnter = e => {
    if (disabled) return;
    if (e.pointerType !== 'touch') {
      setIsHovered(true);
      setGlarePos(prev => ({ ...prev, sheen: 1 }));
    }
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    setTiltAngles({ x: 0, y: 0 });
    setGlarePos(prev => ({ ...prev, sheen: 0 }));
  };

  const handleClick = e => {
    if (disabled || !flipOnClick) return;
    toggleFlip();
  };

  const handleKeyDown = e => {
    if (disabled || (e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault();
    toggleFlip();
  };

  // 3D rotation with flip angle + tilt
  const baseRotX = axis === 'x' ? (isFlipped ? 180 : 0) : 0;
  const baseRotY = axis === 'y' ? (isFlipped ? 180 : 0) : 0;
  const totalRotX = baseRotX + tiltAngles.x;
  const totalRotY = baseRotY + (isFlipped ? -tiltAngles.y : tiltAngles.y);
  const scale = isHovered ? hoverScale : 1;

  const rotorStyle = {
    transform: `perspective(${perspective}px) scale(${scale}) rotateX(${totalRotX}deg) rotateY(${totalRotY}deg)`,
    '--fc-gx': `${glarePos.x}%`,
    '--fc-gy': `${glarePos.y}%`,
    '--fc-sheen': glarePos.sheen
  };

  const shadowStyle = {
    opacity: isFlipped ? shadowOpacity * 0.8 : shadowOpacity,
    transform: `scale(${isHovered ? 1.05 : 1})`
  };

  const widthStyle = typeof width === 'number' ? `${width}px` : width;
  const heightStyle = typeof height === 'number' ? `${height}px` : height;

  return (
    <div
      ref={rootRef}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-pressed={isFlipped}
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
      className={`flip-card${className ? ` ${className}` : ''}`}
      data-axis={axis}
      data-disabled={disabled ? '' : undefined}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      style={{
        '--fc-w': widthStyle,
        '--fc-h': heightStyle,
        '--fc-radius': `${radius}px`,
        '--fc-bg': background,
        '--fc-ink': color,
        '--fc-shadow': shadowColor,
        '--fc-shadow-o': shadowOpacity,
        '--fc-glare': glareOpacity,
        perspective: `${perspective}px`
      }}
    >
      {shadow && (
        <span
          className="flip-card__shadow"
          aria-hidden="true"
          style={shadowStyle}
        />
      )}
      <div className="flip-card__rotor" style={rotorStyle}>
        <div className="flip-card__face flip-card__face--front" aria-hidden={isFlipped}>
          {front}
          {glare && <span className="flip-card__glare" aria-hidden="true" />}
        </div>
        <div className="flip-card__face flip-card__face--back" aria-hidden={!isFlipped}>
          {back}
          {glare && <span className="flip-card__glare" aria-hidden="true" />}
        </div>
      </div>
    </div>
  );
}
