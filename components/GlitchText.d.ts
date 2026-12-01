import React from 'react';

export interface GlitchTextProps {
  children: string;
  mode?: 'slices' | 'rgb' | 'scan' | 'noise';
  trigger?: 'always' | 'hover' | 'click';
  speed?: number;
  intensity?: number;
  burstDuration?: number;
  flicker?: boolean;
  offset?: number;
  skew?: number;
  enableShadows?: boolean;
  shadowColors?: [string, string];
  color?: string;
  fontSize?: number | string;
  fontWeight?: number | string;
  enableOnHover?: boolean;
  className?: string;
}

declare const GlitchText: React.FC<GlitchTextProps>;
export default GlitchText;
