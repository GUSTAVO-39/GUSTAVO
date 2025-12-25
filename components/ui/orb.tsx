'use client';

import React, { useRef, useEffect } from 'react';

interface OrbProps {
  hoverIntensity?: number;
  rotateOnHover?: boolean;
  hue?: number;
  forceHoverState?: boolean;
}

const Orb: React.FC<OrbProps> = ({
  hoverIntensity = 0.5,
  rotateOnHover = true,
  hue = 200,
  forceHoverState = false,
}) => {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const orb = orbRef.current;
    if (!orb) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!rotateOnHover && !forceHoverState) return;

      const rect = orb.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * hoverIntensity * 20;
      const rotateY = ((x - centerX) / centerX) * hoverIntensity * -20;

      orb.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleMouseLeave = () => {
      if (orb && !forceHoverState) {
        orb.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      }
    };

    orb.addEventListener('mousemove', handleMouseMove);
    orb.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      orb.removeEventListener('mousemove', handleMouseMove);
      orb.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [hoverIntensity, rotateOnHover, forceHoverState]);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div
        ref={orbRef}
        className="relative transition-transform duration-300 ease-out"
        style={{
          width: '100%',
          height: '100%',
          maxWidth: '600px',
          maxHeight: '600px',
        }}
      >
        {/* Outer glow */}
        <div
          className="absolute inset-0 rounded-full blur-3xl opacity-50"
          style={{
            background: `radial-gradient(circle, hsla(${hue}, 100%, 60%, 0.4) 0%, transparent 70%)`,
          }}
        />

        {/* Main orb */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(circle at 30% 30%, 
              hsla(${hue}, 100%, 80%, 1) 0%, 
              hsla(${hue + 20}, 100%, 60%, 0.8) 30%, 
              hsla(${hue}, 80%, 40%, 0.6) 60%, 
              hsla(${hue - 20}, 60%, 20%, 0.4) 100%)`,
            boxShadow: `
              inset 0 0 100px hsla(${hue}, 100%, 90%, 0.3),
              inset 0 0 50px hsla(${hue}, 100%, 70%, 0.5),
              0 0 150px hsla(${hue}, 100%, 60%, 0.4),
              0 0 50px hsla(${hue}, 100%, 50%, 0.6)
            `,
          }}
        />

        {/* Highlight */}
        <div
          className="absolute rounded-full"
          style={{
            top: '15%',
            left: '25%',
            width: '35%',
            height: '35%',
            background: `radial-gradient(circle, hsla(${hue}, 100%, 95%, 0.8) 0%, transparent 70%)`,
            filter: 'blur(20px)',
          }}
        />

        {/* Secondary highlight */}
        <div
          className="absolute rounded-full"
          style={{
            bottom: '20%',
            right: '20%',
            width: '25%',
            height: '25%',
            background: `radial-gradient(circle, hsla(${hue + 40}, 100%, 80%, 0.5) 0%, transparent 70%)`,
            filter: 'blur(15px)',
          }}
        />
      </div>
    </div>
  );
};

export default Orb;
