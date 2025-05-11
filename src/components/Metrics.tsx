import React from 'react';
import { Code, Users, Server } from 'lucide-react';
import CountUp from 'react-countup';

interface MetricCardProps {
  icon: React.ReactNode;
  value: number;
  label: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ icon, value, label }) => {
  return (
    <div className="bg-secondary rounded-lg p-6 md:p-8 flex items-center transition-all hover:shadow-[0_0_15px_rgba(0,191,255,0.15)]">
      <div className="mr-5 text-primary">{icon}</div>
      <div>
        <div className="text-3xl md:text-4xl font-bold mb-1">
          <CountUp end={value} duration={2} separator="+" />
        </div>
        <div className="text-white text-sm">{label}</div>
      </div>
    </div>
  );
};

const Metrics: React.FC = () => {
  return (
    <section id="metrics" className="section-padding bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-spartan font-semibold mb-4">
            Resultados <span className="text-primary">comprovados</span>
          </h2>
          <p className="text-white mb-8">
            Números que demonstram nossa experiência e compromisso com a qualidade
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MetricCard icon={<Code size={32} />} value={40} label="Sites entregues" />
          <MetricCard icon={<Users size={32} />} value={30} label="Clientes satisfeitos" />
          <MetricCard icon={<Server size={32} />} value={99} label="Uptime garantido (%)" />
        </div>
      </div>
    </section>
  );
};

export default Metrics;
