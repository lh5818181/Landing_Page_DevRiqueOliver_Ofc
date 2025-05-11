import React, { useState } from 'react';
import { Send, Lock } from 'lucide-react';

const LeadForm: React.FC = () => {
  const [formData, setFormData] = useState({
    description: '',
    email: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ description: '', email: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    }, 1000);
  };
  
  return (
    <section className="section-padding bg-secondary diagonal-divider">
      <div className="container">
        <div className="bg-accent/5 rounded-2xl p-8 md:p-10 backdrop-blur-sm max-w-3xl mx-auto border border-accent/10">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Envie seu <span className="text-accent">briefing</span> em 2 minutos
            </h2>
            <p className="text-white/80">
              Receba o checklist completo para criar um site que converte (100% grátis)
            </p>
          </div>
          
          {submitted ? (
            <div className="bg-primary/10 text-primary p-6 rounded-lg text-center">
              <h3 className="text-xl font-semibold mb-2">Checklist Enviado!</h3>
              <p>Verifique seu email para acessar seu checklist personalizado.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="description" className="block mb-2 font-medium">
                  Descreva seu projeto
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Descreva seu projeto em até 200 caracteres..."
                  className="w-full bg-background border border-white/10 rounded-lg p-4 text-white focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  rows={4}
                  maxLength={200}
                  required
                />
                <div className="text-right text-sm text-white/60 mt-1">
                  {formData.description.length}/200
                </div>
              </div>
              
              <div className="mb-6">
                <label htmlFor="email" className="block mb-2 font-medium">
                  Seu melhor e-mail
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  className="w-full bg-background border border-white/10 rounded-lg p-4 text-white focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  required
                />
              </div>
              
              <button
                type="submit"
                className="btn-accent w-full flex items-center justify-center"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span>Enviando...</span>
                ) : (
                  <>
                    <span>Enviar checklist</span>
                    <Send size={18} className="ml-2" />
                  </>
                )}
              </button>
              
              <div className="mt-4 text-center text-sm text-white/60 flex items-center justify-center">
                <Lock size={14} className="mr-1" />
                <span>Nenhum e-mail indesejado.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default LeadForm;