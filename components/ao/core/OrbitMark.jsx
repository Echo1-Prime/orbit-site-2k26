import React from 'react';
import SiteOrbitMark from '@/components/OrbitMark/OrbitMark';

/**
 * The Agent Orbit brand mark. One mark everywhere: the Solar Orange orbital used in the
 * site header (three energy nodes on nested rings around a glowing core). This wraps the
 * shared SVG component so the launcher, concierge, hero bands and header never drift apart.
 * Reduced motion freezes it. Legacy canvas props (pulseOnClick, hoverBoost, scriptSrc) are
 * accepted and ignored so existing call sites keep working.
 */
export function OrbitMark({
  size = 108,
  animate = true,
  pulseOnClick, // eslint-disable-line no-unused-vars
  hoverBoost, // eslint-disable-line no-unused-vars
  scriptSrc, // eslint-disable-line no-unused-vars
  className = '',
  style,
  ...rest
}) {
  return (
    <SiteOrbitMark
      size={size}
      reduced={animate ? undefined : true}
      className={`ao-mark${className ? ' ' + className : ''}`}
      style={style}
      aria-label="Agent Orbit"
      {...rest}
    />
  );
}
