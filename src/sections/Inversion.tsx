import { ScrollReveal } from '../components/ScrollReveal';
import { 
  Wallet, 
  Check, 
  FileText, 
  BookOpen, 
  Smartphone, 
  PenTool, 
  Users,
  ArrowRight,
  Sparkles
} from 'lucide-react';

const incluye = [
  { icon: FileText, text: 'Diseño pedagógico completo' },
  { icon: BookOpen, text: 'Manuales, guías y presentaciones' },
  { icon: Smartphone, text: 'Acceso a plataforma Innovacien' },
  { icon: PenTool, text: 'Ejercicios de aplicación y proyectos' },
  { icon: Users, text: 'Relatoría presencial y online' },
];

export function Inversion() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm text-amber-400 mb-4">
            <Wallet className="w-4 h-4 inline mr-2" />
            Inversión
          </span>
          <h2 className="text-section text-white mb-6">
            Inversión en tu
            <span className="gradient-text"> futuro</span>
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            Una inversión accesible para una formación de calidad que abre puertas 
            en el mundo tecnológico.
          </p>
        </ScrollReveal>
        
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Pricing Card */}
          <ScrollReveal delay={0.1}>
            <div className="glass-strong rounded-3xl p-8 relative overflow-hidden">
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-medium mb-6">
                  <Sparkles className="w-4 h-4" />
                  Programa completo
                </div>
                
                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl md:text-6xl font-bold gradient-text">$18.774</span>
                    <span className="text-white/60">CLP/hora</span>
                  </div>
                  <div className="text-white/50 text-sm">
                    Inversión total: <span className="text-white font-semibold">$6.007.680 CLP</span> (brutos)
                  </div>
                </div>
                
                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-6" />
                
                {/* Includes */}
                <h4 className="text-lg font-semibold text-white mb-4">El programa incluye:</h4>
                <ul className="space-y-3">
                  {incluye.map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-green-400" />
                      </div>
                      <span className="text-white/80">{item.text}</span>
                    </li>
                  ))}
                </ul>
                
                {/* CTA Button */}
                <button className="w-full mt-8 btn-primary flex items-center justify-center gap-2">
                  Solicitar información
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </ScrollReveal>
          
          {/* Details Cards */}
          <div className="space-y-6">
            <ScrollReveal delay={0.2}>
              <div className="module-card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                    <Wallet className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Modalidad de pago flexible</h4>
                    <p className="text-white/60 text-sm">
                      Consulta por opciones de pago por módulo o facilidades de pago para 
                      instituciones y organizaciones.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.3}>
              <div className="module-card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Becas disponibles</h4>
                    <p className="text-white/60 text-sm">
                      Existen opciones de becas parciales para participantes que cumplan 
                      con ciertos criterios de vulnerabilidad socioeconómica.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.4}>
              <div className="module-card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Para instituciones</h4>
                    <p className="text-white/60 text-sm">
                      Ofrecemos descuentos especiales para grupos y organizaciones 
                      que quieran capacitar a múltiples beneficiarias.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
