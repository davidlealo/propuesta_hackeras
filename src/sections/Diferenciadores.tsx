import { ScrollReveal } from '../components/ScrollReveal';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { 
  BookOpen, 
  FolderGit2, 
  Smartphone, 
  Route, 
  Users2, 
  ShieldCheck 
} from 'lucide-react';

const diferenciadores = [
  {
    icon: BookOpen,
    title: 'Metodología práctica',
    description: 'Aprende haciendo, desde el primer día. Enfoque hands-on con proyectos reales.',
    stat: '100%',
    statLabel: 'Práctico',
  },
  {
    icon: FolderGit2,
    title: 'Proyectos reales',
    description: 'Cada módulo culmina con un proyecto aplicado para tu portafolio profesional.',
    stat: '3',
    statLabel: 'Proyectos',
  },
  {
    icon: Smartphone,
    title: 'Plataforma propia',
    description: 'Acceso a la app de Innovacien para reforzar el aprendizaje las 24 horas.',
    stat: '24/7',
    statLabel: 'Disponible',
  },
  {
    icon: Route,
    title: 'Ruta vocacional',
    description: 'Conexión con profesionales del sector tecnológico y orientación de carrera.',
    stat: '∞',
    statLabel: 'Conexiones',
  },
  {
    icon: Users2,
    title: 'Enfoque de género',
    description: 'Espacio seguro y empoderador diseñado específicamente para mujeres.',
    stat: '100%',
    statLabel: 'Mujeres',
  },
  {
    icon: ShieldCheck,
    title: 'Certificación',
    description: 'Obtén una certificación que valida tus nuevas competencias digitales.',
    stat: '1',
    statLabel: 'Certificado',
  },
];

export function Diferenciadores() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm text-purple-400 mb-4">
            ¿Por qué elegirnos?
          </span>
          <h2 className="text-section text-white mb-6">
            ¿Por qué este programa
            <span className="gradient-text"> es diferente?</span>
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            Un programa diseñado pensando en las necesidades reales de las participantes, 
            con metodología probada y resultados medibles.
          </p>
        </ScrollReveal>
        
        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {diferenciadores.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.08}>
              <div className="module-card h-full group card-hover">
                {/* Stat Badge */}
                <div className="absolute top-4 right-4">
                  <div className="glass px-3 py-1 rounded-full">
                    <span className="text-lg font-bold gradient-text">{item.stat}</span>
                    <span className="text-xs text-white/60 ml-1">{item.statLabel}</span>
                  </div>
                </div>
                
                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mb-4 group-hover:from-indigo-500 group-hover:to-purple-500 transition-all">
                  <item.icon className="w-6 h-6 text-indigo-400 group-hover:text-white transition-colors" />
                </div>
                
                {/* Content */}
                <h3 className="text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        
        {/* Bottom Stats */}
        <ScrollReveal delay={0.5} className="mt-16">
          <div className="glass-strong rounded-2xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  <AnimatedCounter end={40} />
                </div>
                <div className="text-white/60 text-sm">Sesiones</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  <AnimatedCounter end={320} />
                </div>
                <div className="text-white/60 text-sm">Horas totales</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  <AnimatedCounter end={3} />
                </div>
                <div className="text-white/60 text-sm">Módulos</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  <AnimatedCounter end={100} suffix="%" />
                </div>
                <div className="text-white/60 text-sm">Práctico</div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
