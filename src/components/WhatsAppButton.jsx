import React, { useEffect, useState } from 'react';
import whatsappLogo from '../assets/whatsapp-logo.png'; // ajuste o caminho

export function WhatsAppButton() {
  const phoneNumber = '+5535997283664';
  const message = encodeURIComponent('Olá, quero mais informações!');
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setPulse(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 w-16 h-16 z-50 flex items-center justify-center cursor-pointer"
    >
      {/* Pulso animado atrás do botão */}
      {pulse && (
        <span className="absolute w-20 h-20 bg-green-500 rounded-full opacity-30 animate-ping"></span>
      )}
      {/* Botão principal com imagem */}
      <div className="relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 overflow-hidden hover:scale-105">
        <img src={whatsappLogo} alt="WhatsApp" className="w-12 h-12" />
      </div>
    </a>
  );
}
