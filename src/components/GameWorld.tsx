import { useState, useEffect, useRef } from 'react';
import { Joystick } from './Joystick';
import { PlayerCharacter } from './PlayerCharacter';
import { 
  BookOpen, 
  Target, 
  Sparkles
} from 'lucide-react';

// Location definitions
const locations = [
  { 
    id: 'welcome', 
    name: 'Inicio', 
    icon: '🏠', 
    x: 50, 
    y: 88,
    description: 'Bienvenida al programa'
  },
  { 
    id: 'context', 
    name: 'Tu Camino', 
    icon: '🛤️', 
    x: 50, 
    y: 72,
    description: 'El recorrido Hackeras'
  },
  { 
    id: 'module1', 
    name: 'Módulo 1', 
    icon: '🌱', 
    x: 20, 
    y: 55,
    description: 'Fundamentos de Programación'
  },
  { 
    id: 'module2', 
    name: 'Módulo 2', 
    icon: '🌿', 
    x: 50, 
    y: 40,
    description: 'Estructuras de Control'
  },
  { 
    id: 'module3', 
    name: 'Módulo 3', 
    icon: '🌳', 
    x: 80, 
    y: 25,
    description: 'Análisis de Datos'
  },
  { 
    id: 'project', 
    name: 'Proyecto Final', 
    icon: '⭐', 
    x: 50, 
    y: 10,
    description: 'Tu dashboard interactivo'
  },
];

// Content components for each location
function WelcomeContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-4xl animate-bounce-gentle">👋</span>
        <h2 className="text-2xl md:text-3xl font-game font-bold text-amber-400">
          ¡Hola, futura programadora!
        </h2>
      </div>
      
      <div className="game-card">
        <p className="text-white/90 leading-relaxed mb-4">
          Bienvenida a tu <strong className="text-green-400">próxima aventura</strong>. Has llegado hasta aquí 
          después de un largo camino: dominaste la tecnología básica, fortaleciste tus habilidades 
          lógico-matemáticas y desarrollaste tus soft skills.
        </p>
        <p className="text-white/80 leading-relaxed">
          Ahora es momento de dar el siguiente paso: <strong className="text-amber-400">aprender a programar</strong>. 
          Este curso de Introducción a la Programación es tu puerta de entrada al mundo del código, 
          donde podrás crear soluciones reales y transformar tu futuro profesional.
        </p>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="game-card text-center p-4 hover:scale-105 transition-transform">
          <div className="text-3xl mb-2 animate-float">📚</div>
          <div className="text-2xl font-bold text-green-400">40</div>
          <div className="text-white/60 text-sm">clases</div>
        </div>
        <div className="game-card text-center p-4 hover:scale-105 transition-transform">
          <div className="text-3xl mb-2 animate-float" style={{ animationDelay: '0.5s' }}>⏱️</div>
          <div className="text-2xl font-bold text-amber-400">160</div>
          <div className="text-white/60 text-sm">horas</div>
        </div>
        <div className="game-card text-center p-4 hover:scale-105 transition-transform">
          <div className="text-3xl mb-2 animate-float" style={{ animationDelay: '1s' }}>🎯</div>
          <div className="text-2xl font-bold text-purple-400">3</div>
          <div className="text-white/60 text-sm">módulos</div>
        </div>
      </div>
      
      <div className="flex items-center gap-2 text-white/50 text-sm animate-pulse">
        <Sparkles className="w-4 h-4" />
        <span>Usa las flechas o el joystick para explorar el mapa</span>
      </div>
    </div>
  );
}

function ContextContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-4xl animate-bounce-gentle">🛤️</span>
        <h2 className="text-2xl md:text-3xl font-game font-bold text-amber-400">
          Tu Camino como Hackera
        </h2>
      </div>
      
      <div className="game-card">
        <p className="text-white/90 leading-relaxed mb-6">
          Has recorrido un largo camino para llegar hasta aquí. Cada etapa del programa 
          <strong className="text-pink-400"> Hackeras </strong> 
          ha sido un escalón que te prepara para este momento:
        </p>
        
        <div className="space-y-4">
          {[
            { icon: '💻', title: 'Introducción a la Tecnología', desc: 'Dominaste las herramientas digitales esenciales', status: 'completed', color: 'blue' },
            { icon: '🧮', title: 'Habilidades Lógico-Matemáticas', desc: 'Desarrollaste tu pensamiento analítico', status: 'completed', color: 'purple' },
            { icon: '💪', title: 'Soft Skills', desc: 'Fortaleciste tus habilidades personales y profesionales', status: 'completed', color: 'pink' },
            { icon: '🚀', title: 'Introducción a la Programación', desc: '¡Tu próximo desafío! Aprende Python y análisis de datos', status: 'next', color: 'amber' },
          ].map((item, i) => (
            <div 
              key={i} 
              className={`flex items-start gap-4 p-4 rounded-xl border transition-all hover:scale-[1.02] ${
                item.status === 'next' 
                  ? 'bg-amber-500/10 border-amber-400/50' 
                  : 'bg-white/5 border-white/10'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg bg-${item.color}-500/30 flex items-center justify-center text-xl flex-shrink-0`}>
                {item.icon}
              </div>
              <div className="flex-1">
                <h4 className={`font-semibold mb-1 ${item.status === 'next' ? 'text-amber-400' : 'text-white'}`}>
                  {item.title}
                </h4>
                <p className="text-white/60 text-sm">{item.desc}</p>
                <span className={`inline-block mt-2 px-2 py-0.5 rounded text-xs ${
                  item.status === 'next' 
                    ? 'bg-amber-500/30 text-amber-400 animate-pulse' 
                    : 'bg-green-500/30 text-green-400'
                }`}>
                  {item.status === 'next' ? '→ Próximo paso' : '✓ Completado'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Module1Content() {
  const classes = [
    { range: '1-2', topic: 'Excel y conceptos de pensamiento computacional' },
    { range: '3-4', topic: 'Google Colab y variables en Python' },
    { range: '5-6', topic: 'Operaciones básicas' },
    { range: '7-8', topic: 'Funciones built-in de Python' },
    { range: '9-10', topic: 'Creación de funciones personalizadas' },
    { range: '11-12', topic: '🎯 Proyecto: Calculadora en Python' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-4xl animate-bounce-gentle">🌱</span>
        <div>
          <h2 className="text-2xl md:text-3xl font-game font-bold text-green-400">
            Módulo 1
          </h2>
          <p className="text-white/60">Fundamentos de Programación</p>
        </div>
      </div>
      
      <div className="game-card">
        <div className="flex items-center gap-2 mb-4">
          <Target className="w-5 h-5 text-amber-400" />
          <h3 className="font-semibold text-white">Objetivo</h3>
        </div>
        <p className="text-white/80 mb-6">
          Comprender elementos básicos de la lógica del pensamiento computacional 
          y dar tus primeros pasos en Python.
        </p>
        
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5 text-green-400" />
          <h3 className="font-semibold text-white">Contenidos (12 clases)</h3>
        </div>
        
        <div className="grid gap-3">
          {classes.map((item, i) => (
            <div 
              key={i} 
              className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all hover:translate-x-1"
            >
              <span className="w-12 h-7 rounded bg-green-500/30 flex items-center justify-center text-xs font-bold text-green-400">
                {item.range}
              </span>
              <span className="text-white/80 text-sm">{item.topic}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="game-card border-amber-400/30 hover:border-amber-400/60 transition-all">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-2xl animate-pulse-glow">
            🧮
          </div>
          <div>
            <h4 className="font-semibold text-amber-400">Proyecto Final</h4>
            <p className="text-white/70 text-sm">Crea una calculadora funcional en Python</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Module2Content() {
  const classes = [
    { range: '13-14', topic: 'Algoritmos y diagramas de flujo' },
    { range: '15-16', topic: 'Programación secuencial' },
    { range: '17-18', topic: 'Operadores de comparación' },
    { range: '19-20', topic: 'Operadores lógicos' },
    { range: '21-22', topic: 'Condicionales: if, else, elif' },
    { range: '23-24', topic: 'Operador ternario y match-case' },
    { range: '25-26', topic: 'Bucles: for y while' },
    { range: '27-28', topic: 'Introducción a Gradio' },
    { range: '29-30', topic: '🎯 Proyecto: Cajero automático con Gradio' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-4xl animate-bounce-gentle">🌿</span>
        <div>
          <h2 className="text-2xl md:text-3xl font-game font-bold text-green-400">
            Módulo 2
          </h2>
          <p className="text-white/60">Estructuras de Control</p>
        </div>
      </div>
      
      <div className="game-card">
        <div className="flex items-center gap-2 mb-4">
          <Target className="w-5 h-5 text-amber-400" />
          <h3 className="font-semibold text-white">Objetivo</h3>
        </div>
        <p className="text-white/80 mb-6">
          Comprender y aplicar el uso de distintas estructuras de programación en Python, 
          creando prototipos visuales interactivos.
        </p>
        
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5 text-purple-400" />
          <h3 className="font-semibold text-white">Contenidos (18 clases)</h3>
        </div>
        
        <div className="grid gap-2 max-h-64 overflow-y-auto pr-2 scrollbar-thin">
          {classes.map((item, i) => (
            <div 
              key={i} 
              className="flex items-center gap-3 p-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all hover:translate-x-1"
            >
              <span className="w-12 h-6 rounded bg-purple-500/30 flex items-center justify-center text-xs font-bold text-purple-400">
                {item.range}
              </span>
              <span className="text-white/80 text-sm">{item.topic}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="game-card border-purple-400/30 hover:border-purple-400/60 transition-all">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-2xl animate-pulse-glow">
            💳
          </div>
          <div>
            <h4 className="font-semibold text-purple-400">Proyecto Final</h4>
            <p className="text-white/70 text-sm">Cajero automático con interfaz visual en Gradio</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Module3Content() {
  const classes = [
    { range: '31-32', topic: 'Librerías en Python: conceptos y usos' },
    { range: '33-34', topic: 'Pandas, NumPy y Matplotlib' },
    { range: '35-36', topic: 'Análisis exploratorio de datos' },
    { range: '37-40', topic: '🎯 Proyecto: Dashboard interactivo' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-4xl animate-bounce-gentle">🌳</span>
        <div>
          <h2 className="text-2xl md:text-3xl font-game font-bold text-green-400">
            Módulo 3
          </h2>
          <p className="text-white/60">Análisis de Datos</p>
        </div>
      </div>
      
      <div className="game-card">
        <div className="flex items-center gap-2 mb-4">
          <Target className="w-5 h-5 text-amber-400" />
          <h3 className="font-semibold text-white">Objetivo</h3>
        </div>
        <p className="text-white/80 mb-6">
          Comprender, aplicar y evaluar información usando librerías profesionales 
          de análisis de datos en Python.
        </p>
        
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5 text-cyan-400" />
          <h3 className="font-semibold text-white">Contenidos (10 clases)</h3>
        </div>
        
        <div className="grid gap-3">
          {classes.map((item, i) => (
            <div 
              key={i} 
              className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all hover:translate-x-1"
            >
              <span className="w-12 h-7 rounded bg-cyan-500/30 flex items-center justify-center text-xs font-bold text-cyan-400">
                {item.range}
              </span>
              <span className="text-white/80 text-sm">{item.topic}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="game-card border-cyan-400/30 hover:border-cyan-400/60 transition-all">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-2xl animate-pulse-glow">
            📊
          </div>
          <div>
            <h4 className="font-semibold text-cyan-400">Proyecto Final</h4>
            <p className="text-white/70 text-sm">Dashboard interactivo con Gradio, Pandas, NumPy y Matplotlib</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-4xl animate-bounce-gentle">⭐</span>
        <h2 className="text-2xl md:text-3xl font-game font-bold text-amber-400">
          Proyecto Final
        </h2>
      </div>
      
      <div className="game-card text-center py-8 relative overflow-hidden">
        {/* Celebration particles */}
        <div className="absolute inset-0 pointer-events-none">
          {['🎉', '✨', '🎊', '💫', '🌟'].map((emoji, i) => (
            <span
              key={i}
              className="absolute text-2xl animate-float"
              style={{
                left: `${15 + i * 18}%`,
                top: `${20 + (i % 2) * 40}%`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: `${3 + i * 0.5}s`,
              }}
            >
              {emoji}
            </span>
          ))}
        </div>
        
        <div className="text-6xl mb-4 animate-bounce-gentle">🏆</div>
        <h3 className="text-xl font-bold text-white mb-3">
          ¡Felicitaciones por completar el recorrido!
        </h3>
        <p className="text-white/70 max-w-md mx-auto mb-6">
          Al finalizar los 3 módulos, habrás creado tu propio 
          <strong className="text-cyan-400"> dashboard interactivo</strong> usando:
        </p>
        
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Gradio'].map((tech) => (
            <span 
              key={tech}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-green-500/30 to-cyan-500/30 border border-green-400/30 text-green-400 text-sm font-medium hover:scale-110 transition-transform"
            >
              {tech}
            </span>
          ))}
        </div>
        
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-400/30">
          <p className="text-amber-400 font-medium animate-pulse">
            🎉 Tendrás un proyecto real para tu portafolio profesional
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="game-card text-center p-4 hover:scale-105 transition-transform">
          <div className="text-3xl mb-2 animate-float">📚</div>
          <div className="text-xl font-bold text-white">40</div>
          <div className="text-white/60 text-sm">clases en total</div>
        </div>
        <div className="game-card text-center p-4 hover:scale-105 transition-transform">
          <div className="text-3xl mb-2 animate-float" style={{ animationDelay: '0.5s' }}>⏱️</div>
          <div className="text-xl font-bold text-white">160</div>
          <div className="text-white/60 text-sm">horas de aprendizaje</div>
        </div>
      </div>
    </div>
  );
}

export function GameWorld() {
  const [currentLocation, setCurrentLocation] = useState(0);
  const [playerPos, setPlayerPos] = useState({ x: 50, y: 88 });
  const [visited, setVisited] = useState<Set<number>>(new Set([0]));
  const [showHint, setShowHint] = useState(true);
  const [isMoving, setIsMoving] = useState(false);
  const [direction, setDirection] = useState<'up' | 'down' | 'left' | 'right'>('up');
  const moveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const currentLocationRef = useRef(currentLocation);
  const isMovingRef = useRef(isMoving);

  // Keep refs in sync with state
  useEffect(() => {
    currentLocationRef.current = currentLocation;
  }, [currentLocation]);

  useEffect(() => {
    isMovingRef.current = isMoving;
  }, [isMoving]);

  // Function to move to a specific location
  const moveToLocation = (targetIndex: number) => {
    if (targetIndex === currentLocationRef.current || isMovingRef.current) return;
    if (targetIndex < 0 || targetIndex >= locations.length) return;
    
    const currentLoc = locations[currentLocationRef.current];
    const targetLoc = locations[targetIndex];
    
    // Determine direction
    if (targetLoc.y < currentLoc.y) setDirection('up');
    else if (targetLoc.y > currentLoc.y) setDirection('down');
    else if (targetLoc.x < currentLoc.x) setDirection('left');
    else setDirection('right');
    
    setIsMoving(true);
    setShowHint(false);
    
    // Update player position
    setPlayerPos({ x: targetLoc.x, y: targetLoc.y });
    
    // Update location immediately
    setCurrentLocation(targetIndex);
    setVisited(prev => new Set([...prev, targetIndex]));
    
    // Stop moving after animation
    if (moveTimeoutRef.current) {
      clearTimeout(moveTimeoutRef.current);
    }
    moveTimeoutRef.current = setTimeout(() => {
      setIsMoving(false);
    }, 400);
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key;
      
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', 'W', 'A', 'S', 'D'].includes(key)) {
        e.preventDefault();
        
        let newIndex = currentLocation;
        
        switch (key) {
          case 'ArrowUp':
          case 'w':
          case 'W':
            // Move to previous location in the path
            if (currentLocation > 0) newIndex = currentLocation - 1;
            break;
          case 'ArrowDown':
          case 's':
          case 'S':
            // Move to next location in the path
            if (currentLocation < locations.length - 1) newIndex = currentLocation + 1;
            break;
          case 'ArrowLeft':
          case 'a':
          case 'A':
            // Find location to the left with similar Y
            const leftLoc = locations.findIndex((loc, i) => 
              i !== currentLocation && loc.x < locations[currentLocation].x && Math.abs(loc.y - locations[currentLocation].y) < 25
            );
            if (leftLoc !== -1) newIndex = leftLoc;
            break;
          case 'ArrowRight':
          case 'd':
          case 'D':
            // Find location to the right with similar Y
            const rightLoc = locations.findIndex((loc, i) => 
              i !== currentLocation && loc.x > locations[currentLocation].x && Math.abs(loc.y - locations[currentLocation].y) < 25
            );
            if (rightLoc !== -1) newIndex = rightLoc;
            break;
        }
        
        if (newIndex !== currentLocation) {
          moveToLocation(newIndex);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (moveTimeoutRef.current) {
        clearTimeout(moveTimeoutRef.current);
      }
    };
  }, [currentLocation, moveToLocation]);

  // Joystick handler
  const handleJoystickMove = (joystickDirection: { x: number; y: number }) => {
    const threshold = 0.5;
    
    if (Math.abs(joystickDirection.y) > threshold) {
      let newIndex = currentLocationRef.current;
      
      if (joystickDirection.y < -threshold && currentLocationRef.current > 0) {
        newIndex = currentLocationRef.current - 1;
      } else if (joystickDirection.y > threshold && currentLocationRef.current < locations.length - 1) {
        newIndex = currentLocationRef.current + 1;
      }
      
      if (newIndex !== currentLocationRef.current) {
        moveToLocation(newIndex);
      }
    }
  };

  const handleJoystickRelease = () => {
    // Handle release if needed
  };

  const contentComponents: Record<string, React.FC> = {
    welcome: WelcomeContent,
    context: ContextContent,
    module1: Module1Content,
    module2: Module2Content,
    module3: Module3Content,
    project: ProjectContent,
  };

  const CurrentContent = contentComponents[locations[currentLocation].id];

  // Generate path segments
  const renderPath = () => {
    const segments = [];
    for (let i = 0; i < locations.length - 1; i++) {
      const start = locations[i];
      const end = locations[i + 1];
      const isVisited = visited.has(i + 1);
      
      segments.push(
        <line
          key={`segment-${i}`}
          x1={`${start.x}%`}
          y1={`${start.y}%`}
          x2={`${end.x}%`}
          y2={`${end.y}%`}
          stroke={isVisited ? 'url(#pathGradientActive)' : 'url(#pathGradient)'}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={isVisited ? "0" : "12 8"}
          className={isVisited ? '' : 'animate-pulse'}
          filter="url(#glow)"
        />
      );
    }
    return segments;
  };

  return (
    <div className="relative w-full h-screen overflow-hidden game-world">
      {/* Background decorations */}
      <div className="absolute inset-0 grass-pattern" />
      
      {/* Trees and decorations with sway animation */}
      <div className="tree-decoration top-[8%] left-[3%] animate-grass-sway">🌲</div>
      <div className="tree-decoration top-[22%] right-[5%] animate-grass-sway" style={{ animationDelay: '0.5s' }}>🌲</div>
      <div className="tree-decoration top-[42%] left-[2%] animate-grass-sway" style={{ animationDelay: '1s' }}>🌳</div>
      <div className="tree-decoration top-[58%] right-[3%] animate-grass-sway" style={{ animationDelay: '1.5s' }}>🌳</div>
      <div className="tree-decoration bottom-[12%] left-[8%] animate-grass-sway" style={{ animationDelay: '0.3s' }}>🌲</div>
      <div className="tree-decoration bottom-[22%] right-[10%] animate-grass-sway" style={{ animationDelay: '0.8s' }}>🌲</div>
      
      {/* Flowers */}
      <div className="flower-decoration top-[18%] left-[12%] animate-grass-sway">🌸</div>
      <div className="flower-decoration top-[32%] right-[18%] animate-grass-sway" style={{ animationDelay: '0.7s' }}>🌺</div>
      <div className="flower-decoration top-[52%] left-[6%] animate-grass-sway" style={{ animationDelay: '1.2s' }}>🌻</div>
      <div className="flower-decoration bottom-[28%] right-[12%] animate-grass-sway" style={{ animationDelay: '0.4s' }}>🌷</div>
      
      {/* Rocks */}
      <div className="rock-decoration top-[28%] left-[18%]">🪨</div>
      <div className="rock-decoration top-[48%] right-[22%]">🪨</div>
      
      {/* Floating elements */}
      <div className="absolute top-[15%] left-[35%] text-yellow-300 animate-sparkle text-lg">✨</div>
      <div className="absolute top-[38%] right-[12%] text-yellow-300 animate-sparkle text-lg" style={{ animationDelay: '1s' }}>✨</div>
      <div className="absolute bottom-[18%] left-[45%] text-yellow-300 animate-sparkle text-lg" style={{ animationDelay: '2s' }}>✨</div>
      
      {/* Main Game Area */}
      <div className="relative z-10 h-full flex flex-col md:flex-row">
        {/* Left side - Map */}
        <div className="flex-1 relative min-h-[40vh] md:min-h-full">
          {/* Path SVG */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
            <defs>
              <linearGradient id="pathGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(180, 160, 120, 0.5)" />
                <stop offset="100%" stopColor="rgba(160, 140, 100, 0.5)" />
              </linearGradient>
              <linearGradient id="pathGradientActive" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(251, 191, 36, 0.9)" />
                <stop offset="100%" stopColor="rgba(245, 158, 11, 0.9)" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            
            {/* Path segments */}
            {renderPath()}
            
            {/* Path dots at intersections */}
            {locations.map((loc, i) => (
              <circle
                key={`dot-${i}`}
                cx={`${loc.x}%`}
                cy={`${loc.y}%`}
                r={visited.has(i) ? 6 : 4}
                fill={visited.has(i) ? '#fbbf24' : 'rgba(180, 160, 120, 0.6)'}
                className={visited.has(i) ? 'animate-pulse' : ''}
              />
            ))}
          </svg>
          
          {/* Location nodes */}
          {locations.map((loc, index) => (
            <button
              key={loc.id}
              className={`location-node absolute ${
                index === currentLocation ? 'current' : ''
              } ${visited.has(index) ? 'visited' : ''}`}
              style={{ 
                left: `${loc.x}%`, 
                top: `${loc.y}%`,
                transform: 'translate(-50%, -50%)',
                zIndex: 10
              }}
              onClick={() => moveToLocation(index)}
            >
              <div className={`node-icon ${index === currentLocation ? 'animate-bounce-gentle' : ''}`}>
                {loc.icon}
              </div>
              <span className="mt-2 text-xs text-white/80 font-medium whitespace-nowrap bg-black/60 px-2 py-0.5 rounded-full backdrop-blur border border-white/10">
                {loc.name}
              </span>
              
              {/* Sparkle for current location */}
              {index === currentLocation && (
                <div className="absolute -inset-3 pointer-events-none">
                  <span className="absolute top-0 left-0 text-yellow-400 animate-sparkle text-xs">✨</span>
                  <span className="absolute bottom-0 right-0 text-yellow-400 animate-sparkle text-xs" style={{ animationDelay: '0.5s' }}>✨</span>
                </div>
              )}
            </button>
          ))}
          
          {/* Player character */}
          <PlayerCharacter 
            x={playerPos.x} 
            y={playerPos.y} 
            isMoving={isMoving}
            direction={direction}
          />
          
          {/* Progress indicator */}
          <div className="absolute top-4 left-4 right-4 flex justify-center">
            <div className="progress-pill">
              {locations.map((_, i) => (
                <div
                  key={i}
                  className={`progress-dot ${
                    i === currentLocation ? 'current' : 
                    visited.has(i) ? 'completed' : 'pending'
                  }`}
                />
              ))}
            </div>
          </div>
          
          {/* Keyboard hints */}
          {showHint && (
            <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-4 animate-fade-in">
              <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-black/60 backdrop-blur text-white/70 text-sm border border-white/10">
                <span className="key">↑</span>
                <span className="key">↓</span>
                <span>o</span>
                <span className="key">W</span>
                <span className="key">S</span>
                <span>para moverte</span>
              </div>
            </div>
          )}
        </div>
        
        {/* Right side - Content Panel */}
        <div className="w-full md:w-[420px] lg:w-[460px] bg-black/60 backdrop-blur-xl border-t md:border-t-0 md:border-l border-white/10 overflow-y-auto">
          <div className="p-6">
            {/* Location header */}
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <span className="text-3xl">{locations[currentLocation].icon}</span>
              <div>
                <h2 className="font-game font-bold text-lg text-white">
                  {locations[currentLocation].name}
                </h2>
                <p className="text-white/50 text-sm">
                  {locations[currentLocation].description}
                </p>
              </div>
            </div>
            
            {/* Dynamic content */}
            <div className="animate-fade-in">
              <CurrentContent />
            </div>
          </div>
        </div>
      </div>
      
      {/* Joystick (mobile only) */}
      <div className="md:hidden">
        <Joystick onMove={handleJoystickMove} onRelease={handleJoystickRelease} />
      </div>
      
      {/* Title overlay */}
      <div className="absolute top-4 right-4 z-20 hidden md:block">
        <div className="glass px-4 py-2 rounded-full border border-amber-400/30">
          <span className="text-sm font-game text-amber-400">🎮 Introducción a la Programación</span>
        </div>
      </div>
    </div>
  );
}
