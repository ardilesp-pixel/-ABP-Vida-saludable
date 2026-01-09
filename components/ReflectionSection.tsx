
import React, { useState } from 'react';
import { Star, CheckCircle2, Heart, Award, Send } from 'lucide-react';

const ReflectionSection: React.FC = () => {
  const [participation, setParticipation] = useState(0);
  const [teamCheck, setTeamCheck] = useState({
    respect: false,
    listening: false,
    tasks: false,
    support: false
  });
  const [text, setText] = useState('');

  const handleSave = () => {
    alert('¡Tu reflexión ha sido guardada! Recuerda que esto es parte de tu aprendizaje continuo.');
    setParticipation(0);
    setTeamCheck({ respect: false, listening: false, tasks: false, support: false });
    setText('');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Pausas de Reflexión y Avance 🧘‍♂️</h2>
        <p className="text-slate-500">La evaluación nos ayuda a mejorar. Tómate un momento para pensar en tu proceso.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Participation Rubric */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col h-full">
          <div className="bg-purple-100 p-3 rounded-xl text-purple-600 w-fit mb-4">
            <Award size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-4">Mi Participación</h3>
          <p className="text-sm text-slate-500 mb-6 flex-1">¿Qué tan comprometido/a me sentí con el trabajo de hoy?</p>
          
          <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl">
            {[1, 2, 3, 4, 5].map((star) => (
              <button 
                key={star} 
                onClick={() => setParticipation(star)}
                className={`transition-transform hover:scale-125 ${participation >= star ? 'text-amber-500' : 'text-slate-300'}`}
              >
                <Star size={32} fill={participation >= star ? 'currentColor' : 'none'} />
              </button>
            ))}
          </div>
          <p className="text-center mt-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
            {participation === 0 ? 'Selecciona una puntuación' : participation < 3 ? 'Puedo mejorar' : participation < 5 ? '¡Buen trabajo!' : '¡Excelente compromiso!'}
          </p>
        </div>

        {/* Teamwork Checklist */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col h-full">
          <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600 w-fit mb-4">
            <CheckCircle2 size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-4">Trabajo en Equipo</h3>
          <p className="text-sm text-slate-500 mb-6">Marca lo que logramos como grupo:</p>
          
          <div className="space-y-3 flex-1">
            {[
              { id: 'respect', label: 'Nos tratamos con respeto' },
              { id: 'listening', label: 'Escuchamos todas las ideas' },
              { id: 'tasks', label: 'Cumplimos con nuestras tareas' },
              { id: 'support', label: 'Nos ayudamos mutuamente' }
            ].map((item) => (
              <label key={item.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 cursor-pointer hover:bg-emerald-50 transition-colors">
                <input 
                  type="checkbox" 
                  checked={teamCheck[item.id as keyof typeof teamCheck]}
                  onChange={() => setTeamCheck({...teamCheck, [item.id]: !teamCheck[item.id as keyof typeof teamCheck]})}
                  className="w-5 h-5 rounded-md text-emerald-600 border-slate-300 focus:ring-emerald-500" 
                />
                <span className="text-sm text-slate-700 font-medium">{item.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Personal Reflection */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col h-full">
          <div className="bg-rose-100 p-3 rounded-xl text-rose-600 w-fit mb-4">
            <Heart size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-4">Reflexión Personal</h3>
          <p className="text-sm text-slate-500 mb-4">¿Qué fue lo que más me gustó de trabajar en este proyecto esta semana?</p>
          
          <textarea 
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200 outline-none focus:bg-white focus:ring-2 focus:ring-rose-500 min-h-[120px] text-sm flex-1"
            placeholder="Escribe aquí tus pensamientos..."
          />
        </div>
      </div>

      <div className="flex justify-center">
        <button 
          onClick={handleSave}
          className="bg-slate-800 text-white px-10 py-4 rounded-2xl font-bold shadow-xl hover:bg-slate-900 flex items-center gap-3 transition-transform active:scale-95"
        >
          <Send size={20} /> Enviar Reflexión Semanal
        </button>
      </div>

      <div className="bg-amber-50 p-8 rounded-3xl border border-amber-100 text-center">
        <h4 className="text-xl font-bold text-amber-800 mb-4">💡 Recuerda</h4>
        <p className="text-amber-700 max-w-2xl mx-auto leading-relaxed">
          Esta evaluación es <b>formativa</b>. No buscamos una nota, buscamos entender cómo aprendes mejor y qué necesitas para brillar en tu equipo. ¡Tus respuestas nos ayudan a ser mejores profesores para ti!
        </p>
      </div>
    </div>
  );
};

export default ReflectionSection;
