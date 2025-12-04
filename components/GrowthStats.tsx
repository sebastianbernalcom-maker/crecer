import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';

// Data derived from the transcript
const teamSizeData = [
  { name: '20 Membros', refs: 20, description: '1x Ref' },
  { name: '60 Membros', refs: 80, description: '4x Refs (Equipe 2x)' }, // Transcript: 30->60 quadruples interactions
  { name: '100 Membros', refs: 200, description: '10x Refs (Equipe 5x)' }, // Transcript: 20->100 refs doubles to 200? Wait, text says 20 members = 20 refs. 100 members = 200 refs (10x growth)
];

const tenureData = [
  { year: 'Ano 1', refs: 35 },
  { year: 'Ano 2', refs: 75 }, // "More than double"
  { year: 'Ano 3', refs: 100 }, // +184% roughly
];

// Custom Tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 shadow-lg rounded-lg border border-slate-100">
        <p className="font-bold text-slate-800">{label}</p>
        <p className="text-indigo-600 font-semibold">
          {payload[0].value} Referências/Interações
        </p>
      </div>
    );
  }
  return null;
};

export const GrowthStats: React.FC = () => {
  return (
    <div className="space-y-12 animate-fade-in-up">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Chart 1: Team Size Impact */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-slate-100">
          <h3 className="text-xl font-bold text-slate-800 mb-2">O Poder de Escalar a Equipe</h3>
          <p className="text-slate-500 text-sm mb-6">"Se você tem 30 membros e sobe para 60, quadruplica as interações possíveis."</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={teamSizeData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{fontSize: 12}} />
                <YAxis />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="refs" fill="#4f46e5" radius={[4, 4, 0, 0]} name="Referências" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Time/Tenure Impact */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-slate-100">
          <h3 className="text-xl font-bold text-slate-800 mb-2">Constância e Relacionamento</h3>
          <p className="text-slate-500 text-sm mb-6">"Construir relacionamentos leva tempo. No terceiro ano, os resultados crescem exponencialmente (+184%)."</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={tenureData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="refs" stroke="#10b981" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Power Team Concept */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-8 rounded-2xl shadow-xl">
        <div className="md:flex items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-emerald-400">Estratégia Power Team</h3>
            <p className="text-slate-300 leading-relaxed mb-4">
              "Não basta apenas crescer, tem que crescer com estratégia."
            </p>
            <p className="text-slate-300 mb-6">
              Um Power Team é um grupo de empresários que vendem para o mesmo cliente, mas não concorrem entre si (ex: Arquiteto, Engenheiro, Paisagista). Quando um ganha, todos ganham.
            </p>
          </div>
          <div className="flex-shrink-0 bg-white/10 p-6 rounded-lg backdrop-blur-sm border border-white/20">
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center font-bold">1</span>
                <span>Arquiteto</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center font-bold">2</span>
                <span>Engenheiro</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center font-bold">3</span>
                <span>Paisajista</span>
              </li>
              <li className="pt-2 border-t border-white/20 text-center font-bold text-emerald-300">
                = Crescimento Exponencial
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};