import { useRef, useState, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  spotlightColor?: string;
}

/**
 * Interactive 3D perspective tilt card with pointer-tracking cobalt specular sheen.
 * Compositor-only transform, resets smoothly on pointer leave.
 */
export function SpotlightCard({
  children,
  className = '',
  maxTilt = 4,
  spotlightColor = 'rgba(29, 78, 216, 0.09)',
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  const [spot, setSpot] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotY = (px - 0.5) * maxTilt * 2;
    const rotX = (0.5 - py) * maxTilt * 2;

    setTransform(`perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`);
    setSpot({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg)');
    setSpot((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transform,
        transition:
          spot.opacity === 1
            ? 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`relative will-change-transform ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
        style={{
          opacity: spot.opacity,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, ${spotlightColor}, transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}
