import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Bot, Cpu, Zap, Shield } from 'lucide-react'; // Corrigido: Shield importado
import { LiveThreatScanner } from './LiveThreatScanner';

export function Demo() {
  return (
    <section id="demo" className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Header da seção */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 rounded-full px-4 py-2 text-sm font-medium mb-4">
            <Bot className="w-4 h-4" />
            Tecnologia em Ação
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Veja Nossa IA Trabalhando
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Teste em tempo real como nossa inteligência artificial analisa e
            classifica ameaças de segurança.
          </p>
        </div>

        {/* Demo interativo */}
        <div className="max-w-4xl mx-auto">
          <Card className="rounded-3xl shadow-2xl border-0 overflow-hidden bg-gradient-to-br from-white to-gray-50">
            <CardHeader className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-8">
              <CardTitle className="text-2xl flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-white" />
                </div>
                Sistema de Análise de Ameaças
              </CardTitle>
              <p className="text-gray-300 mt-2">
                Nossa IA processa milhares de eventos por segundo, identificando
                padrões suspeitos instantaneamente
              </p>
            </CardHeader>
            <CardContent className="p-8">
              <LiveThreatScanner />
            </CardContent>
          </Card>
        </div>

        {/* Métricas de performance */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
          {[
            {
              icon: Zap,
              metric: '< 100ms',
              label: 'Tempo de Análise',
              desc: 'Detecção instantânea',
            },
            {
              icon: Cpu,
              metric: '99.9%',
              label: 'Precisão da IA',
              desc: 'Quase zero falsos positivos',
            },
            {
              icon: Shield,
              metric: '24/7',
              label: 'Monitoramento',
              desc: 'Proteção contínua',
            },
          ].map((item, idx) => (
            <Card
              key={idx}
              className="text-center p-6 hover:shadow-lg transition-all duration-300 border-t-4 border-blue-600"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {item.metric}
              </div>
              <div className="font-semibold text-gray-800 mb-1">
                {item.label}
              </div>
              <div className="text-sm text-gray-600">{item.desc}</div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
