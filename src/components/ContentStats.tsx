import React from 'react';
import { Shield } from 'lucide-react';

const ContentStats: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-4 border-t border-gray-200">
      {/* Security notice with shield icon */}
      <div className="mx-auto max-w-2xl lg:max-w-5xl rounded-lg p-3 flex items-center justify-center">
        <Shield className="mr-2 text-gray-700 lg:shrink-0" size={20} />
        <span className="font-medium text-center">Acesso completo direto com a criadora, pagamento único, sem mensalidade. Liberação imediata após a confirmação.</span>
      </div>
      
      <hr className="my-4 border-gray-200" />
    </div>
  );
};

export default ContentStats;
