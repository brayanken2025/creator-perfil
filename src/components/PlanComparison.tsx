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

  return (
    <div className="w-full bg-gray-50 px-4 py-8 sm:px-6 lg:px-8 rounded-lg">
      <h2 className="text-2xl text-center text-primary-400 font-bold mb-3">
        Você pode continuar só olhando as prévias… ou desbloquear tudo de uma vez 👇
      </h2>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-6">
        Não tem plano mensal para confundir sua decisão. É um pagamento único e o
        acesso fica seu para sempre: sem cobrança todo mês, sem renovação e sem
        medo de perder o conteúdo quando o mês virar.
      </p>

      <div className="flex flex-col gap-4 max-w-4xl mx-auto max-[389px]:-mx-4 max-[389px]:text-sm max-[389px]:[&_.grid>div]:px-1 max-[389px]:[overflow-wrap:anywhere] max-[350px]:[&_span]:text-[13px]">
        <div className="grid grid-cols-3 text-center rounded-lg overflow-hidden">
          <div className="bg-white font-bold p-4">Benefícios</div>
          <div className="bg-gray-100 font-bold text-gray-500 p-4">Se você não entrar</div>
          <div className="bg-primary-100 font-bold text-primary-400 p-4">Acesso Vitalício Completo</div>
        </div>

        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-3 rounded-lg overflow-hidden bg-white">
            <div className="p-3 flex items-center justify-center text-center font-medium">{row.label}</div>
            <div className="p-3 flex flex-col items-center justify-center text-center text-gray-500">
              <X className="w-5 h-5 text-red-500 mb-1" />
              <span className="text-sm">{row.without}</span>
            </div>
            <div className="p-3 flex flex-col items-center justify-center text-center">
              <Check className="w-5 h-5 text-green-500 mb-1" />
              <span className="text-sm">{row.withAccess}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-gray-600 max-w-2xl mx-auto mt-6">
        Por isso o vitalício: você paga uma vez, entra agora e não precisa pensar
        nisso de novo. Simples assim.
      </p>
    </div>
  );
};

export default PlanComparison;
