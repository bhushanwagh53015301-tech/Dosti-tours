import { useState, useEffect, useRef } from 'react';

export function useNavScroll(threshold = 80) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handler = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > threshold);
      setIsVisible(currentY < lastScrollY.current || currentY < threshold);
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, [threshold]);

  return { isScrolled, isVisible };
}
