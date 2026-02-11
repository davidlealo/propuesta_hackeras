import { ScrollReveal } from '../components/ScrollReveal';
import { Handshake, Building2, Landmark, Heart } from 'lucide-react';

const alianzas = [
  {
    name: 'Corporación Yunus',
    role: 'Empoderamiento femenino',
    description: 'Compromiso con el empoderamiento de mujeres y la equidad de género a través de programas de formación y desarrollo.',
    icon: Heart,
    color: 'from-pink-500 to-rose-500',
  },
  {
    name: 'Municipalidad de Peñalolén',
    role: 'Programa Hackeras',
    description: 'Iniciativa municipal dedicada a cerrar la brecha de género en tecnología y fomentar la participación femenina en STEM.',
    icon: Landmark,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'Innovacien',
    role: 'Formación tecnológica',
    description: 'Organización sin fines de lucro con más de 15 años de experiencia en formación tecnológica inclusiva e innovación educativa.',
    icon: Building2,
    color: 'from-indigo-500 to-purple-500',
  },
];

export function Alianzas() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm text-pink-400 mb-4">
            <Handshake className="w-4 h-4 inline mr-2" />
            Alianzas Estratégicas
          </span>
          <h2 className="text-section text-white mb-6">
            Alianzas que hacen
            <span className="gradient-text"> la diferencia</span>
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            Este programa es posible gracias a la colaboración entre organizaciones 
            comprometidas con el empoderamiento femenino y la educación tecnológica.
          </p>
        </ScrollReveal>
        
        {/* Alliance Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {alianzas.map((alianza, index) => (
            <ScrollReveal key={alianza.name} delay={index * 0.15}>
              <div className="module-card h-full text-center group">
                {/* Icon */}
                <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${alianza.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <alianza.icon className="w-10 h-10 text-white" />
                </div>
                
                {/* Content */}
                <div className="mb-4">
                  <span className="text-xs text-white/50 uppercase tracking-wider">{alianza.role}</span>
                  <h3 className="text-xl font-bold text-white mt-1">{alianza.name}</h3>
                </div>
                
                <p className="text-white/60 text-sm leading-relaxed">
                  {alianza.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        
        {/* Collaboration Message */}
        <ScrollReveal delay={0.5} className="mt-16">
          <div className="glass-strong rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
            {/* Decorative gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10" />
            
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Juntas construimos un futuro más equitativo
              </h3>
              <p className="text-white/70 max-w-2xl mx-auto mb-6">
                La unión de estas tres organizaciones permite crear un programa integral 
                que combina recursos, experiencia y compromiso social para maximizar el impacto.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full glass">
                  <Heart className="w-4 h-4 text-pink-400" />
                  <span className="text-sm text-white/80">Compromiso social</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full glass">
                  <Handshake className="w-4 h-4 text-indigo-400" />
                  <span className="text-sm text-white/80">Trabajo colaborativo</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full glass">
                  <Building2 className="w-4 h-4 text-purple-400" />
                  <span className="text-sm text-white/80">Experiencia probada</span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
