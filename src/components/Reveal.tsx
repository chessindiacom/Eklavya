import { useEffect, useRef, useState, type ReactNode } from 'react';

type RevealDirection = 'up' | 'left' | 'right' | 'scale';

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delayMs?: number;
  className?: string;
}

/**
 * Smooth scroll-triggered entrance animation with a guaranteed safety timer
 * so content is never stuck hidden on browsers without IntersectionObserver.
 */
export function Reveal({
  children,
  direction = 'up',
  delayMs = 0,
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);

    // Fallback safety timer guarantees visibility even if scrolling jumps past
    const safety = window.setTimeout(() => {
      setVisible(true);
    }, 900 + delayMs);

    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
    };
  }, [delayMs]);

  const hiddenClass =
    direction === 'left'
      ? 'opacity-0 translate-x-6'
      : direction === 'right'
        ? 'opacity-0 -translate-x-6'
        : direction === 'scale'
          ? 'opacity-0 scale-[0.97]'
          : 'opacity-0 translate-y-6';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delayMs}ms` : '0ms' }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        visible ? 'opacity-100 translate-x-0 translate-y-0 scale-100' : hiddenClass
      } ${className}`}
    >
      {children}
    </div>
  );
}
