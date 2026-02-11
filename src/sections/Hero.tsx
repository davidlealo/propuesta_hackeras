import { useEffect, useState } from 'react';
import { Particles } from '../components/Particles';
import { OrbitAnimation } from '../components/OrbitAnimation';
import { ChevronDown, Sparkles, Code, BarChart3, Users } from 'lucide-react';

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToContent = () => {
    document.getElementById('vision')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/50 via-background to-background" />
      
      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/20 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      
      {/* Particles */}
      <Particles />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      
      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div 
            className={`text-center lg:text-left transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-sm text-white/80">Programa 2026</span>
            </div>
            
            {/* Title */}
            <h1 className="text-hero mb-6">
              <span className="block text-white">Empoderando</span>
              <span className="block gradient-text">Mujeres</span>
              <span className="block text-white">a través de la</span>
              <span className="block gradient-text-blue">Tecnología</span>
            </h1>
            
            {/* Description */}
            <p className="text-body max-w-xl mx-auto lg:mx-auto mb-8">
              Programa de formación en <strong className="text-white">programación Python</strong> y{' '}
              <strong className="text-white">análisis de datos</strong> para beneficiarias del programa{' '}
              <span className="text-indigo-400">Hackeras</span> de la Municipalidad de Peñalolén y la{' '}
              <span className="text-purple-400">Corporación Yunus</span>.
            </p>
            
            {/* Stats Row */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-10">
              <div className="flex items-center gap-3 glass px-4 py-2 rounded-full">
                <Code className="w-5 h-5 text-indigo-400" />
                <span className="text-sm text-white/80">40 sesiones</span>
              </div>
              <div className="flex items-center gap-3 glass px-4 py-2 rounded-full">
                <BarChart3 className="w-5 h-5 text-purple-400" />
                <span className="text-sm text-white/80">3 módulos</span>
              </div>
              <div className="flex items-center gap-3 glass px-4 py-2 rounded-full">
                <Users className="w-5 h-5 text-pink-400" />
                <span className="text-sm text-white/80">Modalidad híbrida</span>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <button 
                onClick={scrollToContent}
                className="btn-primary flex items-center gap-2"
              >
                Conoce el programa
                <ChevronDown className="w-5 h-5" />
              </button>
              <a 
                href="#modulos"
                className="px-8 py-4 rounded-full font-semibold text-white border border-white/20 hover:bg-white/5 transition-all"
              >
                Ver módulos
              </a>
            </div>
          </div>
          
          {/* Right Column - Animation */}
          <div 
            className={`hidden lg:flex justify-center transition-all duration-1000 delay-300 ${
              isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <OrbitAnimation />
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <button 
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors animate-bounce-subtle"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
}
