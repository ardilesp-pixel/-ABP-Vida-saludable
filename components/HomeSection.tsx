
import React from 'react';
import { Heart, Apple, Dumbbell, Users, Lightbulb } from 'lucide-react';
import { DRIVING_QUESTION } from '../constants';

interface Props {
  onStart: () => void;
}

const HomeSection: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl p-8 text-white shadow-xl overflow-hidden relative">
        <div className="relative z-10">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">¡Bienvenidos al Proyecto Vida Saludable! 🌱</h1>
          <p className="text-emerald-50 text-lg md:text-xl max-w-2xl leading-relaxed">
            Un viaje de aprendizaje para transformar nuestra escuela en un lugar más sano, activo y feliz. 
            ¡Ustedes son los protagonistas de este cambio!
          </p>
        </div>
        <div className="absolute top-0 right-0 -mr-16 -mt-16 opacity-10 animate-heartbeat">
          <Heart size={300} fill="currentColor" />
        </div>
      </div>

      {/* Pregunta Clave Ultra Visible */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border-2 border-emerald-100 relative overflow-hidden group hover:border-emerald-300 transition-colors">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
          <Lightbulb size={120} className="text-emerald-600" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
          <div className="bg-emerald-100 p-4 rounded-2xl text-emerald-600 shrink-0">
            <Lightbulb size={40} className="animate-pulse" />
          </div>
          <div>
            <span className="text-emerald-600 font-bold text-xs uppercase tracking-widest mb-2 block">Nuestro Gran Desafío (Pregunta Clave)</span>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 italic leading-relaxed">
              "{DRIVING_QUESTION}"
            </h2>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex gap-4">
          <div className="bg-orange-100 p-4 rounded-xl text-orange-600 h-fit">
            <Heart size={32} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Objetivo del Proyecto</h3>
            <p className="text-slate-600 leading-relaxed">
              Comprender la importancia de adoptar hábitos saludables desde una mirada integral, vinculando el aprendizaje con nuestra realidad personal y comunitaria.
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex gap-4">
          <div className="bg-blue-100 p-4 rounded-xl text-blue-600 h-fit">
            <Users size={32} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Trabajo en Equipo</h3>
            <p className="text-slate-600 leading-relaxed">
              9 equipos organizados para investigar, diseñar soluciones creativas y proponer mejoras concretas para el bienestar de todos.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Apple className="text-rose-500" />
          ¿Qué aprenderemos en esta bitácora?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Ciencias Naturales', desc: 'Beneficios de la actividad física y el autocuidado.', color: 'emerald' },
            { title: 'Matemática', desc: 'Interpretar gráficos y comunicar conclusiones reales.', color: 'blue' },
            { title: 'Educación Física', desc: 'Reconocer hábitos para una vida activa y saludable.', color: 'orange' },
            { title: 'Artes Visuales', desc: 'Comunicar mensajes mediante producciones artísticas.', color: 'purple' },
            { title: 'Tecnología', desc: 'Usar herramientas digitales para colaborar y presentar.', color: 'rose' }
          ].map((subj) => (
            <div key={subj.title} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="font-bold text-slate-800 mb-1">{subj.title}</h4>
              <p className="text-sm text-slate-600">{subj.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-4">
           <div className="bg-emerald-200 p-3 rounded-full text-emerald-700 animate-bounce">
              <Dumbbell size={24} />
           </div>
           <div>
              <p className="font-bold text-emerald-900">¿Listos para empezar?</p>
              <p className="text-emerald-700 text-sm">Organiza tu equipo y comienza tu diario de hoy.</p>
           </div>
        </div>
        <button 
          onClick={onStart}
          className="bg-emerald-600 text-white px-6 py-2 rounded-xl font-semibold shadow-md hover:bg-emerald-700 transition-colors"
        >
          Comenzar
        </button>
      </div>
    </div>
  );
};

export default HomeSection;
