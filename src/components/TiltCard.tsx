import { type MouseEvent, type ReactNode, useState } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

export function TiltCard({ children, className = '' }: TiltCardProps) {
  const [style, setStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    glareX: 50,
    glareY: 50,
    hovering: false,
  });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 14;
    const rotateX = (0.5 - y) * 14;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) scale3d(1.02, 1.02, 1.02)`,
      glareX: Math.round(x * 100),
      glareY: Math.round(y * 100),
      hovering: true,
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      glareX: 50,
      glareY: 50,
      hovering: false,
    });
  };

  return (
    <div
      className={`tilt-card ${className}`}
      style={{ transform: style.transform }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div
        className="tilt-glare"
        style={{
          opacity: style.hovering ? 0.22 : 0,
          background: `radial-gradient(circle at ${style.glareX}% ${style.glareY}%, rgba(94, 234, 212, 0.45), transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
}
