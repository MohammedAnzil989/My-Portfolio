import { ReactNode, CSSProperties } from 'react';

export interface ImageTrailProps {
  skillImage?: string;
  activeSkill?: string;
  size?: number | string;
  aspectRatio?: number;
  radius?: number | string;
  threshold?: number;
  lifetime?: number;
  appearScale?: number;
  exitScale?: number;
  rotation?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

export interface ImageTrailHandle {
  spawnAt: (x: number, y: number) => void;
  clear: () => void;
}

declare const ImageTrail: import('react').ForwardRefExoticComponent<
  ImageTrailProps & import('react').RefAttributes<ImageTrailHandle>
>;

export default ImageTrail;
