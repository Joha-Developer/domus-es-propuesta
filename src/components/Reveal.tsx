import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  scale?: boolean;
  className?: string;
}

function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  if (!('IntersectionObserver' in window)) return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 28,
  scale = true,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => getPrefersReducedMotion());
  const [isVisible, setIsVisible] = useState<boolean>(() => getPrefersReducedMotion());
  const [isSettled, setIsSettled] = useState<boolean>(() => getPrefersReducedMotion());

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setReducedMotion(true);
        setIsVisible(true);
        setIsSettled(true);
      } else {
        setReducedMotion(false);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (isVisible || reducedMotion) return;

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -48px 0px',
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [isVisible, reducedMotion]);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const useCustomY = y !== 28;
  const hiddenTransformClasses = `${useCustomY ? '' : 'translate-y-7'} ${
    scale ? 'scale-[0.97]' : ''
  }`;
  const customTransform = useCustomY
    ? isVisible
      ? `translate3d(0, 0, 0) scale(1)`
      : `translate3d(0, ${y}px, 0) scale(${scale ? 0.97 : 1})`
    : undefined;

  return (
    <div
      ref={ref}
      onTransitionEnd={(e) => {
        if (
          isVisible &&
          e.target === e.currentTarget &&
          (e.propertyName === 'transform' || e.propertyName === 'opacity')
        ) {
          setIsSettled(true);
        }
      }}
      className={`transition-[opacity,transform] duration-[750ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isVisible
          ? 'opacity-100 translate-y-0 scale-100'
          : `opacity-0 ${hiddenTransformClasses}`
      } ${className}`}
      style={{
        ...(customTransform ? { transform: customTransform } : {}),
        transitionDelay: `${delay}ms`,
        willChange: isSettled ? 'auto' : 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
};
