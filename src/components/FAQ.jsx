import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export function FAQ() {
  const [openItems, setOpenItems] = useState(new Set([0]));

  const toggleItem = (index) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  const faqs = [
    {
      question: 'Como funciona a instalação?',
      answer: 'Nossa equipe técnica realiza toda a instalação gratuitamente. O processo leva entre 2-4 horas e inclui configuração completa, treinamento e testes. Não há custos ocultos.'
    },
    {
      question: 'Preciso de internet para o sistema funcionar?',
      answer: 'Sim, é necessária conexão com internet para alertas em tempo real e armazenamento em nuvem. Porém, o sistema continua gravando localmente mesmo sem internet.'
    },
    {
      question: 'Qual a diferença da concorrência?',
      answer: 'Nossa IA é treinada especificamente para o mercado brasileiro, com 99.9% de precisão. Oferecemos suporte local 24/7 e integração completa com WhatsApp.'
    },
    {
      question: 'Os dados ficam seguros?',
      answer: 'Absolutamente. Utilizamos criptografia militar AES-256, certificação ISO 27001 e compliance total com a LGPD. Seus dados nunca são compartilhados.'
    },
    {
      question: 'Posso cancelar a qualquer momento?',
      answer: 'Sim, oferecemos total flexibilidade. Sem fidelidade, sem multas. Garantia de 30 dias para total satisfação ou seu dinheiro de volta.'
    },
    {
      question: 'Funciona à noite e com pouca luz?',
      answer: 'Perfeitamente. Nossas câmeras possuem visão noturna infravermelha e nossa IA é otimizada para detectar movimentos mesmo em condições de baixa luminosidade.'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 rounded-full px-4 py-2 text-sm font-medium mb-4">
            <HelpCircle className="w-4 h-4" />
            Dúvidas Frequentes
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Perguntas Frequentes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Esclarecemos as principais dúvidas sobre nosso sistema de segurança
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, idx) => (
            <Card key={idx} className="border border-gray-200 hover:border-blue-300 transition-all duration-300">
              <CardContent className="p-0">
                <button
                  onClick={() => toggleItem(idx)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                >
                  <h3 className="font-semibold text-gray-900 text-lg pr-4">
                    {faq.question}
                  </h3>
                  {openItems.has(idx) ? (
                    <ChevronUp className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                
                {openItems.has(idx) && (
                  <div className="px-6 pb-6">
                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA final */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">
            Ainda tem dúvidas? Fale diretamente com nossos especialistas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+5535997283664"
              className="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-all duration-300"
            >
              📞 Ligar Agora: (35) 9 9728-3664
            </a>
            <a
              href="https://wa.me/5535997283664?text=Olá, tenho dúvidas sobre o sistema Safe Watch AI"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-all duration-300"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}