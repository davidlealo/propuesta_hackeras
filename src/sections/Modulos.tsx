import { useState } from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { 
  Calculator, 
  CreditCard, 
  BarChart3, 
  ChevronRight,
  Clock,
  Target,
  CheckCircle2,
  Code,
  GitBranch,
  Database,
  LayoutDashboard
} from 'lucide-react';

const modulos = [
  {
    id: 1,
    number: '01',
    title: 'Fundamentos de Programación',
    subtitle: 'De lo visual a lo código',
    description: 'Desarrolla el pensamiento computacional y los fundamentos de programación en Python de manera gradual y sin barreras.',
    icon: Calculator,
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-500/10',
    duration: '12 sesiones',
    objective: 'Comprender elementos básicos de la lógica del pensamiento computacional',
    topics: [
      'Excel/Google Sheets: tipos de datos, variables, funciones y gráficos',
      'Introducción a Google Colab y Python básico',
      'Operaciones y estructuras básicas',
      'Funciones integradas de Python',
      'Creación de funciones personalizadas',
    ],
    proyecto: {
      name: 'Calculadora Interactiva',
      description: 'Crea una calculadora funcional en Python que realice operaciones matemáticas básicas y avanzadas.',
      icon: Calculator,
    },
    clases: [
      { num: '1-2', topic: 'Excel y conceptos de pensamiento computacional' },
      { num: '3-4', topic: 'Google Colab y variables en Python' },
      { num: '5-6', topic: 'Operaciones básicas' },
      { num: '7-8', topic: 'Funciones built-in' },
      { num: '9-10', topic: 'Creación de funciones' },
      { num: '11-12', topic: 'Proyecto: Calculadora' },
    ],
  },
  {
    id: 2,
    number: '02',
    title: 'Estructuras de Control',
    subtitle: 'Dale lógica a tus ideas',
    description: 'Domina estructuras de control y crea prototipos visuales con interfaces interactivas usando Gradio.',
    icon: GitBranch,
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-500/10',
    duration: '18 sesiones',
    objective: 'Comprender y aplicar el uso de distintas estructuras de programación en Python',
    topics: [
      'Algoritmos y diagramas de flujo',
      'Programación secuencial',
      'Operadores de comparación y lógicos',
      'Condicionales: if, else, elif',
      'Operador ternario y match-case',
      'Bucles: for y while',
      'Introducción a Gradio para prototipos visuales',
    ],
    proyecto: {
      name: 'Cajero Automático',
      description: 'Desarrolla un cajero automático completo con interfaz visual usando Gradio.',
      icon: CreditCard,
    },
    clases: [
      { num: '13-14', topic: 'Algoritmos y diagramas de flujo' },
      { num: '15-16', topic: 'Programación secuencial' },
      { num: '17-18', topic: 'Operadores de comparación' },
      { num: '19-20', topic: 'Operadores lógicos' },
      { num: '21-22', topic: 'Estructuras if, else, elif' },
      { num: '23-24', topic: 'Operador ternario y match-case' },
      { num: '25-26', topic: 'Bucles for y while' },
      { num: '27-28', topic: 'Uso de Gradio' },
      { num: '29-30', topic: 'Proyecto: Cajero automático' },
    ],
  },
  {
    id: 3,
    number: '03',
    title: 'Análisis de Datos',
    subtitle: 'Transforma datos en decisiones',
    description: 'Utiliza librerías profesionales para analizar datos y crear dashboards interactivos como lo hacen los expertos.',
    icon: BarChart3,
    color: 'from-amber-500 to-orange-500',
    bgColor: 'bg-amber-500/10',
    duration: '10 sesiones',
    objective: 'Comprender, aplicar y evaluar información usando librerías de análisis de datos',
    topics: [
      'Librerías en Python: conceptos y usos',
      'Pandas para manipulación de datos',
      'NumPy para cálculos numéricos',
      'Matplotlib para visualización',
      'Análisis exploratorio de datos',
      'Dashboards interactivos',
    ],
    proyecto: {
      name: 'Dashboard Interactivo',
      description: 'Crea un dashboard completo con visualizaciones interactivas usando Gradio, Pandas, NumPy y Matplotlib.',
      icon: LayoutDashboard,
    },
    clases: [
      { num: '31-32', topic: 'Librerías en Python' },
      { num: '33-34', topic: 'Pandas, NumPy y Matplotlib' },
      { num: '35-36', topic: 'Análisis de datos' },
      { num: '37-40', topic: 'Proyecto: Dashboard interactivo' },
    ],
  },
];

