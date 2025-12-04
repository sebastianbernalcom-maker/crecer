import React, { useState } from 'react';
import { QuadrantId } from '../types';

const questions = [
  { id: 1, text: "Quando alguém comete um erro, digo isso imediatamente e de forma clara.", axis: 'challenge' },
  { id: 2, text: "Conheço os sonhos e aspirações pessoais dos membros da minha equipe.", axis: 'care' },
  { id: 3, text: "Evito dar feedback negativo porque tenho medo de prejudicar o relacionamento.", axis: 'challenge', reverse: true },
  { id: 4, text: "Frequentemente pergunto: 'O que posso fazer ou deixar de fazer para facilitar seu trabalho?'", axis: 'care' },
  { id: 5, text: "Priorizo a eficiência e os resultados acima dos sentimentos das pessoas.", axis: 'care', reverse: true },
  { id: 6, text: "Sinto-me confortável tendo conversas difíceis se ajudarem a pessoa a melhorar.", axis: 'challenge' },
];

export const Assessment: React.FC = () => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (questionId: number, value: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const calculateResult = () => {
    let careScore = 0;
    let challengeScore = 0;

    questions.forEach(q => {
      const val = answers[q.id] || 3; // Default neutral
      const score = q.reverse ? (6 - val) : val; // Invert scale if reverse
      
      if (q.axis === 'care') careScore += score;
      if (q.axis === 'challenge') challengeScore += score;
    });

    // Normalize to 0-10 roughly
    const care = (careScore / (questions.filter(q => q.axis === 'care').length * 5)) * 10;
    const challenge = (challengeScore / (questions.filter(q => q.axis === 'challenge').length * 5)) * 10;

    return { care, challenge };
  };

  const getQuadrant = (care: number, challenge: number) => {
    if (care >= 5 && challenge >= 5) return { id: QuadrantId.RadicalCandor, name: 'Transparência Radical' };
    if (care >= 5 && challenge < 5) return { id: QuadrantId.RuinousEmpathy, name: 'Empatia Nociva' };
    if (care < 5 && challenge >= 5) return { id: QuadrantId.ObnoxiousAggression, name: 'Agressividade Ofensiva' };
    return { id: QuadrantId.ManipulativeInsincerity, name: 'Falsidade Manipuladora' };
  };

  const finishQuiz = () => {
    setShowResult(true);
  };

  const resetQuiz = () => {
    setAnswers({});
    setShowResult(false);
  };

  const { care, challenge } = calculateResult();
  const result = getQuadrant(care, challenge);
  const allAnswered = Object.keys(answers).length === questions.length;

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8 border border-slate-100">
      {!showResult ? (
        <>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Autoavaliação de Estilo de Liderança</h2>
          <p className="mb-8 text-slate-600">Responda com honestidade (1 = Discordo totalmente, 5 = Concordo totalmente) para descobrir onde você se situa na matriz.</p>
          
          <div className="space-y-6">
            {questions.map((q) => (
              <div key={q.id} className="pb-4 border-b border-slate-100 last:border-0">
                <p className="font-medium text-slate-800 mb-3">{q.text}</p>
                <div className="flex justify-between items-center gap-2">
                  <span className="text-xs text-slate-400 font-semibold">Discordo</span>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <button
                        key={val}
                        onClick={() => handleAnswer(q.id, val)}
                        className={`w-10 h-10 rounded-full font-bold transition-all ${
                          answers[q.id] === val 
                            ? 'bg-indigo-600 text-white shadow-md scale-110' 
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs text-slate-400 font-semibold">Concordo</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <button
              onClick={finishQuiz}
              disabled={!allAnswered}
              className={`px-6 py-3 rounded-lg font-bold text-white transition-all ${
                allAnswered 
                  ? 'bg-indigo-600 hover:bg-indigo-700 shadow-lg' 
                  : 'bg-slate-300 cursor-not-allowed'
              }`}
            >
              Ver Resultados
            </button>
          </div>
        </>
      ) : (
        <div className="text-center py-8">
          <h3 className="text-lg text-slate-500 font-medium uppercase tracking-widest mb-2">Seu estilo predominante é</h3>
          <h2 className="text-4xl font-extrabold text-indigo-700 mb-8">{result.name}</h2>
          
          <div className="relative w-64 h-64 mx-auto bg-slate-50 rounded-lg border-2 border-slate-200 mb-8 p-2">
            {/* Axis Lines */}
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-300"></div>
            <div className="absolute left-1/2 top-0 h-full w-0.5 bg-slate-300"></div>
            
            {/* Labels */}
            <span className="absolute -left-8 top-1/2 -rotate-90 text-xs font-bold text-slate-400">IMPORTAR</span>
            <span className="absolute bottom-[-24px] left-1/2 -translate-x-1/2 text-xs font-bold text-slate-400">DESAFIAR</span>

            {/* Plot Point */}
            <div 
              className="absolute w-6 h-6 bg-indigo-600 rounded-full border-2 border-white shadow-lg z-10 transition-all duration-1000 ease-out flex items-center justify-center"
              style={{ 
                left: `${(challenge / 10) * 100}%`, 
                bottom: `${(care / 10) * 100}%`,
                transform: 'translate(-50%, 50%)'
              }}
            >
              <div className="w-2 h-2 bg-white rounded-full animate-ping absolute"></div>
            </div>
            
            {/* Quadrant Backgrounds (Subtle) */}
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-emerald-50 opacity-50"></div>
          </div>

          <p className="text-slate-600 mb-8 max-w-md mx-auto">
            {result.id === QuadrantId.RadicalCandor 
              ? "Excelente! Você consegue um equilíbrio saudável. Continue sendo direto enquanto demonstra cuidado genuíno."
              : result.id === QuadrantId.RuinousEmpathy
              ? "Você se preocupa muito, mas precisa ser mais corajoso ao dar feedback crítico para ajudar sua equipe a crescer."
              : result.id === QuadrantId.ObnoxiousAggression
              ? "Você é direto, mas pode estar prejudicando relacionamentos. Tente se conectar mais pessoalmente antes de corrigir."
              : "É hora de se envolver mais. A estagnação é um risco invisível."
            }
          </p>

          <button
            onClick={resetQuiz}
            className="px-6 py-2 border-2 border-slate-300 rounded-lg font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-400 transition-colors"
          >
            Tentar novamente
          </button>
        </div>
      )}
    </div>
  );
};