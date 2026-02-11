import { useRef, useState, useEffect, useCallback } from 'react';

interface JoystickProps {
  onMove: (direction: { x: number; y: number }) => void;
  onRelease: () => void;
}

export function Joystick({ onMove, onRelease }: JoystickProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const touchIdRef = useRef<number | null>(null);
  const lastDirectionRef = useRef({ x: 0, y: 0 });

  const maxDistance = 35;

  const handleStart = useCallback((clientX: number, clientY: number, touchId?: number) => {
    if (touchId !== undefined) {
      touchIdRef.current = touchId;
    }
    setIsDragging(true);
    handleMove(clientX, clientY);
  }, []);

  const handleMove = useCallback((clientX: number, clientY: number) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    let deltaX = clientX - centerX;
    let deltaY = clientY - centerY;

    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    if (distance > maxDistance) {
      const ratio = maxDistance / distance;
      deltaX *= ratio;
      deltaY *= ratio;
    }

    setPosition({ x: deltaX, y: deltaY });

    // Normalize for game movement (-1 to 1)
    const normalizedX = deltaX / maxDistance;
    const normalizedY = deltaY / maxDistance;

    // Only trigger if direction changed significantly
    if (Math.abs(normalizedX - lastDirectionRef.current.x) > 0.1 ||
        Math.abs(normalizedY - lastDirectionRef.current.y) > 0.1) {
      lastDirectionRef.current = { x: normalizedX, y: normalizedY };
      onMove({ x: normalizedX, y: normalizedY });
    }
  }, [onMove]);

  const handleEnd = useCallback(() => {
    setIsDragging(false);
    setPosition({ x: 0, y: 0 });
    touchIdRef.current = null;
    lastDirectionRef.current = { x: 0, y: 0 };
    onRelease();
  }, [onRelease]);

  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.changedTouches[0];
      if (containerRef.current?.contains(touch.target as Node)) {
        e.preventDefault();
        handleStart(touch.clientX, touch.clientY, touch.identifier);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging || touchIdRef.current === null) return;
      
      const touch = Array.from(e.changedTouches).find(
        t => t.identifier === touchIdRef.current
      );
      
      if (touch) {
        e.preventDefault();
        handleMove(touch.clientX, touch.clientY);
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const touch = Array.from(e.changedTouches).find(
        t => t.identifier === touchIdRef.current
      );
      
      if (touch) {
        handleEnd();
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (containerRef.current?.contains(e.target as Node)) {
        e.preventDefault();
        handleStart(e.clientX, e.clientY);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        e.preventDefault();
        handleMove(e.clientX, e.clientY);
      }
    };

    const handleMouseUp = () => {
      if (isDragging) {
        handleEnd();
      }
    };

    document.addEventListener('touchstart', handleTouchStart, { passive: false });
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, handleStart, handleMove, handleEnd]);

  return (
    <div 
      ref={containerRef}
      className="fixed bottom-6 left-6 w-24 h-24 rounded-full z-50 select-none"
      style={{
        background: 'rgba(0, 0, 0, 0.6)',
        border: '2px solid rgba(255, 255, 255, 0.2)',
        backdropFilter: 'blur(10px)',
        touchAction: 'none',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
      }}
    >
      {/* Center marker */}
      <div 
        className="absolute top-1/2 left-1/2 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'rgba(255, 255, 255, 0.3)' }}
      />
      
      {/* Direction indicators */}
      <div className="absolute top-1.5 left-1/2 -translate-x-1/2 text-white/20 text-[10px]">▲</div>
      <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 text-white/20 text-[10px]">▼</div>
      <div className="absolute left-1.5 top-1/2 -translate-y-1/2 text-white/20 text-[10px]">◀</div>
      <div className="absolute right-1.5 top-1/2 -translate-y-1/2 text-white/20 text-[10px]">▶</div>
      
      {/* Knob */}
      <div
        className="absolute top-1/2 left-1/2 w-9 h-9 rounded-full cursor-grab active:cursor-grabbing"
        style={{
          background: isDragging 
            ? 'linear-gradient(135deg, rgba(251, 191, 36, 0.95), rgba(245, 158, 11, 1))'
            : 'linear-gradient(135deg, rgba(34, 197, 94, 0.9), rgba(22, 163, 74, 1))',
          border: '2px solid rgba(255, 255, 255, 0.4)',
          boxShadow: isDragging
            ? '0 4px 20px rgba(251, 191, 36, 0.6)'
            : '0 4px 20px rgba(34, 197, 94, 0.5)',
          transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px))`,
          transition: isDragging ? 'none' : 'transform 0.15s ease-out, background 0.2s, box-shadow 0.2s',
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center text-white/90 text-sm">
          {isDragging ? '👆' : '🎮'}
        </div>
      </div>
    </div>
  );
}
