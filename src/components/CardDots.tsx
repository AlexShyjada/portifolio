'use client';

import { useEffect, useRef } from 'react';
import { cardDots } from '@/lib/card-dots';

export function CardDots() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => cardDots(ref.current!), []);
  return <canvas className="perks__dots" ref={ref} aria-hidden="true" />;
}
