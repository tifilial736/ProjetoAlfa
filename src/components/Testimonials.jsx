import React from 'react';
import { Card, CardContent } from './ui/card';
import { Star, Quote } from 'lucide-react';
import { Button } from './ui/button';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Carlos Silva',
      role: 'Diretor de TI',
      company: 'TechCorp Brasil',
      content:
        'A Safe Watch AI revolucionou nossa segurança. Em 3 meses, detectamos e bloqueamos 47 tentativas de invasão que passariam despercebidas.',
      rating: 5,
      image:
        'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    },
    {
      name: 'Ana Rodrigues',
      role: 'Proprietária',
      company: 'Residencial Premium',
      content:
        'Instalação super rápida e sistema muito intuitivo. Me sinto muito mais segura sabendo que minha casa está protegida 24h.',
      rating: 5,
      image:
        'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    },
    {
      name: 'Roberto Santos',
      role: 'Gerente de Segurança',
      company: 'Shopping Center MG',
      content:
        'O ROI foi impressionante. Reduzimos incidentes em 78% e o sistema se pagou em menos de 6 meses.',
      rating: 5,
      image:
        'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 rounded-full px-4 py-2 text-sm font-medium mb-4">
            <Star className="w-4 h-4" />
            Depoimentos Reais
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            O que Nossos Clientes Dizem
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Mais de 500 empresas e residências já confiam na nossa tecnologia
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {testimonials.map((testimonial, idx) => (
            <Card
              key={idx}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden group"
            >
              <CardContent className="p-8">
                {/* Quote icon */}
                <Quote className="w-8 h-8 text-blue-600 mb-4 opacity-50" />

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {testimonial.role}
                    </div>
                    <div className="text-sm text-blue-600 font-medium">
                      {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA section */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Junte-se aos Nossos Clientes Satisfeitos
            </h3>
            <p className="text-gray-600 mb-6">
              Comece sua jornada de segurança hoje mesmo com nossa demonstração
              gratuita
            </p>
            <Button
              onClick={() =>
                document
                  .getElementById('contato')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold px-8 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
            >
              Solicitar Demonstração Gratuita
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