export function Modulos() {
  const [activeModule, setActiveModule] = useState(0);
  const modulo = modulos[activeModule];

  return (
    <section id="modulos" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/5 rounded-full blur-[150px]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <ScrollReveal className="text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm text-cyan-400 mb-4">
            Programa de Estudios
          </span>
          <h2 className="text-section text-white mb-6">
            Estructura del
            <span className="gradient-text"> Programa</span>
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            Tres módulos diseñados progresivamente para llevarte desde los fundamentos 
            hasta el análisis profesional de datos.
          </p>
        </ScrollReveal>
        
        {/* Module Tabs */}
        <ScrollReveal delay={0.1} className="mb-8">
          <div className="flex flex-wrap justify-center gap-3">
            {modulos.map((m, index) => (
              <button
                key={m.id}
                onClick={() => setActiveModule(index)}
                className={`flex items-center gap-3 px-5 py-3 rounded-xl transition-all ${
                  activeModule === index
                    ? `bg-gradient-to-r ${m.color} text-white shadow-lg shadow-indigo-500/25`
                    : 'glass text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="font-bold">{m.number}</span>
                <span className="hidden sm:inline">{m.title}</span>
              </button>
            ))}
          </div>
        </ScrollReveal>
        
        {/* Module Content */}
        <ScrollReveal delay={0.2}>
          <div className="glass-strong rounded-3xl overflow-hidden">
            {/* Module Header */}
            <div className={`p-8 bg-gradient-to-r ${modulo.color} relative overflow-hidden`}>
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
              
              <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
                    <modulo.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="text-white/80 text-sm mb-1">Módulo {modulo.number}</div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white">{modulo.title}</h3>
                    <p className="text-white/70">{modulo.subtitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/20">
                  <Clock className="w-4 h-4 text-white" />
                  <span className="text-white font-medium">{modulo.duration}</span>
                </div>
              </div>
            </div>
            
            {/* Module Body */}
            <div className="p-8">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div>
                  {/* Objective */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Target className="w-5 h-5 text-indigo-400" />
                      <h4 className="text-lg font-semibold text-white">Objetivo</h4>
                    </div>
                    <p className="text-white/70">{modulo.objective}</p>
                  </div>
                  
                  {/* Topics */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Code className="w-5 h-5 text-purple-400" />
                      <h4 className="text-lg font-semibold text-white">Contenidos</h4>
                    </div>
                    <ul className="space-y-2">
                      {modulo.topics.map((topic, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                          <span className="text-white/70 text-sm">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Project */}
                  <div className={`p-6 rounded-2xl ${modulo.bgColor} border border-white/10`}>
                    <div className="flex items-center gap-2 mb-3">
                      <Database className="w-5 h-5 text-white" />
                      <h4 className="text-lg font-semibold text-white">Proyecto Final</h4>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${modulo.color} flex items-center justify-center flex-shrink-0`}>
                        <modulo.proyecto.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h5 className="font-semibold text-white mb-1">{modulo.proyecto.name}</h5>
                        <p className="text-white/60 text-sm">{modulo.proyecto.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Right Column - Class Schedule */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="w-5 h-5 text-cyan-400" />
                    <h4 className="text-lg font-semibold text-white">Distribución de Clases</h4>
                  </div>
                  
                  <div className="space-y-3">
                    {modulo.clases.map((clase, index) => (
                      <div 
                        key={index}
                        className="flex items-center gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                      >
                        <div className={`w-12 h-10 rounded-lg bg-gradient-to-br ${modulo.color} flex items-center justify-center flex-shrink-0`}>
                          <span className="text-xs font-bold text-white">{clase.num}</span>
                        </div>
                        <span className="text-white/70 text-sm flex-1">{clase.topic}</span>
                        <ChevronRight className="w-4 h-4 text-white/30" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
        
        {/* Progress Indicator */}
        <ScrollReveal delay={0.3} className="mt-8">
          <div className="flex items-center justify-center gap-2">
            {modulos.map((_, index) => (
              <div
                key={index}
                className={`h-1 rounded-full transition-all duration-300 ${
                  index === activeModule ? 'w-8 bg-indigo-500' : 'w-2 bg-white/20'
                }`}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
