import React from 'react';
import { Shield, Award, Users, Clock } from 'lucide-react';

export function TrustSignals() {
  const signals = [
    {
      icon: Shield,
      title: 'Certificações',
      items: ['ISO 27001', 'SOC 2 Type II', 'LGPD Compliance']
    },
    {
      icon: Award,
      title: 'Prêmios',
      items: ['Melhor Inovação 2024', 'Top Security Solution', 'Excellence Award']
    },
    {
      icon: Users,
      title: 'Clientes',
      items: ['500+ Empresas', '2000+ Residências', '99% Satisfação']
    },
    {
      icon: Clock,
      title: 'Experiência',
      items: ['10+ Anos', '50+ Especialistas', '24/7 Suporte']
    }
  ];

  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Confiança Comprovada
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Nossa credibilidade é construída através de certificações rigorosas e resultados comprovados
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {signals.map((signal, idx) => (
            <div key={idx} className="text-center group">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 transition-colors duration-300">
                <signal.icon className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-bold text-gray-900 mb-3">{signal.title}</h3>
              <ul className="space-y-1">
                {signal.items.map((item, i) => (
                  <li key={i} className="text-sm text-gray-600">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}