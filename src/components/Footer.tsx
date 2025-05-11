import React from 'react';
import { Instagram, Twitter, Linkedin, Github, Mail, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-secondary pt-16 pb-8 relative">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-spartan font-semibold mb-4">
              devriqueoliver<span className="text-primary">.</span>
            </h3>
            <p className="text-white mb-4">
              Transformando ideias em experiências digitais com estratégia, estética e performance.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Twitter, Linkedin, Github].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="text-white hover:text-primary transition-colors"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-spartan font-semibold mb-4 text-white">Links Rápidos</h4>
            <ul className="space-y-2">
              {['home', 'services', 'portfolio', 'contact'].map((section) => (
                <li key={section}>
                  <a
                    href={`#${section}`}
                    className="text-white hover:text-primary transition-colors"
                  >
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-spartan font-semibold mb-4 text-white">Serviços</h4>
            <ul className="space-y-2">
              {['Site Responsivo', 'Landing Pages', 'E-commerce', 'Suporte Técnico'].map(
                (service) => (
                  <li key={service}>
                    <a href="#" className="text-white hover:text-primary transition-colors">
                      {service}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-spartan font-semibold mb-4 text-white">Contato</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-white">
                <Mail size={16} />
                <span>contato@devriqueoliver.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-white/50 text-sm">
          <p>© {currentYear} devriqueoliver. Todos os direitos reservados.</p>
        </div>
      </div>

      {/* Botão Voltar ao Topo */}
      <button
        onClick={scrollToTop}
        aria-label="Voltar ao topo"
        className="absolute bottom-6 right-6 bg-primary text-background p-3 rounded-full shadow-lg transition-all hover:bg-primary/90"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
};

export default Footer;
