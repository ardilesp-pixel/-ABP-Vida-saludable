
import React, { useState } from 'react';
import { GANTT_WEEKS } from '../constants';
import { Calendar, CheckCircle2, Star, ClipboardList, Users2, BrainCircuit, X, Send } from 'lucide-react';

const GanttSection: React.FC = () => {
  const [activeEval, setActiveEval] = useState<string | null>(null);

  const renderEvaluationModal = () => {
    if (!activeEval) return null;

    const close = () => setActiveEval(null);

    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 relative">
          <button onClick={close} className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={24} className="text-slate-400" />
          </button>

          {activeEval === 'coevaluation' && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-emerald-600 mb-2">
                <Users2 size={32} />
                <h3 className="text-2xl font-bold">Coevaluación Semanal (Semana 3 Mayo)</h3>
              </div>
              <p className="text-slate-600">Evalúa el desempeño de tus 4 compañeros/as de equipo con honestidad y respeto.</p>
              
              <div className="space-y-4">
                {['Compañero 1', 'Compañero 2', 'Compañero 3', 'Compañero 4'].map((name) => (
                  <div key={name} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      {name}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-slate-500 mb-1 font-medium">Colaboración:</p>
                        <select className="w-full p-2 rounded-lg border border-slate-200 bg-white focus:ring-2 focus:ring-emerald-500 outline-none">
                          <option>Siempre colabora</option>
                          <option>A veces colabora</option>
                          <option>Debe mejorar</option>
                        </select>
                      </div>
                      <div>
                        <p className="text-slate-500 mb-1 font-medium">Respeto:</p>
                        <select className="w-full p-2 rounded-lg border border-slate-200 bg-white focus:ring-2 focus:ring-emerald-500 outline-none">
                          <option>Muy respetuoso/a</option>
                          <option>Generalmente respetuoso/a</option>
                          <option>Debe mejorar</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeEval === 'checklist' && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-orange-600 mb-2">
                <ClipboardList size={32} />
                <h3 className="text-2xl font-bold">Lista de Cotejo Grupal (Semana 1 Junio)</h3>
              </div>
              <p className="text-slate-600">Verifiquen los avances técnicos antes de la fase final.</p>
              <div className="space-y-2">
                {[
                  'Tenemos el tema de investigación definido.',
                  'Los datos de actividad física están procesados.',
                  'El boceto del prototipo está aprobado por el equipo.',
                  'Los roles están funcionando según lo acordado.',
                  'Contamos con los materiales básicos para el prototipo.'
                ].map((item, i) => (
                  <label key={i} className="flex items-center gap-4 p-4 hover:bg-orange-50 rounded-xl cursor-pointer transition-colors border border-transparent hover:border-orange-100">
                    <input type="checkbox" className="w-5 h-5 accent-orange-500 rounded border-slate-300" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {activeEval === 'reflection' && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-blue-600 mb-2">
                <BrainCircuit size={32} />
                <h3 className="text-2xl font-bold">Pauta de Reflexión Final (Semana 3 Junio)</h3>
              </div>
              <p className="text-slate-600">Reflexiona sobre tu crecimiento durante este proyecto ABP.</p>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">¿Cuál fue el desafío más grande que enfrentaron como equipo?</label>
                  <textarea className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 min-h-[100px] focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Escribe aquí..."></textarea>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">¿Qué hábito saludable incorporaste a tu vida gracias a este proyecto?</label>
                  <textarea className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 min-h-[100px] focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Escribe aquí..."></textarea>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Si pudieras repetir el proyecto, ¿qué harías diferente?</label>
                  <textarea className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 min-h-[100px] focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Escribe aquí..."></textarea>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end gap-3">
            <button onClick={close} className="px-6 py-2 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition-colors">Cancelar</button>
            <button onClick={() => { alert('¡Información guardada!'); close(); }} className="px-6 py-2 bg-slate-800 text-white font-bold rounded-xl shadow-lg flex items-center gap-2 hover:bg-slate-900 transition-colors">
              <Send size={18} /> Guardar Evaluación
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Carta Gantt del Proyecto ⏳</h2>
          <p className="text-slate-500">Cronograma interactivo y evaluación por hitos.</p>
        </div>
        <div className="flex gap-4 text-xs font-bold uppercase tracking-widest">
           <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500"></div> Mayo</div>
           <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-orange-500"></div> Junio</div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="p-4 text-left text-xs font-bold text-slate-400 uppercase tracking-widest w-64">Tarea / Actividad</th>
                {GANTT_WEEKS.map(w => (
                  <th key={w.week} className="p-4 text-center text-xs font-bold text-slate-500 border-l border-slate-100 min-w-[120px]">
                    {w.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {GANTT_WEEKS.map((row, rowIndex) => (
                <tr key={row.week} className="border-b border-slate-100 group hover:bg-slate-50/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs ${row.week <= 4 ? 'bg-emerald-500' : 'bg-orange-500'}`}>
                        {row.week}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 text-sm">{row.task}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{row.phase}</p>
                      </div>
                    </div>
                  </td>
                  {GANTT_WEEKS.map((cell, cellIndex) => {
                    const isActive = rowIndex === cellIndex;
                    const isMayo = cell.week <= 4;
                    
                    return (
                      <td key={cell.week} className="p-4 border-l border-slate-50 relative h-20">
                        {isActive && (
                          <div className="flex flex-col items-center">
                            <div 
                              className={`h-4 w-full rounded-full shadow-inner relative overflow-hidden ${isMayo ? 'bg-emerald-100' : 'bg-orange-100'}`}
                            >
                              <div 
                                className={`h-full rounded-full transition-all duration-1000 ${isMayo ? 'bg-emerald-500' : 'bg-orange-500'}`}
                                style={{ width: `${row.progress}%` }}
                              />
                            </div>
                            
                            {row.eval && (
                              <button 
                                onClick={() => setActiveEval(row.eval || null)}
                                className={`mt-2 flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg animate-pulse shadow-sm transition-transform hover:scale-105 ${isMayo ? 'bg-emerald-600 text-white' : 'bg-orange-600 text-white'}`}
                              >
                                <Star size={10} fill="white" /> EVALUACIÓN
                              </button>
                            )}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 flex items-start gap-4 group hover:bg-emerald-100 transition-colors">
          <div className="bg-emerald-200 p-2 rounded-lg text-emerald-700">
            <Users2 size={24} />
          </div>
          <div>
            <h4 className="font-bold text-emerald-900 text-sm">Coevaluación (Mayo Sem 3)</h4>
            <p className="text-xs text-emerald-700 mt-1 italic">Califica el aporte y respeto de tus pares.</p>
          </div>
        </div>
        <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100 flex items-start gap-4 group hover:bg-orange-100 transition-colors">
          <div className="bg-orange-200 p-2 rounded-lg text-orange-700">
            <ClipboardList size={24} />
          </div>
          <div>
            <h4 className="font-bold text-orange-900 text-sm">Lista de Cotejo (Junio Sem 1)</h4>
            <p className="text-xs text-orange-700 mt-1 italic">Check-list de requisitos técnicos.</p>
          </div>
        </div>
        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex items-start gap-4 group hover:bg-blue-100 transition-colors">
          <div className="bg-blue-200 p-2 rounded-lg text-blue-700">
            <BrainCircuit size={24} />
          </div>
          <div>
            <h4 className="font-bold text-blue-900 text-sm">Reflexión Final (Junio Sem 3)</h4>
            <p className="text-xs text-blue-700 mt-1 italic">Análisis metacognitivo del proceso.</p>
          </div>
        </div>
      </div>

      {renderEvaluationModal()}
    </div>
  );
};

export default GanttSection;
