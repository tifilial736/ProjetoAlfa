import React, { useState, useEffect, useMemo } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Radar, AlertTriangle, Shield, CheckCircle, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const demoScenarios = [
  {
    text: 'Tentativa de login SSH falhada 15 vezes do IP 203.0.113.45 em 2 minutos',
    expectedScore: 85,
    explanation: 'Padrão típico de ataque brute-force detectado. Múltiplas tentativas de acesso falhadas em curto período.'
  },
  {
    text: 'Usuário admin acessou sistema às 03:47 de localização não usual (Rússia)',
    expectedScore: 92,
    explanation: 'Acesso administrativo em horário suspeito de localização geográfica não autorizada.'
  },
  {
    text: 'Download de arquivo executável .exe de domínio recém-registrado',
    expectedScore: 78,
    explanation: 'Comportamento suspeito: download de executável de fonte não confiável.'
  },
  {
    text: 'Backup automático realizado com sucesso às 02:00',
    expectedScore: 5,
    explanation: 'Atividade normal do sistema. Backup programado executado conforme esperado.'
  }
];

export function LiveThreatScanner() {
  const [input, setInput] = useState(demoScenarios[0].text);
  const [score, setScore] = useState(demoScenarios[0].expectedScore);
  const [explanation, setExplanation] = useState(demoScenarios[0].explanation);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const analyze = () => {
    setLoading(true);
    setAnalyzing(true);
    
    // Simula análise em tempo real
    setTimeout(() => {
      const scenario = demoScenarios.find(s => s.text === input);
      if (scenario) {
        setScore(scenario.expectedScore);
        setExplanation(scenario.explanation);
      } else {
        // Análise baseada em palavras-chave
        const threatKeywords = ['fail', 'error', 'malware', 'susp', 'phish', 'block', 'attack', 'breach', 'unauthorized'];
        const matches = threatKeywords.filter(keyword => 
          input.toLowerCase().includes(keyword)
        ).length;
        
        const baseScore = Math.random() * 30;
        const keywordBonus = matches * 20;
        const finalScore = Math.min(100, Math.round(baseScore + keywordBonus));
        
        setScore(finalScore);
        setExplanation(
          finalScore > 70
            ? 'Alta probabilidade de ameaça detectada. Requer ação imediata.'
            : finalScore > 40
            ? 'Risco moderado identificado. Monitoramento recomendado.'
            : 'Atividade normal. Nenhuma ameaça detectada.'
        );
      }
      setLoading(false);
      setTimeout(() => setAnalyzing(false), 1000);
    }, 1500);
  };

  const level = useMemo(() => {
    if (score > 70) return { text: 'CRÍTICO', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' };
    if (score > 40) return { text: 'MÉDIO', color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200' };
    return { text: 'BAIXO', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' };
  }, [score]);

  const getRiskIcon = () => {
    if (score > 70) return <AlertTriangle className="w-5 h-5 text-red-600" />;
    if (score > 40) return <Shield className="w-5 h-5 text-yellow-600" />;
    return <CheckCircle className="w-5 h-5 text-green-600" />;
  };

  return (
    <div className="space-y-6">
      {/* Header da demo */}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-3">
          Demonstração da IA em Tempo Real
        </h3>
        <p className="text-gray-600">
          Teste nossa inteligência artificial inserindo logs de sistema ou eventos de segurança
        </p>
      </div>

      {/* Cenários pré-definidos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
        <p className="text-sm font-medium text-gray-700 md:col-span-2 mb-2">
          Cenários de teste rápido:
        </p>
        {demoScenarios.map((scenario, idx) => (
          <Button
            key={idx}
            variant="outline"
            onClick={() => setInput(scenario.text)}
            className="text-left h-auto p-3 text-xs hover:bg-blue-50 border-gray-200"
          >
            {scenario.text.substring(0, 60)}...
          </Button>
        ))}
      </div>

      {/* Input de análise */}
      <div className="space-y-4">
        <label className="block text-sm font-medium text-gray-700">
          Insira um log ou evento para análise:
        </label>
        <Textarea 
          value={input} 
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ex: Login failed for user admin from IP 192.168.1.100"
          rows={3}
          className="border-2 focus:border-blue-500"
        />
        
        <Button 
          onClick={analyze} 
          disabled={loading || !input.trim()}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 hover:from-blue-700 hover:to-blue-800 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Activity className="mr-2 h-4 w-4 animate-spin" />
              Analisando com IA...
            </>
          ) : (
            <>
              <Radar className="mr-2 h-4 w-4" />
              Analisar Ameaça
            </>
          )}
        </Button>
      </div>

      {/* Resultado da análise */}
      <Card className={`border-2 ${level.border} ${level.bg} transition-all duration-500 ${analyzing ? 'animate-pulse' : ''}`}>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {getRiskIcon()}
              <span className="text-lg">Resultado da Análise</span>
            </div>
            <div className={`px-3 py-1 rounded-full text-sm font-bold ${level.color} ${level.bg} border ${level.border}`}>
              {level.text}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Score visual */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">Nível de Risco</span>
              <span className={`text-lg font-bold ${level.color}`}>{score}/100</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${
                  score > 70 ? 'bg-gradient-to-r from-red-500 to-red-600' :
                  score > 40 ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' :
                  'bg-gradient-to-r from-green-500 to-green-600'
                }`}
                style={{ width: `${score}%` }}
              />
            </div>
          </div>

          {/* Explicação */}
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Análise Detalhada
            </h4>
            <p className="text-gray-700 text-sm leading-relaxed">{explanation}</p>
          </div>

          {/* Ações recomendadas */}
          {score > 40 && (
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-2">Ações Recomendadas:</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                {score > 70 ? (
                  <>
                    <li>• Bloquear IP imediatamente</li>
                    <li>• Notificar equipe de segurança</li>
                    <li>• Revisar logs relacionados</li>
                    <li>• Implementar regras de firewall</li>
                  </>
                ) : (
                  <>
                    <li>• Monitorar atividade continuamente</li>
                    <li>• Registrar evento para análise</li>
                    <li>• Verificar padrões similares</li>
                  </>
                )}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Call to action */}
      <div className="text-center pt-6">
        <p className="text-gray-600 mb-4">
          Impressionado com nossa tecnologia? Veja como podemos proteger seu negócio.
        </p>
        <Button 
          onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold px-8 py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-300"
        >
          Quero Essa Proteção no Meu Negócio
        </Button>
      </div>
    </div>
  );
}