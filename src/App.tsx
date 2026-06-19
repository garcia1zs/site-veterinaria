import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Stethoscope, 
  ShieldPlus, 
  HeartPulse, 
  Activity, 
  Award, 
  Heart, 
  Sparkles, 
  Building, 
  Phone, 
  Calendar, 
  Star, 
  ChevronDown, 
  CheckCircle2, 
  MapPin, 
  Clock, 
  ArrowRight, 
  Instagram, 
  Menu, 
  X, 
  Scissors, 
  Truck, 
  ShieldCheck,
  Check
} from 'lucide-react';

// Import local data and components
import { SERVICES, DIFFERENTIALS, STRUCTURE_ITEMS, REVIEWS, INSTAGRAM_POSTS, FAQ_ITEMS } from './data';
import GroomingSlider from './components/GroomingSlider';
import TaxiEstimator from './components/TaxiEstimator';
import BookingModal from './components/BookingModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedBookingService, setSelectedBookingService] = useState('consultas');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  // Helper to trigger booking with a pre-selected service
  const triggerBooking = (serviceId: string) => {
    setSelectedBookingService(serviceId);
    setIsBookingOpen(true);
  };

  const toggleFaq = (id: string) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-paw-pattern font-sans selection:bg-[#2563EB]/15 text-gray-800 antialiased overflow-x-hidden">
      
      {/* HEADER & NAVIGATION */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <span className="w-10 h-10 rounded-full bg-[#2563EB] text-white flex items-center justify-center shadow-lg shadow-[#2563EB]/25 group-hover:rotate-12 transition-transform">
              <span className="text-xl">🐾</span>
            </span>
            <div>
              <span className="text-lg font-display font-bold text-gray-900 block leading-tight">
                Cuidado Animal
              </span>
              <span className="text-[10px] text-gray-500 block font-mono tracking-widest font-semibold">
                CLÍNICA VETERINÁRIA
              </span>
            </div>
          </a>

          {/* Location & Phone Quick Header indicators */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-[#10B981]/10 text-[#10B981] flex items-center justify-center">
                <MapPin className="w-4 h-4" />
              </span>
              <div className="text-xs">
                <p className="font-semibold text-gray-900">Rio Grande da Serra</p>
                <p className="text-gray-500">Próximo à Estação CPTM</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-[#FACC15]/10 text-[#FACC15] flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </span>
              <div className="text-xs">
                <p className="font-semibold text-gray-900">Seg a Sex: 08h - 20h</p>
                <p className="text-gray-500">Sábado: 08h - 16h</p>
              </div>
            </div>
          </div>

          {/* Desktop Nav Actions */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#servicos" className="text-sm font-medium text-gray-600 hover:text-[#2563EB] transition-colors">Serviços</a>
            <a href="#sobre" className="text-sm font-medium text-gray-600 hover:text-[#2563EB] transition-colors">Sobre Nós</a>
            <a href="#diferenciais" className="text-sm font-medium text-gray-600 hover:text-[#2563EB] transition-colors">Diferenciais</a>
            <a href="#estrutura" className="text-sm font-medium text-gray-600 hover:text-[#2563EB] transition-colors">Estrutura</a>
            <a href="#grooming" className="text-sm font-medium text-gray-600 hover:text-[#2563EB] transition-colors">Estética</a>
            
            <button 
              onClick={() => triggerBooking('consultas')}
              className="bg-[#2563EB] hover:bg-[#2563EB]/95 text-white text-xs font-bold px-5 py-2.5 rounded-full transition-all shadow-md shadow-[#2563EB]/15 flex items-center gap-1.5 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" /> Agendar
            </button>
          </nav>

          {/* Mobile navigation toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-750 p-2 focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu expanded */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-3">
                <a 
                  href="#servicos" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-xl text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-[#2563EB]"
                >
                  Serviços
                </a>
                <a 
                  href="#sobre" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-xl text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-[#2563EB]"
                >
                  Sobre Nós
                </a>
                <a 
                  href="#diferenciais" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-xl text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-[#2563EB]"
                >
                  Diferenciais
                </a>
                <a 
                  href="#estrutura" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-xl text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-[#2563EB]"
                >
                  Estrutura Completa
                </a>
                <a 
                  href="#grooming" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-xl text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-[#2563EB]"
                >
                  Banho e Tosa
                </a>
                <a 
                  href="#taxidog" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-xl text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-[#2563EB]"
                >
                  Táxi Dog
                </a>
                <div className="pt-2 flex flex-col gap-2">
                  <button 
                    onClick={() => {
                      setMobileMenuOpen(false);
                      triggerBooking('consultas');
                    }}
                    className="w-full bg-[#2563EB] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4" /> Agendar Consulta
                  </button>
                  <a 
                    href="https://wa.me/5511999999999"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full bg-[#10B981] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-center"
                  >
                    <Phone className="w-4 h-4 fill-white" /> Falar no WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pb-28 lg:pt-20 bg-linear-to-b from-white to-gray-50">
        
        {/* Background decorative path icons */}
        <div className="absolute top-10 left-[5%] text-[#2563EB]/5 pointer-events-none text-9xl">🐾</div>
        <div className="absolute bottom-10 right-[5%] text-[#F97316]/5 pointer-events-none text-9xl">🦴</div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero text */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 bg-[#F97316]/10 text-[#F97316] px-4 py-1.5 rounded-full text-xs font-semibold">
                <span>🐶</span> <span>Atendimento com amor e transparência</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-gray-900 tracking-tight leading-tight">
                Seu melhor amigo merece o <span className="text-[#2563EB]">melhor cuidado</span>.
              </h1>

              <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Consultas, vacinas, cirurgias, banho e tosa e Táxi Dog em um só lugar. Atendimento humanizado e focado no bem-estar de cães e gatinhos em <strong>Rio Grande da Serra</strong>.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <button
                  onClick={() => triggerBooking('consultas')}
                  className="w-full sm:w-auto bg-[#2563EB] hover:bg-[#2563EB]/95 text-white font-extrabold px-8 py-4 rounded-full transition-all shadow-lg shadow-[#2563EB]/25 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer text-sm"
                >
                  <Calendar className="w-4 h-4" /> Agendar Consulta
                </button>
                <a
                  href="https://wa.me/5511999999999?text=Ol%C3%A1%21+Gostaria+de+saber+mais+sobre+as+consultas+e+servi%C3%A7os+da+Cl%C3%ADnica+Cuidado+Animal."
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto bg-[#10B981] hover:bg-[#10B981]/95 text-white font-extrabold px-8 py-4 rounded-full transition-all shadow-lg shadow-[#10B981]/20 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 text-sm"
                >
                  <Phone className="w-4 h-4 fill-white" /> Falar no WhatsApp
                </a>
              </div>

              {/* Highlight credentials tags */}
              <div className="grid grid-cols-3 gap-4 pt-8 max-w-lg mx-auto lg:mx-0">
                <div className="flex items-center gap-2 text-left">
                  <span className="text-[#10B981] font-bold text-lg">★</span>
                  <p className="text-[11px] leading-tight text-gray-500 font-medium"><strong>Mais de 100</strong> avaliações com nota máxima</p>
                </div>
                <div className="flex items-center gap-2 text-left border-l border-gray-200 pl-4">
                  <span className="text-[#F97316] font-bold text-lg">🚑</span>
                  <p className="text-[11px] leading-tight text-gray-500 font-medium"><strong>Centro Cirúrgico</strong> moderno completo</p>
                </div>
                <div className="flex items-center gap-2 text-left border-l border-gray-200 pl-4">
                  <span className="text-[#2563EB] font-bold text-lg">🩺</span>
                  <p className="text-[11px] leading-tight text-gray-500 font-medium">Médicos veterinários <strong>Pós-Graduados</strong></p>
                </div>
              </div>

            </div>

            {/* Hero image visual block */}
            <div className="lg:col-span-5 relative mt-8 lg:mt-0">
              <div className="relative mx-auto max-w-[400px] lg:max-w-none">
                
                {/* Visual back circle of happiness */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#2563EB]/10 via-[#F97316]/10 to-[#FACC15]/20 rounded-full blur-3xl" />
                
                {/* Interactive premium image container with generous border-radius */}
                <div className="relative rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl skew-y-1 transform hover:skew-y-0 transition-transform duration-500">
                  <img 
                    src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80" 
                    alt="Cão feliz recebendo carinho"
                    className="w-full h-85 sm:h-110 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Floating feedback card */}
                  <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-xs p-4 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#10B981] text-white flex items-center justify-center text-lg shrink-0">💖</span>
                    <div>
                      <h4 className="text-xs font-bold text-gray-900 leading-tight">Médicos veterinários pós-graduados</h4>
                      <p className="text-[10px] text-gray-500 tracking-wide mt-0.5">Urgência, carinho e prevenção pertinho de você.</p>
                    </div>
                  </div>
                </div>

                {/* Tiny organic badges */}
                <div className="absolute -top-4 -right-2 bg-yellow-300 text-yellow-950 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-md -rotate-12 animate-pulse">
                  Unidade Rio Grande da Serra 🚂
                </div>
                
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. SERVIÇOS OBRIGATÓRIOS SEÇÃO */}
      <section id="servicos" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-widest font-extrabold text-[#2563EB]">Cuidados Integrados</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">
              Nossos Serviços Veterinários
            </h2>
            <p className="text-gray-500 text-base text-balance">
              Desenvolvemos e equipamos nossa clínica para cobrir absolutamente tudo o que o seu pet precisa ao longo de toda a vida dele.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((srv) => {
              // Map colors
              const borders = {
                blue: 'hover:border-[#2563EB] group-hover:bg-[#2563EB]/10 text-[#2563EB]',
                mint: 'hover:border-[#10B981] group-hover:bg-[#10B981]/10 text-[#10B981]',
                orange: 'hover:border-[#F97316] group-hover:bg-[#F97316]/10 text-[#F97316]',
                yellow: 'hover:border-[#FACC15] group-hover:bg-[#FACC15]/10 text-[#FACC15]',
              };

              // Resolve Lucide component
              let IconComponent = Stethoscope;
              if (srv.iconName === 'ShieldPlus') IconComponent = ShieldPlus;
              if (srv.iconName === 'HeartPulse') IconComponent = HeartPulse;
              if (srv.iconName === 'Activity') IconComponent = Activity;

              return (
                <div 
                  key={srv.id}
                  onClick={() => triggerBooking(srv.id)}
                  className={`group bg-gray-50/50 p-6 sm:p-8 rounded-3xl border-2 border-transparent transition-all shadow-xs hover:shadow-lg hover:-translate-y-1.5 flex flex-col justify-between cursor-pointer ${borders[srv.color]}`}
                >
                  <div>
                    <span className="w-12 h-12 rounded-2xl bg-white shadow-xs border border-gray-100 flex items-center justify-center mb-6 transition-transform group-hover:scale-110">
                      <IconComponent className="w-6 h-6 shrink-0" />
                    </span>
                    <h3 className="text-lg font-display font-bold text-gray-900 mb-2">{srv.title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed mb-6">{srv.description}</p>
                    
                    <ul className="space-y-2 mb-6">
                      {srv.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-xs text-gray-650">
                          <Check className="w-3.5 h-3.5 text-[#10B981] mt-0.5 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-700 group-hover:text-inherit">
                    Agendar Horário <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              )
            })}
          </div>

          {/* Prompt interactive secondary actions bottom */}
          <div className="bg-orange-500/5 rounded-3xl p-6 sm:p-8 mt-12 border border-[#F97316]/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <span className="text-3xl">🐱🐶</span>
              <div>
                <h4 className="text-sm font-bold text-gray-900 leading-tight">Precisa de atendimento urgente ou exames em Rio Grande da Serra?</h4>
                <p className="text-xs text-gray-500 mt-1">Nossos profissionais pós-graduados realizam triagens sob agendamento.</p>
              </div>
            </div>
            <button
              onClick={() => triggerBooking('consultas')}
              className="bg-[#2563EB] hover:bg-[#2563EB]/95 text-white text-xs font-bold px-6 py-3 rounded-full shadow-md transition-all cursor-pointer whitespace-nowrap"
            >
              Falar com Recepcionista
            </button>
          </div>

        </div>
      </section>

      {/* 3. SOBRE A CLÍNICA SEÇÃO */}
      <section id="sobre" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Visual block */}
            <div className="relative">
              <div className="relative rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=800&q=80" 
                  alt="Veterinária atenciosa abraçando cachorro" 
                  className="w-full h-[400px] object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating graphic overlay with credentials count */}
                <div className="absolute top-6 left-6 bg-[#2563EB] text-white px-5 py-4 rounded-2xl shadow-lg space-y-1">
                  <p className="text-3xl font-mono font-extrabold">+12k</p>
                  <p className="text-[10px] uppercase tracking-wider font-semibold opacity-90">Atendimentos Bem Sucedidos</p>
                </div>
              </div>
            </div>

            {/* About text description */}
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-widest font-extrabold text-[#F97316]">Nossa História & Missão</span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 tracking-tight leading-tight">
                Um porto seguro para quem você mais ama na vida.
              </h2>
              
              <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
                <p>
                  A <strong>Clínica Veterinária Cuidado Animal</strong> nasceu na pitoresca Rio Grande da Serra com a proposta firme de desmistificar e revolucionar a relação médico-paciente-tutor. Sabemos que a palavra "veterinária" para cães e felinos pode ser sinônimo de pavor, por isso priorizamos o aconchego e o acolhimento preventivo.
                </p>
                <p>
                  Acreditamos piamente que a verdadeira medicina veterinária vai muito além de tratar sintomas: ela mora no bem-estar, em abraçar as particularidades de cada raça, no atendimento humanizado que escuta com calma o tutor e assegura o silêncio necessário para que os gatinhos fiquem relaxados no consultório.
                </p>
              </div>

              {/* Heartfelt values checks list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-2 text-xs text-gray-700 font-semibold">
                  <span className="w-5 h-5 rounded-full bg-[#10B981]/10 text-[#10B981] flex items-center justify-center text-[10px]">✔</span>
                  Consultórios Gatofriendly Independentes
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-700 font-semibold">
                  <span className="w-5 h-5 rounded-full bg-[#10B981]/10 text-[#10B981] flex items-center justify-center text-[10px]">✔</span>
                  Estacionamento Amplo e Acessível
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-700 font-semibold">
                  <span className="w-5 h-5 rounded-full bg-[#10B981]/10 text-[#10B981] flex items-center justify-center text-[10px]">✔</span>
                  Medicamentos Sempre Disponíveis
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-700 font-semibold">
                  <span className="w-5 h-5 rounded-full bg-[#10B981]/10 text-[#10B981] flex items-center justify-center text-[10px]">✔</span>
                  Transparência de Valores sem Surpresas
                </div>
              </div>

              {/* Founder quote */}
              <div className="border-l-4 border-[#2563EB] pl-4 italic text-xs text-gray-500 bg-white p-4 rounded-r-2xl">
                "Não tratamos apenas animais de estimação. Nós honramos o elo indissolúvel de afeto que cura famílias. Esse é nosso compromisso de fé na medicina."
                <span className="block mt-2 font-mono font-bold text-gray-900 not-italic">— Dra. Ana Clara Pinheiro, Diretora Médica</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. DIFERENCIAIS SEÇÃO */}
      <section id="diferenciais" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-widest font-extrabold text-[#10B981]">Por que nos escolher?</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">
              Nossos Diferenciais de Qualidade
            </h2>
            <p className="text-gray-500 text-base">
              Unimos tecnologia de ponta, infraestrutura moderna e carinho autêntico para prover um nível de cuidado que você sente no momento em que entra com seu pet.
            </p>
          </div>

          {/* Differentiators Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {DIFFERENTIALS.map((diff) => {
              // Resolve correct Icon
              let IconComponent = Award;
              if (diff.iconName === 'Heart') IconComponent = Heart;
              if (diff.iconName === 'Sparkles') IconComponent = Sparkles;
              if (diff.iconName === 'Building') IconComponent = Building;

              return (
                <div 
                  key={diff.id}
                  className="bg-gray-50 p-6 sm:p-8 rounded-3xl border border-gray-100 flex flex-col items-center text-center shadow-xs hover:shadow-md transition-all group"
                >
                  <span className="w-16 h-16 rounded-full bg-white shadow-xs border border-gray-100 flex flex-col items-center justify-center text-[#2563EB] group-hover:scale-115 transition-transform mb-6">
                    <IconComponent className="w-7 h-7" />
                  </span>

                  <span className="text-3xl font-display font-extrabold text-gray-900 font-mono tracking-tight block">
                    {diff.value}
                  </span>
                  
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mt-2 mb-3">
                    {diff.label}
                  </h3>
                  
                  <p className="text-gray-500 text-xs leading-relaxed">
                    {diff.description}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Extra highlight with 100+ evaluations guarantee */}
          <div className="mt-12 bg-linear-to-r from-[#2563EB] to-[#10B981] p-6 sm:p-8 rounded-3xl text-white text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div>
              <div className="flex flex-wrap justify-center md:justify-start items-center gap-1.5 mb-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-yellow-300 text-yellow-300" />
                ))}
                <span className="font-mono text-xs font-bold rounded-md bg-white/20 px-2 py-0.5 ml-2">4.9/5 estrelas</span>
              </div>
              <h3 className="text-lg font-bold">Mais de 100 avaliações de tutores reais e altamente felizes no Google!</h3>
              <p className="text-xs text-white/80 mt-1">Quem ama cuida, e quem busca o melhor nos premia com fidelidade.</p>
            </div>
            <button 
              onClick={() => triggerBooking('consultas')}
              className="bg-white hover:bg-gray-100 text-[#2563EB] transition-all font-extrabold px-6 py-3 rounded-full text-xs shadow-md shrink-0 cursor-pointer"
            >
              Verificar Horários Disponíveis
            </button>
          </div>

        </div>
      </section>

      {/* 5. ESTRUTURA COMPLETA SEÇÃO */}
      <section id="estrutura" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-widest font-extrabold text-[#F97316]">Infraestrutura de Ponta</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">
              Estrutura Certificada para Cuidados Complexos
            </h2>
            <p className="text-gray-500 text-sm">
              Planejamento sanitário rigoroso, salas isoladas contra ruídos assustadores e todos os equipamentos médicos recomendados pela ANVISA no mesmo complexo.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {STRUCTURE_ITEMS.map((item, idx) => (
              <div 
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden shadow-xs hover:shadow-lg border border-gray-100 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-60 overflow-hidden">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-4 left-4 bg-[#2563EB] text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow-md">
                      {item.badge}
                    </span>
                  </div>
                  <div className="p-6 sm:p-8">
                    <h3 className="text-lg font-display font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 text-xs leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button 
                    onClick={() => triggerBooking('consultas')}
                    className="w-full py-2.5 rounded-xl border border-gray-100 group-hover:border-[#2563EB] text-xs font-bold text-gray-650 hover:bg-gray-50 transition-all flex items-center justify-center gap-1.5"
                  >
                    Agendar Visita Completa
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Quick trust metric badge bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 bg-white rounded-3xl p-6 border border-gray-100 text-center">
            <div>
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Higienização Médica</p>
              <h4 className="text-lg font-extrabold text-[#10B981] mt-0.5">Norma Hospitalar</h4>
            </div>
            <div className="border-t sm:border-t-0 sm:border-x border-gray-100 py-3 sm:py-0">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Sinal Wi-fi Tutores</p>
              <h4 className="text-lg font-extrabold text-[#2563EB] mt-0.5">Disponível em Sala</h4>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Climatização</p>
              <h4 className="text-lg font-extrabold text-[#F97316] mt-0.5">Controlada Térmica</h4>
            </div>
          </div>

        </div>
      </section>

      {/* 6. BANHO E TOSA SEÇÃO */}
      <section id="grooming" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Grooming description text */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-widest font-extrabold text-[#F97316]">Beleza, Spa & Banho</span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 tracking-tight leading-tight">
                Banho profissional com água termorregulada e secadores sem pânico.
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Nossos serviços de estética animal contam com produtos hipoalergênicos importados que não ardem os olhos, toalhas embaladas e seladas individualmente após higienização industrial e cabines especiais que minimizam o estresse do pet significativamente.
              </p>

              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#F97316]/10 text-[#F97316] flex items-center justify-center text-[10px] mt-0.5 shrink-0">✔</span>
                  <div className="text-xs text-gray-700">
                    <strong>Tosa da Raça Personalizada:</strong> Tosa higiênica, bebê, tesoura ou máquina sob medida.
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#F97316]/10 text-[#F97316] flex items-center justify-center text-[10px] mt-0.5 shrink-0">✔</span>
                  <div className="text-xs text-gray-700">
                    <strong>Secagem Confortável:</strong> Secadores de ruído reduzido com ar na temperatura perfeita.
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#F97316]/10 text-[#F97316] flex items-center justify-center text-[10px] mt-0.5 shrink-0">✔</span>
                  <div className="text-xs text-gray-700">
                    <strong>Spa Felino Diferenciado:</strong> Horários dedicados e cuidados especiais aos gatos.
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => triggerBooking('banho-tosa')}
                  className="w-full sm:w-auto bg-[#F97316] hover:bg-[#F97316]/95 text-white font-extrabold px-6 py-3.5 rounded-full text-xs transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Scissors className="w-4 h-4" /> Agendar Banho do Amado
                </button>
                <a
                  href="https://wa.me/5511999999999?text=Gostaria+de+informar-me+sobre+a+est%C3%A9tica+e+tosa+para+meu+pet."
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-gray-500 hover:text-gray-900 hover:underline transition-all block font-bold"
                >
                  Ver Tabela Completa de Preços
                </a>
              </div>
            </div>

            {/* Interactive Before/After Grooming Slider widget (Componentized for performance) */}
            <div className="lg:col-span-7">
              <GroomingSlider />
            </div>

          </div>
        </div>
      </section>

      {/* 7. TÁXI DOG SEÇÃO */}
      <section id="taxidog" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Simulator Widget first on left side on desktop */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <TaxiEstimator onBook={() => triggerBooking('taxidog')} />
            </div>

            {/* Text and coverage desc on right side */}
            <div className="lg:col-span-5 space-y-6 order-1 lg:order-2">
              <span className="text-xs uppercase tracking-widest font-extrabold text-[#2563EB]">Táxi Dog Premium</span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 tracking-tight leading-tight">
                Buscamos seu amigo com segurança absoluta.
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Não tem tempo para trazer o seu pet ao banho e tosa ou para a consulta médica veterinária? Deixe conosco! Nosso motorista parceiro credenciado recolhe o seu pet com segurança absoluta no conforto de sua casa em Rio Grande da Serra e devolve cheiroso, limpinho e sorridente.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-2xl border border-gray-100 space-y-1">
                  <span className="text-lg">🚐</span>
                  <h4 className="text-xs font-bold text-gray-900">Ar-Condicionado</h4>
                  <p className="text-[10px] text-gray-400">Ambiente com controle térmico adequado.</p>
                </div>
                <div className="p-4 bg-white rounded-2xl border border-gray-100 space-y-1">
                  <span className="text-lg">🧼</span>
                  <h4 className="text-xs font-bold text-gray-900">100% Higienizado</h4>
                  <p className="text-[10px] text-gray-400">Sanitização rigorosa após cada paciente.</p>
                </div>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-gray-100 border-l-4 border-l-[#2563EB] text-xs text-gray-500">
                <strong>Área de Atendimento:</strong> Abrangência em todo o município de Rio Grande da Serra e arredores da linha férrea. Para localidades limítrofes, consulte-nos no botão ao lado.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. AVALIAÇÕES DE CLIENTES SEÇÃO */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-widest font-extrabold text-[#10B981]">Depoimentos Reais</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">
              O que dizem os papais e mamães de pet
            </h2>
            <p className="text-gray-500 text-sm">
              Tratar animais com empatia reflete-se na felicidade de suas famílias. Veja as opiniões de quem confia a saúde do pet a nós diariamente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((rev) => (
              <div 
                key={rev.id}
                className="bg-gray-50 p-6 sm:p-8 rounded-3xl border border-gray-100 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#FACC15] text-[#FACC15]" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-xs italic leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-6 mt-6 border-t border-gray-200/50">
                  <img 
                    src={rev.avatarUrl} 
                    alt={rev.name} 
                    className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-xs shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-gray-900 leading-none">{rev.name}</h4>
                    <p className="text-[10px] text-gray-550 mt-1 flex items-center gap-1.5">
                      <span>Tutor(a) do <strong>{rev.petName}</strong></span>
                      <span className="px-1.5 py-0.5 roundedbg-colors bg-white border text-[9px] font-mono capitalize">
                        {rev.petType === 'dog' ? '🐶 Cão' : '🐱 Gato'}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-xs text-gray-500 font-medium">
              Orgulhosamente cuidando de Rio Grande da Serra. Quer partilhar o seu relato?{' '}
              <a 
                href="https://wa.me/5511999999999" 
                target="_blank" 
                rel="noreferrer" 
                className="text-[#2563EB] hover:underline font-bold"
              >
                Escrever uma avaliação →
              </a>
            </p>
          </div>

        </div>
      </section>

      {/* 9. INSTAGRAM DA CLÍNICA SEÇÃO */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-widest font-extrabold text-[#F97316]">Comunidade Digital @CuidadoAnimal</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">
              Siga Nossa Terapia de Fofura Diária
            </h2>
            <p className="text-gray-500 text-sm">
              Publicamos transformações reais de banho e tosa, dicas preventivas úteis para cachorros e gatinhos e flagras de fofura da nossa rotina.
            </p>
          </div>

          {/* Instagram Feed Grid with Real/Absolute Images and Nice hover indicators */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {INSTAGRAM_POSTS.map((post) => (
              <a 
                key={post.id} 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="group relative rounded-2xl overflow-hidden shadow-xs border border-gray-150 block aspect-square bg-gray-800"
              >
                <img 
                  src={post.imageUrl} 
                  alt={post.caption} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:opacity-40"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Cover Layer only appearing on hover */}
                <div className="absolute inset-0 bg-[#2563EB]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center text-white">
                  <Instagram className="w-5 h-5 mb-2" />
                  <div className="flex gap-3 text-xs font-mono font-bold">
                    <span>❤️ {post.likes}</span>
                    <span>💬 {post.comments}</span>
                  </div>
                  <p className="text-[9px] mt-2 line-clamp-3 leading-relaxed opacity-90">
                    {post.caption}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer" 
              className="inline-flex items-center gap-2 bg-white border border-gray-200 hover:border-gray-300 text-gray-700 px-6 py-3 rounded-full text-xs font-bold shadow-xs hover:shadow-md transition-all cursor-pointer"
            >
              <Instagram className="w-4 h-4 text-[#F97316]" /> ver todas as postagens no Instagram
            </a>
          </div>

        </div>
      </section>

      {/* 10. FAQ SEÇÃO (COM SANFONAS INTERATIVAS) */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <div className="text-center mb-16 space-y-4">
            <span className="text-xs uppercase tracking-widest font-extrabold text-[#2563EB]">Esclareça suas Dúvidas</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900">
              Perguntas Frequentes dos Tutores
            </h2>
            <p className="text-gray-500 text-sm">
              As dúvidas são perfeitamente naturais! Selecionamos as principais perguntas que nossa recepção em Rio Grande da Serra responde todos os dias para clarear tudo para você.
            </p>
          </div>

          {/* Accordion Layout */}
          <div className="space-y-4">
            {FAQ_ITEMS.map((faq) => {
              const isExpanded = expandedFaq === faq.id;
              return (
                <div 
                  key={faq.id}
                  className={`border rounded-2xl transition-all overflow-hidden ${
                    isExpanded 
                      ? 'border-[#2563EB] bg-[#2563EB]/2 shadow-xs' 
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left px-5 sm:px-6 py-4 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-gray-900 select-none focus:outline-none focus:text-[#2563EB]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 shrink-0 text-gray-400 transition-transform duration-300 ${
                      isExpanded ? 'rotate-180 text-[#2563EB]' : ''
                    }`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="border-t border-gray-100/60"
                      >
                        <p className="px-5 sm:px-6 py-4 text-xs sm:text-sm text-gray-600 leading-relaxed bg-gray-50/50">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-12 bg-linear-to-r from-yellow-100 to-amber-100 rounded-3xl p-6 sm:p-8 text-center border border-yellow-250">
            <h3 className="text-sm font-bold text-amber-950">Ficou com alguma dúvida pontual não catalogada aqui?</h3>
            <p className="text-xs text-amber-900 mt-1">Nossa equipe responderá com muita alegria em poucos minutos no celular.</p>
            <a 
              href="https://wa.me/5511999999999" 
              target="_blank" 
              rel="noreferrer" 
              className="inline-flex items-center gap-1.5 mt-4 bg-amber-950 text-white font-bold text-xs px-5 py-2.5 rounded-full hover:bg-amber-900 transition-colors cursor-pointer"
            >
              Fazer uma Pergunta no WhatsApp
            </a>
          </div>

        </div>
      </section>

      {/* 11. CTA FINAL SEÇÃO */}
      <section className="py-16 sm:py-24 bg-linear-to-b from-white to-gray-50 relative overflow-hidden">
        
        {/* Abstract design organic overlay colors */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl" />
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="bg-[#2563EB] text-white rounded-[2.5rem] p-8 sm:p-14 text-center space-y-6 shadow-2xl relative overflow-hidden">
            
            {/* Background design line patterns */}
            <div className="absolute -bottom-10 -left-10 text-white/5 text-9xl pointer-events-none">🐾</div>
            <div className="absolute -top-10 -right-10 text-white/5 text-9xl pointer-events-none">🦴</div>

            <span className="inline-flex items-center gap-1 bg-white/20 text-white text-[11px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
              ❤️ Consultas, Exames, Estética & Táxi Dog
            </span>

            <h2 className="text-3xl sm:text-5xl font-display font-bold max-w-2xl mx-auto leading-tight text-balance">
              Dê ao seu melhor amigo o cuidado de realeza que ele merece.
            </h2>

            <p className="text-white/85 text-xs sm:text-sm max-w-xl mx-auto">
              Garanta já o seu horário agendado de maneira humanizada e sem filas estressantes em Rio Grande da Serra. Atendemos cães e gatos de todos os portes com o máximo respeito.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 max-w-md mx-auto">
              <button
                onClick={() => triggerBooking('consultas')}
                className="w-full bg-white hover:bg-gray-100 text-[#2563EB] font-extrabold px-8 py-4 rounded-full transition-all text-xs shadow-md cursor-pointer flex items-center justify-center gap-2 shrink-0"
              >
                <Calendar className="w-4 h-4 text-[#2563EB]" /> Agendar Agora Mesmo
              </button>
              
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noreferrer"
                className="w-full bg-[#10B981] hover:bg-[#10B981]/95 text-white font-extrabold px-8 py-4 rounded-full transition-all text-xs shadow-md flex items-center justify-center gap-1.5"
              >
                <Phone className="w-4 h-4 fill-white" /> Falar Clínico Plantonista
              </a>
            </div>

            <p className="text-[10px] text-white/70 max-w-xs mx-auto">
              *Atendimento prioritário agendado para o menor estresse do bicho.
            </p>

          </div>
        </div>
      </section>

      {/* 12. FOOTER SEÇÃO */}
      <footer className="bg-gray-900 text-gray-400 py-16 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Logo & description column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-white">
              <span className="w-9 h-9 rounded-full bg-[#2563EB] text-white flex items-center justify-center">
                <span className="text-lg">🐾</span>
              </span>
              <div>
                <span className="text-base font-display font-bold block leading-tight">
                  Cuidado Animal
                </span>
                <span className="text-[9px] uppercase tracking-wider font-semibold opacity-75 font-mono">
                  CLÍNICA VETERINÁRIA
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed max-w-sm text-balance">
              Atendimento hospitalar veterinário e estética animal amigável, transparente e humanizado para cães e felinos na região de Rio Grande da Serra. Nosso compromisso número um é carinho integral.
            </p>

            <div className="flex gap-3">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-gray-800 hover:bg-[#2563EB] hover:text-white transition-colors flex items-center justify-center text-gray-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-gray-800 hover:bg-[#10B981] hover:text-white transition-colors flex items-center justify-center text-gray-300">
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Opening hours column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-white text-xs font-bold uppercase tracking-wider">Horários de Recepção</h3>
            <ul className="space-y-2 text-xs text-gray-500">
              <li className="flex justify-between border-b border-gray-800 pb-1.5">
                <span>Segunda a Sexta</span>
                <span className="text-white font-semibold">08:00 - 20:00</span>
              </li>
              <li className="flex justify-between border-b border-gray-800 pb-1.5">
                <span>Sábados</span>
                <span className="text-white font-semibold">08:00 - 16:00</span>
              </li>
              <li className="flex justify-between pb-1.5">
                <span>Domingos / Feriados</span>
                <span className="text-orange-400 font-semibold">Consultas sob aviso</span>
              </li>
            </ul>
          </div>

          {/* Quick links & Contact address column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-white text-xs font-bold uppercase tracking-wider">Unidade Rio Grande da Serra</h3>
            
            <div className="space-y-3 font-medium text-xs">
              <div className="flex items-start gap-2 text-gray-500">
                <MapPin className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <p className="text-balance leading-relaxed">
                  Avenida Dom Pedro I, 450 — Centro<br />
                  Rio Grande da Serra - SP, Cep 09450-000<br />
                  <span className="text-white text-[10px] mt-0.5 block font-mono">(Próximo à Estação de Trem CPTM)</span>
                </p>
              </div>

              <div className="flex items-start gap-2 text-gray-500 pt-1">
                <Phone className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-bold leading-none">(11) 99999-9999</p>
                  <p className="text-[10px] text-gray-500 mt-1">Telefone WhatsApp / Plantão médico</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Outer credit and licenses copyright */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Clínica Cuidado Animal. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:underline hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:underline hover:text-white transition-colors">Políticas de Privacidade</a>
          </div>
        </div>
      </footer>

      {/* RENDER DYNAMIC STEPS MODAL RESERVATIONS */}
      <AnimatePresence>
        {isBookingOpen && (
          <BookingModal 
            isOpen={isBookingOpen} 
            onClose={() => setIsBookingOpen(false)} 
            initialService={selectedBookingService}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
