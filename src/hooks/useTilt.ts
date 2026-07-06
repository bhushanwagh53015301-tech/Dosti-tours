import { useRef, useCallback } from 'react';

interface TiltOptions {
  maxTilt?: number;
  scale?: number;
  perspective?: number;
}

export function useTilt({ maxTilt = 6, scale = 1.02, perspective = 1000 }: TiltOptions = {}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el) return;
      // Disable on touch devices
      if (window.matchMedia('(hover: none)').matches) return;

      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const tiltX = (y - 0.5) * maxTilt * -1;
      const tiltY = (x - 0.5) * maxTilt;
      el.style.transform = `perspective(${perspective}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${scale})`;
      el.style.transition = 'transform 0.1s ease-out';
    },
    [maxTilt, scale, perspective]
  );

  const handleMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale(1)`;
    el.style.transition = 'transform 0.4s ease-out';
  }, [perspective]);

  return { ref, handleMouseMove, handleMouseLeave };
}
