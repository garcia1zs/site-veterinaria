import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Truck, MapPin, Check, HelpCircle, Phone, ArrowRight } from 'lucide-react';

interface Neighborhood {
  name: string;
  distanceKm: number;
  priceTaxi: number;
  estimatedTimeMin: number;
}

const NEIGHBORHOODS: Neighborhood[] = [
  { name: 'Centro (Rio Grande da Serra)', distanceKm: 1.5, priceTaxi: 15.00, estimatedTimeMin: 10 },
  { name: 'Ouro Fino Paulista', distanceKm: 4.8, priceTaxi: 25.00, estimatedTimeMin: 18 },
  { name: 'Vila Conde', distanceKm: 2.2, priceTaxi: 18.00, estimatedTimeMin: 12 },
  { name: 'Santa Tereza', distanceKm: 3.1, priceTaxi: 20.00, estimatedTimeMin: 14 },
  { name: 'Jardim Verde', distanceKm: 3.5, priceTaxi: 22.00, estimatedTimeMin: 15 },
  { name: 'Recanto das Flores', distanceKm: 5.2, priceTaxi: 28.00, estimatedTimeMin: 20 }
];

export default function TaxiEstimator({ onBook }: { onBook: () => void }) {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>(NEIGHBORHOODS[0].name);
  const [petSize, setPetSize] = useState<'small' | 'medium' | 'large'>('small');
  const [includeGrooming, setIncludeGrooming] = useState<boolean>(true);

  // Find selected neighborhood specs
  const neighborhood = NEIGHBORHOODS.find(n => n.name === selectedNeighborhood) || NEIGHBORHOODS[0];

  // Base transport prices
  let sizeMultiplier = 1;
  if (petSize === 'medium') sizeMultiplier = 1.2;
  if (petSize === 'large') sizeMultiplier = 1.5;

  const finalTaxiPrice = neighborhood.priceTaxi * sizeMultiplier;
  const groomingPrice = includeGrooming ? (petSize === 'small' ? 70 : petSize === 'medium' ? 90 : 120) : 0;
  const totalPrice = finalTaxiPrice + groomingPrice;

  return (
    <div className="bg-[#2563EB]/5 border border-[#2563EB]/10 rounded-3xl p-6 sm:p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#2563EB]/10 text-[#2563EB]">
            <Truck className="w-3 h-3" /> Conforto & Segurança Porta a Porta
          </span>
          <h3 className="text-2xl font-display font-semibold text-gray-900 mt-2">
            Simulador Táxi Dog
          </h3>
          <p className="text-gray-600 text-sm mt-1">
            Veja a taxa estimada de busca e devolução para o seu endereço em Rio Grande da Serra.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Interactive Panel */}
        <div className="lg:col-span-7 space-y-6">
          {/* Neighborhood Select */}
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-2 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#2563EB]" /> Seu Bairro em Rio Grande da Serra
            </label>
            <select
              value={selectedNeighborhood}
              onChange={(e) => setSelectedNeighborhood(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              {NEIGHBORHOODS.map((item) => (
                <option key={item.name} value={item.name}>
                  {item.name} (~{item.distanceKm} km)
                </option>
              ))}
            </select>
          </div>

          {/* Size Choice */}
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-2">
              Porte do seu Pet
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(['small', 'medium', 'large'] as const).map((size) => {
                const labels = { small: 'Pequeno (Até 10kg)', medium: 'Médio (10-25kg)', large: 'Grande (+25kg)' };
                const isSelected = petSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setPetSize(size)}
                    className={`px-3 py-3 rounded-xl border text-xs font-medium text-center transition-all ${
                      isSelected
                        ? 'border-[#2563EB] bg-[#2563EB]/10 text-[#2563EB] shadow-xs'
                        : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {labels[size]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Combined Services Toggle */}
          <div className="p-4 bg-white rounded-2xl border border-gray-100 flex items-start gap-3">
            <input
              type="checkbox"
              id="includeGrooming"
              checked={includeGrooming}
              onChange={(e) => setIncludeGrooming(e.target.checked)}
              className="mt-1 w-4 h-4 accent-[#2563EB] rounded cursor-pointer"
            />
            <label htmlFor="includeGrooming" className="cursor-pointer select-none">
              <span className="text-sm font-semibold text-gray-900 block">
                Agendar Banho e Tosa Completo junto com o Táxi
              </span>
              <span className="text-xs text-gray-500 block mt-0.5">
                Garante desconto! Buscamos, damos um banho de realeza e devolvemos seu pet sequinho.
              </span>
            </label>
          </div>
        </div>

        {/* Right Summary Card */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-4">
              Resumo do Orçamento
            </h4>
            
            <div className="space-y-4">
              <div className="flex justify-between text-xs text-gray-600 pb-3 border-b border-gray-100">
                <span>Passagem Táxi Dog (Ida + Volta)</span>
                <span className="font-mono font-medium text-gray-900">
                  R$ {finalTaxiPrice.toFixed(2).replace('.', ',')}
                </span>
              </div>

              {includeGrooming && (
                <div className="flex justify-between text-xs text-gray-600 pb-3 border-b border-gray-100">
                  <span>Banho & Spa Premium</span>
                  <span className="font-mono font-medium text-gray-900">
                    R$ {groomingPrice.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              )}

              <div className="flex justify-between text-xs text-gray-600 pb-3 border-b border-gray-100">
                <span>Previsão de Deslocamento</span>
                <span className="font-mono font-medium text-gray-900 text-right">
                  ~ {neighborhood.estimatedTimeMin} minutos
                </span>
              </div>

              <div className="flex justify-between items-baseline pt-2">
                <span className="text-sm font-bold text-gray-900">Total Estimado</span>
                <span className="text-2xl font-display font-extrabold text-[#2563EB]">
                  R$ {totalPrice.toFixed(2).replace('.', ',')}
                </span>
              </div>
            </div>

            {/* Custom Benefits indicators */}
            <div className="mt-6 space-y-2 bg-gray-50 p-3 rounded-xl border border-gray-100">
              <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                Cinto de segurança e caixas de transporte homologadas
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                Motoristas experientes treinados em manejo amigável
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                Ar-condicionado e higienização após cada viagem
              </div>
            </div>
          </div>

          <div className="mt-6">
            <button
              onClick={onBook}
              className="w-full bg-[#2563EB] hover:bg-[#2563EB]/90 text-white font-semibold py-3 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-2"
            >
              Confirmar & Agendar Viagem
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[10px] text-center text-gray-400 mt-2">
              *Valores sujeitos a alteração médica dependendo do estado do pelo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
