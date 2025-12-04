import React, { useState } from 'react';
import { FeedbackMatrix } from './components/FeedbackMatrix';
import { Assessment } from './components/Assessment';
import { GrowthStats } from './components/GrowthStats';
import { TrendingUp, Users, Target, BookOpen } from 'lucide-react';

enum Tab {
  Matrix = 'matrix',
  Assessment = 'assessment',
  Stats = 'stats'
}

function App() {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Matrix);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <TrendingUp className="text-white w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900">Mentalidade de Crescimento</h1>
                <p className="text-xs text-slate-500 font-medium">Inspirado por Arthur de Bernardi</p>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-1">
              <button
                onClick={() => setActiveTab(Tab.Matrix)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === Tab.Matrix ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Matriz de Feedback
              </button>
              <button
                onClick={() => setActiveTab(Tab.Stats)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === Tab.Stats ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Dados de Crescimento
              </button>
              <button
                onClick={() => setActiveTab(Tab.Assessment)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === Tab.Assessment ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Autoavaliação
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Nav */}
      <div className="md:hidden bg-white border-b border-slate-200 overflow-x-auto">
        <div className="flex p-2 gap-2 min-w-max">
           <button
              onClick={() => setActiveTab(Tab.Matrix)}
              className={`flex-1 px-3 py-2 rounded-md text-xs font-bold uppercase tracking-wide whitespace-nowrap ${
                activeTab === Tab.Matrix ? 'bg-indigo-100 text-indigo-800' : 'text-slate-500'
              }`}
            >
              Matriz
            </button>
            <button
              onClick={() => setActiveTab(Tab.Stats)}
              className={`flex-1 px-3 py-2 rounded-md text-xs font-bold uppercase tracking-wide whitespace-nowrap ${
                activeTab === Tab.Stats ? 'bg-indigo-100 text-indigo-800' : 'text-slate-500'
              }`}
            >
              Estatísticas
            </button>
            <button
              onClick={() => setActiveTab(Tab.Assessment)}
              className={`flex-1 px-3 py-2 rounded-md text-xs font-bold uppercase tracking-wide whitespace-nowrap ${
                activeTab === Tab.Assessment ? 'bg-indigo-100 text-indigo-800' : 'text-slate-500'
              }`}
            >
              Teste
            </button>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Intro Section */}
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            {activeTab === Tab.Matrix && "Transparência Radical"}
            {activeTab === Tab.Stats && "Crescimento Exponencial"}
            {activeTab === Tab.Assessment && "Onde você se situa?"}
          </h2>
          <p className="text-lg text-slate-600">
            {activeTab === Tab.Matrix && "O feedback não é uma crítica, é uma ferramenta de crescimento coletivo. Descubra como equilibrar o cuidado pessoal com o desafio direto."}
            {activeTab === Tab.Stats && "A estagnação não é neutra, é um retrocesso. Veja como o tamanho da equipe e a estratégia 'Power Team' multiplicam os resultados."}
            {activeTab === Tab.Assessment && "A mentalidade de crescimento começa por você. Responda este breve questionário para identificar seu estilo de liderança atual."}
          </p>
        </div>

        {/* Dynamic Content */}
        <div className="animate-fade-in">
          {activeTab === Tab.Matrix && <FeedbackMatrix />}
          {activeTab === Tab.Stats && <GrowthStats />}
          {activeTab === Tab.Assessment && <Assessment />}
        </div>

        {/* Footer Quote */}
        <div className="mt-16 pt-8 border-t border-slate-200 text-center">
          <blockquote className="text-xl italic text-slate-500 font-serif">
            "O crescimento tem que ser intencional, ninguém melhora por acidente."
          </blockquote>
          <cite className="text-sm font-semibold text-slate-400 mt-2 block not-italic uppercase tracking-wider">
            — John Maxwell (citado por Arthur de Bernardi)
          </cite>
        </div>
      </main>
    </div>
  );
}

export default App;