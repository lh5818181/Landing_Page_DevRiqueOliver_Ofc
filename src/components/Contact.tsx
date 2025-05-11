import React from 'react';
import { Instagram, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="section-padding bg-background fade-up">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-spartan font-semibold mb-6">
            Pronto para transformar sua <span className="text-primary">presença digital</span>?
          </h2>

          <p className="text-white mb-8 md:text-lg">
            Seu site é mais que uma vitrine digital — é uma ferramenta de conversão e autoridade. 
            Vamos criar uma experiência que encante seus visitantes e os transforme em clientes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent inline-flex items-center justify-center transition-all hover:shadow-[0_0_15px_rgba(161,0,255,0.5)]"
            >
              <Instagram size={20} className="mr-2" />
              <span>Me chamar no Instagram</span>
            </a>

            <a
              href="#services"
              className="btn-primary inline-flex items-center justify-center transition-all hover:shadow-[0_0_15px_rgba(0,191,255,0.5)]"
            >
              <span>Ver serviços</span>
              <ArrowRight size={20} className="ml-2" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
