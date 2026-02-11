import { Heart, ExternalLink } from 'lucide-react';

const links = {
  programa: [
    { label: 'Módulos', href: '#modulos' },
    { label: 'Metodología', href: '#vision' },
    { label: 'Alianzas', href: '#alianzas' },
    { label: 'Inversión', href: '#inversion' },
  ],
  recursos: [
    { label: 'Plataforma Innovacien', href: '#' },
    { label: 'Material de apoyo', href: '#' },
    { label: 'Comunidad', href: '#' },
    { label: 'FAQ', href: '#' },
  ],
  instituciones: [
    { label: 'Innovacien', href: 'https://innovacien.org' },
    { label: 'Corporación Yunus', href: '#' },
    { label: 'Municipalidad de Peñalolén', href: '#' },
    { label: 'Programa Hackeras', href: '#' },
  ],
};

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-indigo-950/30" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Footer */}
        <div className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">I</span>
                </div>
                <span className="text-xl font-bold text-white">Innovacien</span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm">
                Desde 2009 fomentamos el uso de tecnologías, creatividad, innovación 
                y emprendimiento para que las oportunidades digitales lleguen a todas las personas.
              </p>
              <div className="flex items-center gap-2 text-white/40 text-sm">
                <Heart className="w-4 h-4 text-pink-400" />
                <span>Hecho con pasión en Chile</span>
              </div>
            </div>
            
            {/* Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Programa</h4>
              <ul className="space-y-3">
                {links.programa.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href}
                      className="text-white/60 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Recursos</h4>
              <ul className="space-y-3">
                {links.recursos.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href}
                      className="text-white/60 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Instituciones</h4>
              <ul className="space-y-3">
                {links.instituciones.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href}
                      className="text-white/60 hover:text-white text-sm transition-colors inline-flex items-center gap-1"
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {link.label}
                      {link.href.startsWith('http') && <ExternalLink className="w-3 h-3" />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © 2026 Innovacien. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">
                Política de privacidad
              </a>
              <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">
                Términos de uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
