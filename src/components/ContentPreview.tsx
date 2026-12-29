import React, { useEffect, useState } from 'react';
import ContentPost from './ContentPost';
import PlanComparison from './PlanComparison';
import { ChevronDown, UserCheck, Lock, Star, Mic, Eye, EyeOff } from 'lucide-react';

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
  ] as const;

  const faqItems = [
    {
      icon: UserCheck,
      colorClasses: 'bg-orange-100 text-orange-500',
      question: 'Você é de verdade?',
      answer: 'Sou eu mesma, a Adriana. As fotos e os vídeos aqui são meus, e o chat privado é direto comigo — sem personagem, sem equipe fingindo ser eu. Se você chegou até aqui, é porque quer o meu conteúdo de verdade, e é isso que você encontra lá dentro.'
    },
    {
      icon: Lock,
      colorClasses: 'bg-blue-100 text-blue-500',
      question: 'Após pagar, vou receber o acesso mesmo?',
      answer: 'Vai. O processo é simples: você informa só seu nome e telefone, gera o pagamento e, assim que ele é confirmado, o acesso é liberado na hora — enviado para o seu WhatsApp e também por redirecionamento aqui na página. Confira se o número do telefone está certinho antes de pagar, porque é para ele que o acesso chega.'
    },
    {
      icon: Star,
      colorClasses: 'bg-purple-100 text-purple-500',
      question: 'Você faz conteúdo exclusivo?',
      answer: 'Faço. No acesso vitalício você desbloqueia todo o conteúdo já postado, os bastidores exclusivos que eu não posto nas redes e o meu chat privado. É o material completo, sem borrão e sem censura de rede social.'
    },
    {
      icon: Mic,
      colorClasses: 'bg-green-100 text-green-500',
      question: 'Você fala meu nome nos conteúdos?',
      answer: 'No chat privado, sim: você pode me pedir e a gente combina diretamente um conteúdo personalizado falando o seu nome. É só chamar no privado depois que seu acesso for liberado.'
    },
    {
      icon: Eye,
      colorClasses: 'bg-red-100 text-red-500',
      question: 'Posso ver o conteúdo antes de pagar?',
      answer: 'O conteúdo completo, não — ele só é liberado depois da confirmação do pagamento, para proteger o material e quem já pagou pelo acesso. Mas as prévias aqui da página já mostram o estilo do que te espera lá dentro, sem borrão.'
    },
    {
      icon: EyeOff,
      colorClasses: 'bg-gray-100 text-gray-500',
      question: 'O pagamento é discreto? Tem mensalidade?',
      answer: 'É discreto e é pagamento único: você informa só nome e telefone, sem mensalidade e sem cobrança recorrente depois. Pagou uma vez, o acesso é seu para sempre — nada de ficar pagando todo mês para continuar vendo.'
    }
  ];

  const [openItem, setOpenItem] = React.useState<number | null>(1);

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
        <h2 className="text-xl font-bold mb-2 text-center">DESBLOQUEAR CONTEÚDOS:</h2>
        <p className="text-center text-gray-600 max-w-2xl lg:max-w-5xl mx-auto mb-4">
          Acesso vitalício completo, pagamento único, sem plano mensal,
          sem cobrança recorrente e sem renovação.
        </p>
        <div className="space-y-3 max-w-2xl mx-auto">
          <div className="text-center">
            <span className="block text-gray-400 text-lg">De <s>197</s></span>
            <span className="block text-3xl max-[410px]:text-[7.3vw] font-bold text-primary-400">Por 97 pesos mexicanos</span>
            <p className="text-sm text-gray-500 mt-1">pagamento único • acesso para sempre</p>
          </div>
          <button type="button" disabled className="btn-gradient disabled:cursor-not-allowed">
            <span className="button-text">Desbloquear tudo para sempre</span>
            <span className="button-price">$97 MXN / único</span>
          </button>
          <ol className="text-sm text-gray-600 space-y-1 pt-2">
            <li><strong>1.</strong> Clique no botão e informe só seu nome e telefone.</li>
            <li><strong>2.</strong> Gere o pagamento e pague com discrição.</li>
            <li><strong>3.</strong> Pagamento confirmado, acesso liberado na hora no seu WhatsApp e por redirecionamento.</li>
          </ol>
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
                    <div className={`w-10 h-10 rounded-full ${item.colorClasses} flex items-center justify-center mr-4 shrink-0`}>
                      <item.icon size={20} />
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
                  className={`grid transition-[grid-template-rows] duration-300 ${
                    openItem === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="p-5 text-gray-600 ml-14">{item.answer}</div>
                  </div>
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
