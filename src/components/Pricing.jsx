import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

import { Check, Star, Zap, Crown, Shield } from 'lucide-react';

export function Pricing() {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const plans = [
    {
      name: 'Residencial',
      icon: Shield,
      price: billingCycle === 'monthly' ? 'R$ 89' : 'R$ 79',
      originalPrice: billingCycle === 'monthly' ? 'R$ 149' : 'R$ 139',
      period: billingCycle === 'monthly' ? '/mês' : '/mês (anual)',
      description: 'Perfeito para casas e pequenos comércios',
      features: [
        'Até 4 câmeras HD',
        'Detecção de movimento por IA',
        'Alertas via WhatsApp',
        'Armazenamento 30 dias',
        'App móvel completo',
        'Suporte técnico',
      ],
      popular: false,
      discount: '40% OFF',
    },
    {
      name: 'Empresarial',
      icon: Star,
      price: billingCycle === 'monthly' ? 'R$ 189' : 'R$ 169',
      originalPrice: billingCycle === 'monthly' ? 'R$ 299' : 'R$ 279',
      period: billingCycle === 'monthly' ? '/mês' : '/mês (anual)',
      description: 'Ideal para empresas e estabelecimentos',
      features: [
        'Até 12 câmeras 4K',
        'Reconhecimento facial avançado',
        'Alertas multi-canal',
        'Armazenamento 90 dias',
        'Dashboard web completo',
        'Relatórios detalhados',
        'Integração com sistemas',
        'Suporte prioritário',
      ],
      popular: true,
      discount: '37% OFF',
    },
    {
      name: 'Enterprise',
      icon: Crown,
      price: 'Sob consulta',
      originalPrice: null,
      period: '',
      description: 'Soluções customizadas para grandes empresas',
      features: [
        'Câmeras ilimitadas',
        'IA personalizada',
        'Integração completa',
        'Armazenamento ilimitado',
        'SLA garantido',
        'Suporte dedicado',
        'Treinamento da equipe',
        'Consultoria especializada',
      ],
      popular: false,
      discount: 'Personalizado',
    },
  ];

  const scrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="planos"
      className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50"
    >
      <div className="container mx-auto px-6 lg:px-16">
        {/* Header da seção */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 rounded-full px-4 py-2 text-sm font-medium mb-4">
            <Zap className="w-4 h-4" />
            Oferta Limitada
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Planos que Cabem no seu Orçamento
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Escolha o plano ideal para suas necessidades. Todos incluem
            instalação gratuita e garantia total.
          </p>

          {/* Toggle de billing */}
          <div className="inline-flex bg-white rounded-full p-1 shadow-md">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Mensal
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                billingCycle === 'yearly'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Anual (2 meses grátis)
            </button>
          </div>
        </div>

        {/* Cards de preços */}
        <div className="grid gap-8 lg:grid-cols-3 max-w-7xl mx-auto">
          {plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`relative overflow-hidden rounded-3xl transition-all duration-500 hover:scale-105 ${
                plan.popular
                  ? 'border-2 border-blue-500 shadow-2xl bg-gradient-to-br from-white to-blue-50'
                  : 'border border-gray-200 shadow-lg hover:shadow-xl bg-white'
              }`}
            >
              {/* Badge de popular */}
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center py-3 font-semibold text-sm">
                  ⭐ MAIS POPULAR - MELHOR CUSTO-BENEFÍCIO
                </div>
              )}

              {/* Badge de desconto */}
              {plan.discount && (
                <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {plan.discount}
                </div>
              )}

              <CardHeader
                className={`text-center ${
                  plan.popular ? 'pt-16' : 'pt-8'
                } pb-4`}
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                  <plan.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </CardTitle>
                <p className="text-gray-600 text-sm mb-4">{plan.description}</p>

                {/* Preço */}
                <div className="mb-4">
                  {plan.originalPrice && (
                    <div className="text-lg text-gray-400 line-through mb-1">
                      {plan.originalPrice}
                    </div>
                  )}
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold text-gray-900">
                      {plan.price}
                    </span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="px-8 pb-8">
                {/* Lista de features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  onClick={scrollToContact}
                  className={`w-full py-4 font-semibold rounded-xl transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-blue-800'
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                >
                  {plan.name === 'Enterprise'
                    ? 'Falar com Especialista'
                    : 'Começar Agora'}
                </Button>

                {/* Garantia */}
                <p className="text-center text-xs text-gray-500 mt-4">
                  ✅ Garantia de 30 dias • Cancelamento gratuito
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call-to-action adicional */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Não tem certeza qual plano escolher?
            </h3>
            <p className="text-gray-600 mb-6">
              Nossos especialistas podem ajudar você a encontrar a solução
              perfeita para suas necessidades.
            </p>
            <Button
              onClick={scrollToContact}
              variant="outline"
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold px-8 py-3"
            >
              Falar com Consultor Gratuito
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
