import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Play, Shield, CheckCircle } from 'lucide-react';
import heroImage from '../assets/inteligencia-artificial-na-fotografia-scaled.jpg';

const phrases = [
  'Proteção Inteligente 24/7',
  'Detecção Instantânea de Ameaças',
  'Monitoramento Avançado por IA',
  'Segurança de Nível Empresarial',
];

const stats = [
  { number: '99.9%', label: 'Precisão na Detecção' },
  { number: '24/7', label: 'Monitoramento Contínuo' },
  { number: '<2s', label: 'Tempo de Resposta' },
  { number: '500+', label: 'Clientes Protegidos' },
];

export function Hero() {
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentPhrase((prev) => (prev + 1) % phrases.length);
        setFade(true);
      }, 500);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const scrollToDemo = () => {
    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay gradiente profissional */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/60"></div>

      <div className="relative z-10 text-center px-6 lg:px-16 max-w-6xl">
        {/* Badge de credibilidade */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
          <Shield className="w-4 h-4 text-green-400" />
          <span className="text-white text-sm font-medium">Certificado ISO 27001</span>
        </div>

        {/* Título principal com gradiente premium */}
        <h1
          className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 tracking-tight leading-tight"
          style={{
            background: 'linear-gradient(135deg, #ffffff, #e2e8f0, #ffffff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 4px 12px rgba(0,0,0,0.3)',
          }}
        >
          Safe Watch AI
        </h1>

        {/* Subtítulo animado */}
        <div className="h-16 mb-8">
          <p
            className={`text-xl md:text-2xl text-gray-100 font-light leading-relaxed transition-opacity duration-500 ${
              fade ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="font-semibold text-blue-300">{phrases[currentPhrase]}</span>
            <br />
            Proteja seu patrimônio com tecnologia de ponta
          </p>
        </div>

        {/* Benefícios principais */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {['Instalação Gratuita', 'Suporte 24/7', 'Sem Mensalidade no 1º Mês'].map((benefit) => (
            <div key={benefit} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-white text-sm font-medium">{benefit}</span>
            </div>
          ))}
        </div>

        {/* CTAs principais */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button 
            onClick={scrollToContact}
            className="text-lg px-8 py-4 font-semibold rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105"
          >
            Solicitar Demonstração Gratuita
          </Button>
          <Button 
            onClick={scrollToDemo}
            variant="outline" 
            className="text-lg px-8 py-4 font-semibold rounded-xl bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 transition-all duration-300"
          >
            <Play className="w-5 h-5 mr-2" />
            Ver Demo ao Vivo
          </Button>
        </div>

        {/* Estatísticas impressionantes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                {stat.number}
              </div>
              <div className="text-sm text-gray-300 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}