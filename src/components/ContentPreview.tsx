import React, { useEffect, useState } from 'react';
import ContentPost from './ContentPost';
import PlanComparison from './PlanComparison';
import { ChevronDown, UserCheck, Lock, Star, Mic, Eye } from 'lucide-react';

const ContentPreview: React.FC = () => {
  const profileImage = '/avatar-feed.webp';
  const [isMobile, setIsMobile] = useState(false);
  
  // Detectando tamanho da tela ao carregar e redimensionar
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768); // 768px é o breakpoint 'md' no Tailwind
    };
    
    // Verificando inicialmente
    checkIfMobile();
    
    // Adicionando listener para redimensionamento
    window.addEventListener('resize', checkIfMobile);
    
    // Limpeza ao desmontar
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);
  
  const posts = [
    {
      id: 1,
      date: 'Ontem',
      imageUrl: '/preview-referencia.webp',
      profileImage: profileImage,
      hasWatermark: false,
      type: 'image'
    },
    {
      id: 2,
      date: 'Há 2 dias',
      imageUrl: '/preview-referencia.webp',
      profileImage: profileImage,
      hasWatermark: false,
      type: 'image'
    },
    {
      id: 3,
      date: 'Há 4 dias',
      imageUrl: '/preview-referencia.webp',
      profileImage: profileImage,
      hasWatermark: false,
      type: 'video'
    },
  ];

  const faqItems = [
    {
      icon: UserCheck,
      color: 'orange',
      question: 'Você é de verdade?',
      answer: 'Sim! Eu sou 100% real. Depois do pagamento, confiro pessoalmente seu e-mail para liberar seu acesso completo e adicionar você à minha lista VIP.'
    },
    {
      icon: Lock,
      color: 'blue',
      question: 'Após pagar, vou receber o acesso mesmo?',
      answer: 'Sim! Assim que o pagamento for confirmado, você recebe o acesso no seu e-mail. É rápido, seguro e sem enrolação.'
    },
    {
      icon: Star,
      color: 'purple',
      question: 'Você faz conteúdo exclusivo?',
      answer: 'Sim! No plano vitalício, além dos conteúdos exclusivos, também preparo materiais personalizados para quem é VIP. Tudo feito com muito carinho.'
    },
    {
      icon: Mic,
      color: 'green',
      question: 'Você fala meu nome nos conteúdos?',
      answer: 'Sim! Para quem adquire o plano VIP, posso gravar vídeos ou fazer chamadas (vídeo ou áudio) dizendo seu nome e trocando ideia de forma carinhosa.'
    },
    {
      icon: Eye,
      color: 'red',
      question: 'Posso ver o conteúdo antes de pagar?',
      answer: 'Não. Para manter a exclusividade e a segurança dos assinantes, o conteúdo completo só é liberado após a confirmação do pagamento. Mas você já viu 3 prévias gratuitas para ter uma noção real do que te espera!'
    }
  ];

  const [openItem, setOpenItem] = React.useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenItem(openItem === index ? null : index);
  };

  return (
    <div className="container mx-auto px-4 pb-8">
      <div className="space-y-6">
        {posts.map(post => (
          <ContentPost 
            key={post.id}
            date={post.date}
            imageUrl={post.imageUrl}
            profileImage={post.profileImage}
            hasWatermark={post.hasWatermark}
            type={post.type}
          />
        ))}
      </div>
      
      <div className="mt-8">
        <PlanComparison />
      </div>
      
      <div className="mt-8 pb-4">
        <h2 className="text-xl font-bold mb-4 text-center">DESBLOQUEAR CONTEÚDOS:</h2>
        <div className="space-y-3 max-w-2xl mx-auto">
          <a href="https://pay.pagamentosecure.com/checkout/7f5822b1-985b-413a-a1b0-e9f10638d24d" className="btn-gradient">
            <span className="button-text">Desbloquear Tudo Agora</span>
            <span className="button-price">R$ 19,90 / Mês</span>
          </a>
          <a href="https://pay.pagamentosecure.com/checkout/32d37e89-333c-479c-949d-ae9bdff4a385" className="btn-gradient">
            <span className="button-text">Quero acesso VIP</span>
            <span className="button-price">R$ 39,90 / Vitalício</span>
          </a>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto mt-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-400 mb-4">
              {isMobile ? (
                // Versão para mobile
                <>
                  Tudo Que Você <br /> Precisa Saber
                </>
              ) : (
                // Versão para desktop
                <>
                  Tudo Que Você Precisa Saber
                </>
              )}
            </h2>
            <p className="text-gray-600">Antes de garantir seu acesso!</p>
          </div>
          
          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                <button
                  className={`w-full p-5 flex justify-between items-center ${openItem === index ? 'bg-primary-50' : ''}`}
                  onClick={() => toggleAccordion(index)}
                >
                  <div className="flex items-center">
                    <div className={`w-10 h-10 rounded-full bg-${item.color}-100 flex items-center justify-center mr-4`}>
                      <item.icon className={`text-${item.color}-500`} size={20} />
                    </div>
                    <h3 className="font-semibold text-gray-800 text-left">{item.question}</h3>
                  </div>
                  <ChevronDown
                    className={`text-gray-400 transition-transform duration-300 ${
                      openItem === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openItem === index ? 'max-h-48' : 'max-h-0'
                  }`}
                >
                  <div className="p-5 text-gray-600 ml-14">{item.answer}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <p className="text-center mt-6 text-sm max-w-2xl mx-auto text-gray-700">
          Este conteúdo é destinado <strong>exclusivamente para maiores de 18 anos.</strong> Ele pode conter temas explícitos de natureza sexual, sendo inapropriado para menores. Ao prosseguir, você declara que tem pelo menos 18 anos e está ciente da natureza do material apresentado.
        </p>
      </div>
    </div>
  );
};

export default ContentPreview;