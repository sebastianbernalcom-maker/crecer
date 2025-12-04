import React, { useState } from 'react';
import { QuadrantId, QuadrantData } from '../types';
import { Info, MessageCircle, AlertTriangle, ShieldOff, HeartHandshake } from 'lucide-react';

const quadrants: Record<QuadrantId, QuadrantData> = {
  [QuadrantId.RadicalCandor]: {
    id: QuadrantId.RadicalCandor,
    title: 'Transparência Radical',
    description: 'Você se importa pessoalmente e desafia diretamente. É o estado ideal para o crescimento.',
    axisX: 'Alto',
    axisY: 'Alto',
    color: 'bg-emerald-100 hover:bg-emerald-200',
    textColor: 'text-emerald-800',
    icon: 'HeartHandshake',
    advice: 'Mantenha esse equilíbrio. Olhe nos olhos, seja específico e sincero. O feedback é uma ferramenta de crescimento coletivo.'
  },
  [QuadrantId.RuinousEmpathy]: {
    id: QuadrantId.RuinousEmpathy,
    title: 'Empatia Nociva',
    description: 'Você cuida da pessoa, mas não a desafia. Evita o conflito para não ferir sentimentos.',
    axisX: 'Baixo',
    axisY: 'Alto',
    color: 'bg-rose-100 hover:bg-rose-200',
    textColor: 'text-rose-800',
    icon: 'MessageCircle',
    advice: 'Seu silêncio é um retrocesso disfarçado. Você deve aprender a dizer as coisas difíceis para o bem do crescimento do outro.'
  },
  [QuadrantId.ObnoxiousAggression]: {
    id: QuadrantId.ObnoxiousAggression,
    title: 'Agressividade Ofensiva',
    description: 'Você desafia, mas não demonstra que se importa com a pessoa. Pode ser percebido como um ataque.',
    axisX: 'Alto',
    axisY: 'Baixo',
    color: 'bg-amber-100 hover:bg-amber-200',
    textColor: 'text-amber-800',
    icon: 'AlertTriangle',
    advice: 'As pessoas deixarão de te ouvir se não sentirem que você se importa. Comece a se conectar no nível humano antes de corrigir.'
  },
  [QuadrantId.ManipulativeInsincerity]: {
    id: QuadrantId.ManipulativeInsincerity,
    title: 'Falsidade Manipuladora',
    description: 'Não se importa com a pessoa nem tem a coragem de desafiá-la. É o pior cenário.',
    axisX: 'Baixo',
    axisY: 'Baixo',
    color: 'bg-gray-200 hover:bg-gray-300',
    textColor: 'text-gray-800',
    icon: 'ShieldOff',
    advice: 'Você está na zona de estagnação. Precisa sair da sua zona de conforto e começar a se envolver.'
  }
};

export const FeedbackMatrix: React.FC = () => {
  const [selected, setSelected] = useState<QuadrantId | null>(null);

  return (
    <div className="flex flex-col md:flex-row gap-8 items-start">
      {/* Chart Visualization */}
      <div className="relative w-full md:w-1/2 aspect-square max-w-[500px] mx-auto select-none">
        
        {/* Labels */}
        <div className="absolute -left-10 top-1/2 -translate-y-1/2 -rotate-90 text-sm font-bold text-gray-600 tracking-wider">
          IMPORTAR-SE PESSOALMENTE
        </div>
        <div className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 text-sm font-bold text-gray-600 tracking-wider">
          DESAFIE DIRETAMENTE
        </div>

        {/* Arrows */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-800 z-10">
            <div className="absolute -top-2 -left-1.5 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] border-b-gray-800"></div>
            <div className="absolute -bottom-2 -left-1.5 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[10px] border-t-gray-800"></div>
        </div>
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-800 z-10">
            <div className="absolute -left-2 -top-1.5 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-r-[10px] border-r-gray-800"></div>
            <div className="absolute -right-2 -top-1.5 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[10px] border-l-gray-800"></div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 grid-rows-2 h-full w-full gap-1">
          {/* Top Left: Ruinous Empathy */}
          <div 
            onClick={() => setSelected(QuadrantId.RuinousEmpathy)}
            className={`p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${quadrants[QuadrantId.RuinousEmpathy].color} ${selected === QuadrantId.RuinousEmpathy ? 'ring-4 ring-rose-400 z-20 shadow-xl scale-105' : 'opacity-90'}`}
          >
            <MessageCircle className="w-8 h-8 mb-2 text-rose-700" />
            <h3 className="font-bold text-sm md:text-base leading-tight">EMPATIA<br/>NOCIVA</h3>
          </div>

          {/* Top Right: Radical Candor */}
          <div 
            onClick={() => setSelected(QuadrantId.RadicalCandor)}
            className={`p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${quadrants[QuadrantId.RadicalCandor].color} ${selected === QuadrantId.RadicalCandor ? 'ring-4 ring-emerald-400 z-20 shadow-xl scale-105' : 'opacity-90'}`}
          >
            <HeartHandshake className="w-8 h-8 mb-2 text-emerald-700" />
            <h3 className="font-bold text-sm md:text-base leading-tight">TRANSPARÊNCIA<br/>RADICAL</h3>
          </div>

          {/* Bottom Left: Manipulative Insincerity */}
          <div 
            onClick={() => setSelected(QuadrantId.ManipulativeInsincerity)}
            className={`p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${quadrants[QuadrantId.ManipulativeInsincerity].color} ${selected === QuadrantId.ManipulativeInsincerity ? 'ring-4 ring-gray-400 z-20 shadow-xl scale-105' : 'opacity-90'}`}
          >
            <ShieldOff className="w-8 h-8 mb-2 text-gray-700" />
            <h3 className="font-bold text-sm md:text-base leading-tight">FALSIDADE<br/>MANIPULADORA</h3>
          </div>

          {/* Bottom Right: Obnoxious Aggression */}
          <div 
            onClick={() => setSelected(QuadrantId.ObnoxiousAggression)}
            className={`p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${quadrants[QuadrantId.ObnoxiousAggression].color} ${selected === QuadrantId.ObnoxiousAggression ? 'ring-4 ring-amber-400 z-20 shadow-xl scale-105' : 'opacity-90'}`}
          >
            <AlertTriangle className="w-8 h-8 mb-2 text-amber-700" />
            <h3 className="font-bold text-sm md:text-base leading-tight">AGRESSIVIDADE<br/>OFENSIVA</h3>
          </div>
        </div>
      </div>

      {/* Details Panel */}
      <div className="w-full md:w-1/2 bg-white p-6 rounded-xl shadow-lg border border-slate-100 min-h-[400px]">
        {selected ? (
          <div className="animate-fade-in">
            <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 uppercase tracking-wide ${quadrants[selected].textColor} bg-opacity-10 bg-current`}>
              {quadrants[selected].axisY === 'Alto' ? 'Alto Cuidado' : 'Baixo Cuidado'} • {quadrants[selected].axisX === 'Alto' ? 'Alto Desafio' : 'Baixo Desafio'}
            </div>
            <h2 className={`text-3xl font-bold mb-4 ${quadrants[selected].textColor}`}>
              {quadrants[selected].title}
            </h2>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              {quadrants[selected].description}
            </p>
            
            <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-slate-300">
              <h4 className="font-semibold text-slate-800 mb-2 flex items-center gap-2">
                <Info className="w-4 h-4" />
                Conselho de Crescimento:
              </h4>
              <p className="text-slate-700 italic">
                "{quadrants[selected].advice}"
              </p>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center p-8">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-3xl">👆</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Explore a Matriz</h3>
            <p>Clique em qualquer quadrante para entender como a relação entre <strong>se importar</strong> e <strong>desafiar</strong> afeta o crescimento da sua equipe.</p>
          </div>
        )}
      </div>
    </div>
  );
};