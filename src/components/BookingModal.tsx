import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Sparkles, CheckCircle2, PawPrint, Heart, ChevronRight, Phone } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

const AVAILABLE_TIMES = ['08:30', '09:30', '10:30', '11:30', '13:30', '14:30', '15:30', '16:30', '17:30', '18:30'];

export default function BookingModal({ isOpen, onClose, initialService }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [petType, setPetType] = useState<'dog' | 'cat'>('dog');
  const [petName, setPetName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [selectedService, setSelectedService] = useState(initialService || 'consultas');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [animSuccess, setAnimSuccess] = useState(false);

  const handleNextStep = () => {
    if (step === 1 && !petName.trim()) {
      alert('Favor informar o nome do seu pet.');
      return;
    }
    if (step === 2 && (!ownerName.trim() || !ownerPhone.trim())) {
      alert('Favor preencher o seu nome e telefone.');
      return;
    }
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) {
      alert('Favor escolher uma data e horário.');
      return;
    }
    // Set success animation state
    setAnimSuccess(true);
  };

  const handleWhatsAppRedirect = () => {
    // Generate lovely custom message
    const petEmoji = petType === 'dog' ? '🐶' : '🐱';
    const message = encodeURIComponent(
      `Olá Clínica Veterinária Cuidado Animal! Gostaria de agendar um horário:\n\n` +
      `🐾 Pet: ${petName} (${petEmoji} ${petType === 'dog' ? 'Cão' : 'Gato'})\n` +
      `🙋 Tutor: ${ownerName}\n` +
      `📞 Contato: ${ownerPhone}\n` +
      `🩺 Serviço: ${selectedService.toUpperCase()}\n` +
      `📆 Data sugerida: ${selectedDate}\n` +
      `⏰ Horário: ${selectedTime}\n\n` +
      `Por favor, me confirmem se este horário está disponível! Obrigado.`
    );
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
    onClose();
    // reset
    setStep(1);
    setPetName('');
    setOwnerName('');
    setOwnerPhone('');
    setSelectedDate('');
    setSelectedTime('');
    setAnimSuccess(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark persistent backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-xs"
      />

      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="relative bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-gray-100 z-10"
      >
        {/* Header Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 transition-colors bg-gray-100 rounded-full p-1.5"
        >
          <X className="w-5 h-5" />
        </button>

        {!animSuccess ? (
          <div className="p-6 sm:p-8">
            {/* Modal Heading */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-full bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
                <Calendar className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-xl font-display font-bold text-gray-900">
                  Agende Atendimento
                </h3>
                <p className="text-xs text-gray-500">
                  Passo {step} de 3 - Sem compromisso fiador
                </p>
              </div>
            </div>

            {/* Step Progress indicators */}
            <div className="flex gap-2 mb-6 h-1 w-full bg-gray-100 rounded-full overflow-hidden">
              <div className={`h-full bg-[#2563EB] transition-all duration-300 ${
                step === 1 ? 'w-1/3' : step === 2 ? 'w-2/3' : 'w-full'
              }`} />
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* STEP 1: PET INFO */}
              {step === 1 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">
                      Espécie do Pet
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setPetType('dog')}
                        className={`py-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${
                          petType === 'dog' 
                            ? 'border-[#2563EB] bg-[#2563EB]/5 text-[#2563EB]' 
                            : 'border-gray-100 bg-gray-50 hover:bg-gray-100/50 text-gray-500'
                        }`}
                      >
                        <PawPrint className="w-8 h-8" />
                        <span className="text-sm font-semibold">Cãozinho</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPetType('cat')}
                        className={`py-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${
                          petType === 'cat' 
                            ? 'border-[#10B981] bg-[#10B981]/5 text-[#10B981]' 
                            : 'border-gray-100 bg-gray-50 hover:bg-gray-100/50 text-gray-500'
                        }`}
                      >
                        <Heart className="w-8 h-8" />
                        <span className="text-sm font-semibold">Gatinho</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">
                      Nome do Pet
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Mel, Pipoca, Mingau..."
                      value={petName}
                      onChange={(e) => setPetName(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] text-gray-800"
                    />
                  </div>
                </div>
              )}

              {/* STEP 2: TUTOR INFO */}
              {step === 2 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">
                      Tipo de Serviço Desejado
                    </label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] text-gray-800"
                    >
                      <option value="consultas">Consulta Clínica Veterinária</option>
                      <option value="vacinas">Vacinação Completa</option>
                      <option value="cirurgias">Cirurgia ou Castração preventiva</option>
                      <option value="banho-tosa">Banho, Tosa & Escovação</option>
                      <option value="taxidog">Táxi Dog (Busca e Devolve)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">
                      Seu Nome (Tutor)
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Mariana Silva"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] text-gray-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">
                      Seu WhatsApp / Telefone
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(11) 99999-9999"
                      value={ownerPhone}
                      onChange={(e) => setOwnerPhone(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] text-gray-800"
                    />
                  </div>
                </div>
              )}

              {/* STEP 3: DATETIME SELECT */}
              {step === 3 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">
                        Selecione a Data
                      </label>
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] text-gray-850"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">
                        Selecione o Horário
                      </label>
                      <select
                        required
                        value={selectedTime}
                        onChange={(e) => setSelectedTime(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] text-gray-800"
                      >
                        <option value="">-- Escolher --</option>
                        {AVAILABLE_TIMES.map(t => (
                          <option key={t} value={t}>{t} h</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="p-4 bg-[#10B981]/5 rounded-2xl border border-[#10B981]/15 text-xs text-gray-600 space-y-1">
                    <p className="font-semibold text-gray-900 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#10B981]" /> Atendimento Prioritário
                    </p>
                    <p>Agendando aqui, você garante prioridade de recepção sem filas estressantes para o seu amigo.</p>
                  </div>
                </div>
              )}

              {/* Modal Buttons */}
              <div className="flex items-center justify-between gap-3 pt-4 border-t border-gray-100">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="px-5 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    Voltar
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-650 hover:bg-gray-50 transition-colors"
                  >
                    Cancelar
                  </button>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="px-6 py-3 rounded-xl bg-[#2563EB] text-white font-semibold text-sm hover:bg-[#2563EB]/90 transition-colors flex items-center gap-1.5"
                  >
                    Próximo <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-[#10B981] hover:bg-[#10B981]/90 text-white font-semibold text-sm transition-colors flex items-center gap-1.5"
                  >
                    Finalizar Solicitação
                  </button>
                )}
              </div>
            </form>
          </div>
        ) : (
          /* SUCCESS ANIMATION AND MESSAGE SCREEN */
          <div className="p-8 text-center space-y-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#10B981]/10 text-[#10B981]">
              <CheckCircle2 className="w-10 h-10 animate-bounce" />
            </div>

            <div>
              <h3 className="text-2xl font-display font-bold text-gray-900">
                Agendamento Solicitado!
              </h3>
              <p className="text-gray-500 text-sm mt-2 max-w-sm mx-auto">
                Tudo pronto, <strong>{ownerName}</strong>! Agora, conclua o agendamento enviando os detalhes pré-preenchidos diretamente para o nosso suporte no WhatsApp oficial.
              </p>
            </div>

            <button
              onClick={handleWhatsAppRedirect}
              className="w-full bg-[#10B981] hover:bg-[#10B981]/90 text-white font-semibold py-4 px-6 rounded-2xl text-sm transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#10B981]/20"
            >
              <Phone className="w-4 h-4 fill-white" />
              Enviar para WhatsApp Oficial
            </button>

            <button
              onClick={onClose}
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors underline"
            >
              Fechar janela e continuar navegando
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
