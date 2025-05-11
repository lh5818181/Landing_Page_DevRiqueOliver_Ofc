import React, { useEffect } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Metrics from './components/Metrics';
import LeadForm from './components/LeadForm';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    document.title = 'devriqueoliver | Desenvolvimento Web';
  }, []);

  return (
    <div className="min-h-screen bg-background text-white grain">
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Metrics />
      <LeadForm />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
