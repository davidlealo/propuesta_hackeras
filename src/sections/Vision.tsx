import { ScrollReveal } from '../components/ScrollReveal';
import { Heart, Lightbulb, Target, Zap } from 'lucide-react';

const features = [
  {
    icon: Heart,
    title: 'Empoderamiento',
    description: 'Creemos que la tecnología es el gran equalizador del siglo XXI. Trabajamos para que las oportunidades digitales lleguen a todas las personas.',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Lightbulb,
    title: 'Innovación',
    description: 'Desde 2009, desarrollamos modelos de aprendizaje prácticos que convierten a los participantes en protagonistas de la sociedad del conocimiento.',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: Target,
    title: 'Impacto Social',
    description: 'Alianza estratégica entre Corporación Yunus, Municipalidad de Peñalolén e Innovacien para formar mujeres en habilidades de alta demanda.',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    icon: Zap,
    title: 'Empleabilidad',
    description: 'Formación en programación Python y análisis de datos, competencias tecnológicas con alta demanda en el mercado laboral actual.',
    color: 'from-cyan-500 to-blue-500',
  },
];

export function Vision() {
  return (
    <section id="vision" className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm text-indigo-400 mb-4">
            Nuestra Visión
          </span>
          <h2 className="text-section text-white mb-6">
            Transformando vidas a través
            <span className="gradient-text"> de la tecnología</span>
          </h2>
          <p className="text-body max-w-3xl mx-auto">
            Este programa nace de una alianza estratégica entre la <strong className="text-white">Corporación Yunus</strong>, 
            la <strong className="text-white">Municipalidad de Peñalolén</strong> e <strong className="text-white">Innovacien</strong>, 
            con el objetivo de formar a mujeres en habilidades tecnológicas de alta demanda laboral.
          </p>
        </ScrollReveal>
        
        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} delay={index * 0.1}>
              <div className="module-card h-full group">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-white/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        
        {/* Quote */}
        <ScrollReveal delay={0.4} className="mt-16">
          <div className="glass-strong rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
            {/* Decorative quote marks */}
            <div className="absolute top-4 left-4 text-8xl text-indigo-500/20 font-serif">"</div>
            <div className="absolute bottom-4 right-4 text-8xl text-indigo-500/20 font-serif rotate-180">"</div>
            
            <blockquote className="relative z-10">
              <p className="text-xl md:text-2xl text-white/90 italic mb-6 max-w-4xl mx-auto">
                En Innovacien creemos que la tecnología es el gran equalizador del siglo XXI. 
                Desde 2009, trabajamos para que las oportunidades digitales lleguen a todas las personas, 
                sin distinción de género, origen o condición socioeconómica.
              </p>
              <footer className="text-indigo-400 font-semibold">
                — Equipo Innovacien
              </footer>
            </blockquote>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
