import { ElementType, ReactNode, CSSProperties, ComponentPropsWithoutRef } from 'react';

export interface StarBorderBaseProps {
  as?: ElementType;
  children?: ReactNode;
  color?: string;
  trailColor?: string;
  duration?: number;
  direction?: 'clockwise' | 'counterclockwise';
  stars?: number;
  trailLength?: number;
  thickness?: number;
  radius?: number;
  glow?: number;
  sparkle?: boolean;
  hover?: 'lap' | 'brighten' | 'reveal' | 'none';
  clickPulse?: boolean;
  theme?: 'dark' | 'light';
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
  className?: string;
  style?: CSSProperties;
}

export type StarBorderProps<T extends ElementType = 'button'> = StarBorderBaseProps &
  Omit<ComponentPropsWithoutRef<T>, keyof StarBorderBaseProps>;

declare function StarBorder<T extends ElementType = 'button'>(props: StarBorderProps<T>): React.JSX.Element;

export default StarBorder;
