import React, { useState, useEffect } from 'react';
import { Tab } from '../types';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('services');
  const tabs: { id: Tab; label: string }[] = [
    { id: 'services', label: 'Serviços' },
    { id: 'portfolio', label: 'Portfólio' },
    { id: 'process', label: 'Como Funciona' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((current) => {
        const idx = tabs.findIndex((t) => t.id === current);
        return tabs[(idx + 1) % tabs.length].id;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const tabContent = {
    services: (
      <div className="animate-in">
        <h3 className="text-xl md:text-2xl mb-4 text-primary">
          Desenvolvimento Web Completo
        </h3>
        <p className="mb-6">Sites responsivos, landing pages e aplicações web com design moderno e ótimo desempenho.</p>
        <ul className="space-y-2 mb-6">
          {[
            'Sites otimizados para conversão',
            'Código limpo e performance',
            'Design responsivo para todos dispositivos',
          ].map((item, i) => (
            <li key={i} className="flex items-start">
              <span className="text-primary mr-2">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
    portfolio: (
      <div className="animate-in">
        <h3 className="text-xl md:text-2xl mb-4 text-primary">Projetos Recentes</h3>
        <p className="mb-6">Do e-commerce ao institucional, cada projeto é desenvolvido com foco em resultados.</p>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-secondary rounded-md aspect-video"></div>
          <div className="bg-secondary rounded-md aspect-video"></div>
        </div>
      </div>
    ),
    process: (
      <div className="animate-in">
        <h3 className="text-xl md:text-2xl mb-4 text-primary">Processo Simplificado</h3>
        <p className="mb-6">Do briefing à entrega, um processo claro e transparente.</p>
        <ol className="space-y-2 mb-6">
          {[
            'Briefing e planejamento',
            'Design e aprovação',
            'Desenvolvimento e testes',
            'Entrega e suporte',
          ].map((step, i) => (
            <li key={i} className="flex items-start">
              <span className="text-primary mr-2 font-bold">{i + 1}.</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    ),
  };

  return (
    <section id="home" className="pt-28 pb-20 md:pt-32 md:pb-28 min-h-screen flex items-center grain">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Seu site não pode ser só bonito. <span className="text-primary">Ele precisa vender.</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white">
              Transformo ideias em experiências digitais com estratégia, estética e performance.
            </p>
            <a href="#services" className="btn-primary inline-flex items-center shadow-lg">
              Quero meu site <ChevronRight size={20} className="ml-1" />
            </a>
            <div className="mt-8 text-primary text-3xl animate-bounce">↓</div>
          </div>
          <div className="bg-secondary rounded-xl p-5 md:p-6">
            <div className="mb-6 border-b border-white/10 flex">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-3 px-4 font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="p-1 min-h-[300px]">{tabContent[activeTab]}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
