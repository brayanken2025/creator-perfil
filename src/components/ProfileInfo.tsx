import React, { useState } from 'react';

const ProfileInfo: React.FC = () => {
  const [bioExpanded, setBioExpanded] = useState(false);

  const toggleBio = () => {
    setBioExpanded(!bioExpanded);
  };

  return (
    <div className="mx-auto w-full max-w-[960px] px-4 mt-4 sm:mt-2">
      <div className="min-w-0">
        {/* Profile Name and Verification */}
        <div className="flex items-center">
          <h1 className="text-2xl font-bold">Adriana Rodrigues</h1>
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="#1DA1F2" 
            className="w-6 h-6 ml-2"
          >
            <path 
              fillRule="evenodd" 
              d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.49 4.49 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" 
              clipRule="evenodd" 
            />
          </svg>
        </div>
        
        {/* Username */}
        <div className="text-gray-500 mt-1">
          @adriana_oficial
        </div>
        
        {/* Bio with Read More toggle */}
        <div className="mt-3 mb-8 sm:mb-10">
          <p className={`text-hidden ${bioExpanded ? 'expanded' : ''}`}>
            ✨ Oi amor, sou a Adriana — de verdade, sem personagem e sem enrolação. Aqui é o meu conteúdo adulto completo, direto comigo: o que eu não posto nas redes, meus bastidores e meu chat privado. 😏💌 Pagamento único, sem mensalidade, e o acesso libera na hora que o pagamento confirma. Respondo rapidinho e trato com atenção… o resto você descobre lá dentro. 💋
          </p>
          <button 
            onClick={toggleBio} 
            className="read-more mt-1"
          >
            {bioExpanded ? 'Ler menos' : 'Ler mais'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileInfo;