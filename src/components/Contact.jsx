import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Calendar,
} from 'lucide-react';
import { Check } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    interest: 'residencial',
    message: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, phone, company, interest, message } = formData;

    const fullMessage = `
NOVA SOLICITAÇÃO DE ORÇAMENTO

Nome: ${name}
Email: ${email}
Telefone: ${phone}
${company ? `Empresa: ${company}` : ''}
Interesse: ${interest}

Mensagem:
${message}

---
Enviado via site Safe Watch AI
    `.trim();

    const mailtoLink = `mailto:contato@safewatch.ai?subject=Solicitação de Orçamento - ${name}&body=${encodeURIComponent(
      fullMessage
    )}`;
    window.location.href = mailtoLink;
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefone',
      info: '+55 (35) 9 9728-3664',
      action: 'tel:+5535997283664',
    },
    {
      icon: Mail,
      title: 'Email',
      info: 'contato@safewatch.ai',
      action: 'mailto:contato@safewatch.ai',
    },
    {
      icon: MapPin,
      title: 'Localização',
      info: 'Minas Gerais, Brasil',
      action: null,
    },
    {
      icon: Clock,
      title: 'Horário',
      info: 'Seg-Sex: 8h às 18h',
      action: null,
    },
  ];

  return (
    <section
      id="contato"
      className="py-20 bg-gradient-to-br from-gray-900 to-gray-800"
    >
      <div className="container mx-auto px-6 lg:px-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-600/20 text-blue-300 rounded-full px-4 py-2 text-sm font-medium mb-4">
            <MessageCircle className="w-4 h-4" />
            Fale Conosco
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Pronto para Proteger seu Patrimônio?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Entre em contato agora e receba uma proposta personalizada. Nossos
            especialistas estão prontos para atender você.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Formulário de contato */}
          <Card className="bg-white rounded-3xl shadow-2xl border-0 overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
              <CardTitle className="text-2xl font-bold flex items-center gap-3">
                <Calendar className="w-6 h-6" />
                Solicite sua Demonstração Gratuita
              </CardTitle>
              <p className="text-blue-100 mt-2">
                Preencha o formulário e receba um orçamento personalizado em até
                2 horas
              </p>
            </CardHeader>
            <CardContent className="p-8">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    name="name"
                    placeholder="Seu nome completo *"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="border-2 focus:border-blue-500"
                  />
                  <Input
                    name="phone"
                    type="tel"
                    placeholder="Seu telefone *"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="border-2 focus:border-blue-500"
                  />
                </div>

                <Input
                  name="email"
                  type="email"
                  placeholder="Seu melhor e-mail *"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="border-2 focus:border-blue-500"
                />

                <Input
                  name="company"
                  placeholder="Nome da empresa (opcional)"
                  value={formData.company}
                  onChange={handleChange}
                  className="border-2 focus:border-blue-500"
                />

                <select
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  className="w-full rounded-lg border-2 border-gray-300 focus:border-blue-500 text-gray-900 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
                >
                  <option value="residencial">Residencial</option>
                  <option value="comercial">Comercial</option>
                  <option value="industrial">Industrial</option>
                  <option value="condominio">Condomínio</option>
                </select>

                <Textarea
                  name="message"
                  placeholder="Conte-nos sobre suas necessidades de segurança..."
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="border-2 focus:border-blue-500"
                />

                <Button
                  type="submit"
                  className="w-full py-4 text-lg font-semibold bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
                >
                  Solicitar Orçamento Gratuito
                </Button>

                <p className="text-center text-xs text-gray-500">
                  🔒 Seus dados estão seguros conosco. Não compartilhamos
                  informações.
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Informações de contato */}
          <div className="space-y-8">
            {/* Cards de contato */}
            <div className="grid gap-6">
              {contactInfo.map((contact, idx) => (
                <Card
                  key={idx}
                  className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                        <contact.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg">
                          {contact.title}
                        </h4>
                        {contact.action ? (
                          <a
                            href={contact.action}
                            className="text-blue-300 hover:text-blue-200 transition-colors"
                          >
                            {contact.info}
                          </a>
                        ) : (
                          <p className="text-gray-300">{contact.info}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Benefícios de entrar em contato */}
            <Card className="bg-gradient-to-br from-blue-600 to-blue-700 border-0 text-white">
              <CardHeader>
                <CardTitle className="text-xl font-bold">
                  Por que escolher a Safe Watch AI?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {[
                    'Consultoria gratuita e personalizada',
                    'Instalação profissional sem custo',
                    'Suporte técnico especializado',
                    'Garantia total de satisfação',
                    'Tecnologia líder de mercado',
                  ].map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-300" />
                      <span className="text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
