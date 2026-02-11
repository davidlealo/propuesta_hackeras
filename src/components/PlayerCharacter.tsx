import { useEffect, useState, useRef } from 'react';

interface PlayerCharacterProps {
  x: number;
  y: number;
  isMoving: boolean;
  direction: 'up' | 'down' | 'left' | 'right';
}

export function PlayerCharacter({ x, y, isMoving, direction }: PlayerCharacterProps) {
  const [walkCycle, setWalkCycle] = useState(0);
  const [dustParticles, setDustParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const particleIdRef = useRef(0);

  // Walking animation cycle
  useEffect(() => {
    if (!isMoving) {
      setWalkCycle(0);
      return;
    }

    const interval = setInterval(() => {
      setWalkCycle(prev => (prev + 1) % 4);
      
      // Add dust particles when walking
      if (Math.random() > 0.5) {
        const newParticle = {
          id: particleIdRef.current++,
          x: (Math.random() - 0.5) * 20,
          y: (Math.random() - 0.5) * 10 + 15,
        };
        setDustParticles(prev => [...prev.slice(-4), newParticle]);
        
        // Remove particle after animation
        setTimeout(() => {
          setDustParticles(prev => prev.filter(p => p.id !== newParticle.id));
        }, 600);
      }
    }, 150);

    return () => clearInterval(interval);
  }, [isMoving]);

  // Get rotation based on direction
  const getRotation = () => {
    switch (direction) {
      case 'left': return 'scaleX(-1)';
      case 'right': return 'scaleX(1)';
      case 'up': return 'scaleX(1)';
      case 'down': return 'scaleX(1)';
      default: return 'scaleX(1)';
    }
  };

  // Get bounce animation offset
  const getBounceOffset = () => {
    if (!isMoving) return 0;
    return walkCycle % 2 === 0 ? -3 : 0;
  };

  return (
    <div
      className="absolute z-50"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-50%, -80%)`,
        transition: 'left 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), top 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
    >
      {/* Glow effect */}
      <div 
        className="absolute inset-0 -m-6 rounded-full animate-pulse-glow"
        style={{
          background: 'radial-gradient(circle, rgba(251, 191, 36, 0.3) 0%, transparent 70%)',
        }}
      />
      
      {/* Shadow */}
      <div 
        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-3 bg-black/30 rounded-full"
        style={{
          transform: `translateX(-50%) scale(${isMoving ? 0.8 : 1})`,
          transition: 'transform 0.15s ease',
        }}
      />
      
      {/* Dust particles */}
      {dustParticles.map((particle) => (
        <div
          key={particle.id}
          className="absolute pointer-events-none"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            animation: 'dust-fade 0.6s ease-out forwards',
          }}
        >
          <span className="text-xs opacity-60">💨</span>
        </div>
      ))}
      
      {/* Character */}
      <div
        className="relative text-4xl md:text-5xl filter drop-shadow-lg"
        style={{
          transform: `${getRotation()} translateY(${getBounceOffset()}px)`,
          transition: 'transform 0.1s ease-out',
        }}
      >
        {/* Walking animation using CSS */}
        <div 
          className={`${isMoving ? 'animate-walk' : ''}`}
          style={{
            display: 'inline-block',
          }}
        >
          👩‍💻
        </div>
        
        {/* Direction indicator arrow */}
        {isMoving && (
          <div 
            className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs animate-bounce"
            style={{
              opacity: 0.7,
            }}
          >
            {direction === 'up' && '▲'}
            {direction === 'down' && '▼'}
            {direction === 'left' && '◀'}
            {direction === 'right' && '▶'}
          </div>
        )}
      </div>
      
      {/* Name tag */}
      <div 
        className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap"
      >
        <span className="px-2 py-0.5 text-xs bg-black/60 text-amber-400 rounded-full border border-amber-400/30">
          Tú
        </span>
      </div>
    </div>
  );
}
