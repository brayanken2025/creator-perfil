import React from 'react';
import { Check, X } from 'lucide-react';

const PlanComparison: React.FC = () => {
  const rows = [
    {
      label: 'Conteúdo completo',
      without: 'Continua bloqueado para você',
      withAccess: 'Desbloqueado para sempre',
    },
    {
      label: 'Fotos e vídeos',
      without: 'Só as prévias borradas daqui da página',
      withAccess: 'Todo o conteúdo já postado, sem borrão',
    },
    {
      label: 'Chat privado',
      without: 'Sem acesso ao meu privado',
      withAccess: 'Chat privado direto comigo',
    },
    {
      label: 'Bastidores exclusivos',
      without: 'Fica de fora do que não posto nas redes',
      withAccess: 'Conteúdo exclusivo de bastidores incluído',
    },
    {
      label: 'Atendimento no privado',
      without: 'Sem atendimento prioritário',
      withAccess: 'Atendimento prioritário no privado',
    },
    {
      label: 'Mensalidade',
      without: 'Precisa decidir de novo depois',
      withAccess: 'Pagamento único — sem mensalidade',
    },
  ];

  const cellClass = 'p-3 flex self-center justify-center gap-0.5 min-[390px]:gap-1 md:gap-2';
  const iconClass = 'size-3.5 mt-[3px] min-[390px]:size-4 min-[390px]:mt-0.5 md:size-5 md:mt-0 shrink-0';

  return (
    <div className="w-full bg-gray-50 px-4 py-8 sm:px-6 lg:px-8 rounded-lg">
      <h2 className="text-2xl text-center text-primary-400 font-bold mb-3">
        Você pode continuar só olhando as prévias… ou desbloquear tudo de uma vez 👇
      </h2>
      <p className="text-center text-gray-600 max-w-2xl lg:max-w-4xl lg:text-balance mx-auto mb-6">
        Não tem plano mensal para confundir sua decisão. É um pagamento único e o
        acesso fica seu para sempre: sem cobrança todo mês, sem renovação e sem
        medo de perder o conteúdo quando o mês virar.
      </p>

      <div className="flex flex-col gap-4 max-w-4xl mx-auto lg:[&_.grid]:grid-cols-[2fr_3fr_3fr] max-sm:[overflow-wrap:anywhere]
        max-[500px]:[&_.grid]:grid-cols-[30%_33%_37%] max-[480px]:[&_.grid>div]:px-1
        max-[420px]:-mx-4 max-[389px]:text-sm max-[389px]:[&_.grid>div]:px-0.5
        max-[350px]:-mx-6 max-[350px]:[&_span]:text-[13px]">
        <div className="grid grid-cols-3 text-center rounded-lg overflow-hidden">
          <div className="bg-white font-bold p-4">Benefícios</div>
          <div className="bg-gray-100 font-bold text-gray-500 p-4">Se você não entrar</div>
          <div className="bg-primary-100 font-bold text-primary-400 p-4">Acesso Vitalício Completo</div>
        </div>

        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-3 rounded-lg overflow-hidden bg-white">
            <div className="p-3 flex items-center justify-center text-center font-medium">{row.label}</div>
            <div className={`${cellClass} text-gray-500`}>
              <X className={`${iconClass} text-red-500`} />
              <span className="text-sm md:text-balance">{row.without}</span>
            </div>
            <div className={cellClass}>
              <Check className={`${iconClass} text-green-500`} />
              <span className="text-sm md:text-balance">{row.withAccess}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlanComparison;
