
import React, { useState, useEffect } from 'react';
import { DRIVING_QUESTION, ABP_STAGES } from '../constants';
import { Lightbulb, Search, Pencil, Rocket, Share2, Save, CheckCircle } from 'lucide-react';

const icons = [Search, Pencil, Rocket, Share2];

const QuestionsSection: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [savedStatus, setSavedStatus] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('abp_questions_answers');
    if (saved) setAnswers(JSON.parse(saved));
  }, []);

  const handleSave = () => {
    localStorage.setItem('abp_questions_answers', JSON.stringify(answers));
    setSavedStatus(true);
    setTimeout(() => setSavedStatus(false), 3000);
  };

  const updateAnswer = (questionKey: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionKey]: value }));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="bg-white p-8 rounded-3xl shadow-sm border-2 border-emerald-100 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 text-emerald-50">
          <Lightbulb size={180} fill="currentColor" />
        </div>
        <div className="relative z-10">
          <span className="bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            Pregunta Problematizadora
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mt-4 leading-relaxed">
            {DRIVING_QUESTION}
          </h2>
        </div>
      </div>

      <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-100 shadow-sm sticky top-4 z-20 md:relative">
         <p className="text-sm text-slate-500 font-medium italic">Responde las preguntas de cada etapa para organizar tu investigación.</p>
         <button 
           onClick={handleSave}
           className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all shadow-md ${savedStatus ? 'bg-emerald-100 text-emerald-700' : 'bg-emerald-600 text-white hover:bg-emerald-700'}`}
         >
           {savedStatus ? <><CheckCircle size={18} /> ¡Guardado!</> : <><Save size={18} /> Guardar Respuestas</>}
         </button>
      </div>

      <div className="space-y-12">
        {ABP_STAGES.map((stage, stageIndex) => {
          const Icon = icons[stageIndex];
          return (
            <div key={stage.title} className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-emerald-100 p-3 rounded-2xl text-emerald-600">
                  <Icon size={28} />
                </div>
                <div>
                  <span className="text-xs font-bold text-emerald-500 uppercase tracking-[0.2em]">Fase 0{stageIndex + 1}</span>
                  <h3 className="text-2xl font-bold text-slate-800">{stage.title}</h3>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {stage.questions.map((q, qIndex) => {
                  const qKey = `stage-${stageIndex}-q-${qIndex}`;
                  return (
                    <div key={qIndex} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group hover:border-emerald-200 transition-colors">
                      <label className="block text-slate-700 font-bold mb-3 leading-relaxed">
                        {qIndex + 1}. {q}
                      </label>
                      <textarea
                        value={answers[qKey] || ''}
                        onChange={(e) => updateAnswer(qKey, e.target.value)}
                        placeholder="Escribe aquí las ideas de tu equipo..."
                        className="w-full p-4 rounded-xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all min-h-[100px] text-slate-600 italic"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="p-10 bg-slate-900 text-white rounded-3xl text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-500"></div>
        <p className="text-slate-400 mb-2 italic text-lg leading-relaxed">"La curiosidad es el motor del aprendizaje. Sigan investigando, equipos."</p>
        <p className="font-bold text-emerald-400 text-xl">— Equipo Docente 6° Básico</p>
      </div>
    </div>
  );
};

export default QuestionsSection;
