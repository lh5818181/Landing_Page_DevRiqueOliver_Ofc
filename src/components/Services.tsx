import React from 'react';
import { Smartphone, PaintBucket, Rocket, Cloud } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => {
  return (
    <div className="card group hover:shadow-[0_0_15px_rgba(0,191,255,0.15)]">
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-all">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-white">{description}</p>
    </div>
  );
};

const Services: React.FC = () => {
  const services = [
    {
      icon: <Smartphone size={24} />,
      title: 'Site Responsivo',
      description:
        'Seu site funciona perfeitamente em qualquer dispositivo, do smartphone ao desktop, garantindo a melhor experiência para seus usuários.',
    },
    {
      icon: <PaintBucket size={24} />,
      title: 'Design Estratégico',
      description:
        'Layouts pensados para engajar seu público e convertê-los em clientes, com uma estética moderna e alinhada ao seu negócio.',
    },
    {
      icon: <Rocket size={24} />,
      title: 'Performance Otimizada',
      description:
        'Código limpo e otimizado para garantir carregamento rápido e melhor posicionamento nos motores de busca.',
    },
    {
      icon: <Cloud size={24} />,
      title: 'Deploy & Manutenção',
      description:
        'Seu site no ar com domínio, hospedagem e suporte técnico para manter tudo funcionando perfeitamente.',
    },
  ];

  return (
    <section id="services" className="section-padding bg-background diagonal-divider">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Serviços <span className="text-primary">especializados</span>
          </h2>
          <p className="text-white mb-8">
            Desenvolvimento web focado em resultados, com atenção aos detalhes e compromisso com a qualidade.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
