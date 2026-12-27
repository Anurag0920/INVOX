import React from 'react';

interface PageTransitionProps {
  routeKey: string;
  children: React.ReactNode;
}

/**
 * Renders route views immediately at full opacity with zero blocking transitions
 * or transform shifts that can hide sections during navigation.
 */
export function PageTransition({ children }: PageTransitionProps) {
  return <div className="min-h-full">{children}</div>;
}
