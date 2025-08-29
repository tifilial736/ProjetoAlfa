import React from 'react';
import { ShieldCheck, Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Empresa */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-2xl bg-blue-600">
                <ShieldCheck className="h-7 w-7 text-white" />
              </div>
              <div>
                <span className="font-bold text-2xl text-white">Safe Watch AI</span>
                <div className="text-sm text-blue-300 font-medium">Segurança Inteligente</div>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              Líder em soluções de segurança com inteligência artificial. 
              Protegemos mais de 500 empresas e 2000 residências em todo o Brasil.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links rápidos */}
          <div>
            <h3 className="font-bold text-lg mb-4">Navegação</h3>
            <ul className="space-y-3">
              {[
                { label: 'Recursos', id: 'recursos' },
                { label: 'Demo ao Vivo', id: 'demo' },
                { label: 'Planos', id: 'planos' },
                { label: 'Depoimentos', id: 'depoimentos' },
                { label: 'Contato', id: 'contato' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-300 hover:text-blue-300 transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-blue-400" />
                <a href="tel:+5535997283664" className="text-gray-300 hover:text-blue-300 transition-colors text-sm">
                  (35) 9 9728-3664
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-400" />
                <a href="mailto:contato@safewatch.ai" className="text-gray-300 hover:text-blue-300 transition-colors text-sm">
                  contato@safewatch.ai
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300 text-sm">Minas Gerais, Brasil</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300 text-sm">Seg-Sex: 8h às 18h</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Linha divisória */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 Safe Watch AI. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-blue-300 transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-blue-300 transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-blue-300 transition-colors">LGPD</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}