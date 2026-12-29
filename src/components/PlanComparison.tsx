import React from 'react';
import { Check, X } from 'lucide-react';

const PlanComparison: React.FC = () => {
  const benefits = [
    { name: 'Acesso ao Conteúdo Completo', monthly: true, vip: true },
    { name: 'Acesso ao Chat Privado', monthly: false, vip: true },
    { name: 'Conteúdo Exclusivo de Bastidores', monthly: false, vip: true },
    { name: 'Acesso Vitalício Sem Mensalidade', monthly: false, vip: true },
    { name: 'Atendimento Prioritário no Privado', monthly: false, vip: true },
    { name: 'Garantia de Acesso Seguro', monthly: true, vip: true },
  ];

  return (
    <div className="w-full bg-gray-50 px-4 py-8 sm:px-6 lg:px-8 rounded-lg">
      <h2 className="text-2xl text-center text-primary-400 font-bold mb-6">
        Escolha como você quer desbloquear tudo agora 👇
      </h2>

      <div className="flex flex-col gap-4 max-w-4xl mx-auto">
        <div className="grid grid-cols-3 text-center rounded-lg overflow-hidden">
          <div className="bg-white font-bold p-4">Benefícios</div>
          <div className="bg-primary-50 font-bold text-primary-400 p-4">Plano Mensal</div>
          <div className="bg-primary-100 font-bold text-primary-400 p-4">Plano VIP Vitalício</div>
        </div>

        {benefits.map((benefit, index) => (
          <div key={index} className={`grid grid-cols-3 rounded-lg overflow-hidden ${index % 2 === 0 ? 'bg-white' : 'bg-white'}`}>
            <div className="p-3 flex items-center justify-center text-center">{benefit.name}</div>
            <div className="p-3 flex items-center justify-center">
              {benefit.monthly ? (
                <Check className="w-5 h-5 text-green-500" />
              ) : (
                <X className="w-5 h-5 text-red-500" />
              )}
            </div>
            <div className="p-3 flex items-center justify-center">
              {benefit.vip ? (
                <Check className="w-5 h-5 text-green-500" />
              ) : (
                <X className="w-5 h-5 text-red-500" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlanComparison;