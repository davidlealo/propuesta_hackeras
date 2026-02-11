import { ScrollReveal } from '../components/ScrollReveal';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

export function CTA() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/30 to-indigo-950/50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-full blur-[150px]" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="glass-strong rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-10 left-10 w-20 h-20 border border-indigo-500/20 rounded-full" />
              <div className="absolute bottom-10 right-10 w-32 h-32 border border-purple-500/20 rounded-full" />
              <div className="absolute top-1/2 right-20 w-4 h-4 bg-indigo-500/30 rounded-full" />
              <div className="absolute bottom-1/3 left-20 w-3 h-3 bg-purple-500/30 rounded-full" />
            </div>
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                ¿Lista para comenzar tu
                <span className="gradient-text"> viaje tecnológico</span>?
              </h2>
              
              <p className="text-white/70 text-lg max-w-2xl mx-auto mb-10">
                No dejes pasar esta oportunidad de adquirir habilidades que transformarán 
                tu futuro profesional. Las plazas son limitadas.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-wrap justify-center gap-4 mb-12">
                <button className="btn-primary flex items-center gap-2 text-lg px-10 py-5">
                  Postula ahora
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="px-8 py-5 rounded-full font-semibold text-white border border-white/20 hover:bg-white/5 transition-all">
                  Descargar brochure
                </button>
              </div>
              
              {/* Contact Info */}
              <div className="flex flex-wrap justify-center gap-8 text-sm">
                <a href="mailto:contacto@innovacien.org" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors">
                  <Mail className="w-4 h-4" />
                  contacto@innovacien.org
                </a>
                <a href="tel:+56912345678" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors">
                  <Phone className="w-4 h-4" />
                  +56 9 1234 5678
                </a>
                <span className="flex items-center gap-2 text-white/60">
                  <MapPin className="w-4 h-4" />
                  Santiago, Chile
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
