import * as React from 'react';

/**
 * The Agent Orbit brand mark. The Solar Orange orbital from the site header: three
 * energy nodes orbiting a glowing core on nested rings. One mark, rendered as SVG.
 * @startingPoint section="Brand" subtitle="The orbital brand mark at hero, panel and nav scale" viewport="700x300"
 */
export interface OrbitMarkProps extends React.SVGAttributes<SVGSVGElement> {
  /** Rendered px (always square). @default 108 */
  size?: number;
  /** Run the orbit animation. `false` paints a still frame. `prefers-reduced-motion` forces this. @default true */
  animate?: boolean;
  /** Legacy canvas prop. Accepted and ignored. */
  pulseOnClick?: boolean;
  /** Legacy canvas prop. Accepted and ignored. */
  hoverBoost?: boolean;
  /** Legacy canvas prop. Accepted and ignored. */
  scriptSrc?: string;
  className?: string;
}

export declare function OrbitMark(props: OrbitMarkProps): JSX.Element;
