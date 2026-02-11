import { useEffect, useRef } from 'react';

interface OrbitItem {
  icon: string;
  size: number;
  orbitRadius: number;
  speed: number;
  startAngle: number;
}

const orbitItems: OrbitItem[] = [
  { icon: '💻', size: 40, orbitRadius: 120, speed: 0.3, startAngle: 0 },
  { icon: '📊', size: 35, orbitRadius: 120, speed: 0.3, startAngle: 120 },
  { icon: '🤖', size: 38, orbitRadius: 120, speed: 0.3, startAngle: 240 },
  { icon: '⚡', size: 32, orbitRadius: 180, speed: 0.2, startAngle: 60 },
  { icon: '🎯', size: 36, orbitRadius: 180, speed: 0.2, startAngle: 180 },
  { icon: '🚀', size: 34, orbitRadius: 180, speed: 0.2, startAngle: 300 },
];

export function OrbitAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const anglesRef = useRef(orbitItems.map(item => item.startAngle));

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = container.querySelectorAll('.orbit-item');
    
    const animate = () => {
      items.forEach((item, index) => {
        const orbitItem = orbitItems[index];
        anglesRef.current[index] += orbitItem.speed;
        
        const angleRad = (anglesRef.current[index] * Math.PI) / 180;
        const x = Math.cos(angleRad) * orbitItem.orbitRadius;
        const y = Math.sin(angleRad) * orbitItem.orbitRadius;
        
        (item as HTMLElement).style.transform = `translate(${x}px, ${y}px)`;
      });
      
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-[400px] h-[400px] flex items-center justify-center">
      {/* Outer orbit ring */}
      <div className="orbit w-[360px] h-[360px]" />
      
      {/* Inner orbit ring */}
      <div className="orbit w-[240px] h-[240px]" />
      
      {/* Center glow */}
      <div className="absolute w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 animate-pulse-glow" />
      
      {/* Center icon */}
      <div className="absolute text-4xl">👩‍💻</div>
      
      {/* Orbiting items */}
      {orbitItems.map((item, index) => (
        <div
          key={index}
          className="orbit-item absolute flex items-center justify-center rounded-full glass-strong"
          style={{
            width: item.size,
            height: item.size,
            fontSize: item.size * 0.5,
          }}
        >
          {item.icon}
        </div>
      ))}
    </div>
  );
}
