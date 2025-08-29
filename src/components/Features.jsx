import React from 'react';
import { Shield, Camera, Bell, Cloud, Zap, Users, Lock, BarChart3 } from 'lucide-react';

export function Features() {
  const mainFeatures = [
    {
      icon: Shield,
      title: 'IA de Detecção Avançada',
      desc: 'Algoritmos de machine learning que identificam ameaças com 99.9% de precisão',
      highlight: 'Tecnologia Exclusiva'
    },
    {
      icon: Camera,
      title: 'Reconhecimento Facial',
      desc: 'Identifica pessoas autorizadas e detecta intrusos automaticamente',
      highlight: 'Biometria Avançada'
    },
    {
      icon: Bell,
      title: 'Alertas Inteligentes',
      desc: 'Notificações instantâneas via WhatsApp, SMS e email com análise de contexto',
      highlight: 'Resposta Imediata'
    },
    {
      icon: Cloud,
      title: 'Armazenamento Seguro',
      desc: 'Backup automático em nuvem criptografada com acesso remoto 24/7',
      highlight: 'Dados Protegidos'
    }
  ];

  const additionalFeatures = [
    { icon: Zap, title: 'Instalação Rápida', desc: 'Setup completo em menos de 2 horas' },
    { icon: Users, title: 'Múltiplos Usuários', desc: 'Acesso para toda a família ou equipe' },
    { icon: Lock, title: 'Criptografia Militar', desc: 'Proteção de dados nível bancário' },
    { icon: BarChart3, title: 'Relatórios Detalhados', desc: 'Analytics completos de segurança' }
  ];

  return (
    <section id="recursos" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Header da seção */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 rounded-full px-4 py-2 text-sm font-medium mb-4">
            <Shield className="w-4 h-4" />
            Tecnologia de Ponta
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Recursos que Fazem a Diferença
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Nossa plataforma combina inteligência artificial avançada com hardware de última geração 
            para oferecer a proteção mais completa do mercado.
          </p>
        </div>

        {/* Features principais */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-16">
          {mainFeatures.map((feature, idx) => (
            <div
              key={idx}
              className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-2"
            >
              {/* Badge de destaque */}
              <div className="absolute -top-3 left-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-xs font-semibold px-3 py-1 rounded-full">
                {feature.highlight}
              </div>
              
              {/* Ícone com animação */}
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Features adicionais em grid compacto */}
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Recursos Adicionais Inclusos
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {additionalFeatures.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                  <p className="text-sm text-gray-600">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}