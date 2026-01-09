
import React, { useState } from 'react';
import { JournalEntry } from '../types';
// Added BookOpen to imports
import { Plus, Calendar, AlertCircle, Sparkles, Trash2, BookOpen } from 'lucide-react';

interface Props {
  entries: JournalEntry[];
  onSave: (entries: JournalEntry[]) => void;
}

const JournalSection: React.FC<Props> = ({ entries, onSave }) => {
  const [showForm, setShowForm] = useState(false);
  const [newEntry, setNewEntry] = useState({
    week: 1,
    whatDidWeDo: '',
    whatDidWeLearn: '',
    difficulties: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const entry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('es-CL'),
      ...newEntry
    };
    onSave([entry, ...entries]);
    setShowForm(false);
    setNewEntry({ week: 1, whatDidWeDo: '', whatDidWeLearn: '', difficulties: '' });
  };

  const deleteEntry = (id: string) => {
    onSave(entries.filter(e => e.id !== id));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Diario de Avance ✍️</h2>
          <p className="text-slate-500">Registra tus progresos semanales y reflexiona en equipo.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="flex items-center justify-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all"
        >
          {showForm ? 'Cerrar Registro' : <><Plus size={20} /> Nuevo Registro</>}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-xl border border-emerald-100 space-y-4 animate-in zoom-in-95 duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Semana del Proyecto</label>
              <select 
                value={newEntry.week}
                onChange={(e) => setNewEntry({...newEntry, week: parseInt(e.target.value)})}
                className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                {[1, 2, 3, 4, 5, 6, 7].map(w => <option key={w} value={w}>Semana {w}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Fecha</label>
              <input type="text" disabled value={new Date().toLocaleDateString('es-CL')} className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-500" />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1 flex items-center gap-2">
                <Calendar size={16} className="text-emerald-500" /> ¿Qué hicimos hoy/esta semana?
              </label>
              <textarea 
                required
                value={newEntry.whatDidWeDo}
                onChange={(e) => setNewEntry({...newEntry, whatDidWeDo: e.target.value})}
                placeholder="Describe las actividades y tareas realizadas..."
                className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 min-h-[100px] outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1 flex items-center gap-2">
                <Sparkles size={16} className="text-amber-500" /> ¿Qué aprendimos en equipo?
              </label>
              <textarea 
                required
                value={newEntry.whatDidWeLearn}
                onChange={(e) => setNewEntry({...newEntry, whatDidWeLearn: e.target.value})}
                placeholder="Comparte los descubrimientos y nuevos conocimientos..."
                className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 min-h-[100px] outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1 flex items-center gap-2">
                <AlertCircle size={16} className="text-rose-500" /> ¿Qué dificultades tuvimos?
              </label>
              <textarea 
                required
                value={newEntry.difficulties}
                onChange={(e) => setNewEntry({...newEntry, difficulties: e.target.value})}
                placeholder="¿Hubo algún problema? ¿Cómo intentaron resolverlo?"
                className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 min-h-[100px] outline-none"
              />
            </div>
          </div>

          <button type="submit" className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg">
            Guardar Avance Semanal
          </button>
        </form>
      )}

      <div className="space-y-6">
        {entries.length === 0 ? (
          <div className="bg-slate-100 border-2 border-dashed border-slate-300 rounded-3xl p-12 text-center text-slate-400">
             <BookOpen size={48} className="mx-auto mb-4 opacity-50" />
             <p className="text-lg">No hay registros aún. ¡Comienza a escribir la historia de tu equipo!</p>
          </div>
        ) : (
          entries.map((entry) => (
            <div key={entry.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="bg-slate-50 px-6 py-4 flex justify-between items-center border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">Semana {entry.week}</span>
                  <span className="text-slate-400 text-sm font-medium">{entry.date}</span>
                </div>
                <button onClick={() => deleteEntry(entry.id)} className="text-slate-300 hover:text-rose-500 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2">Lo que hicimos</h4>
                  <p className="text-slate-700 leading-relaxed text-sm">{entry.whatDidWeDo}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-2">Lo que aprendimos</h4>
                  <p className="text-slate-700 leading-relaxed text-sm">{entry.whatDidWeLearn}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-rose-500 uppercase tracking-widest mb-2">Dificultades</h4>
                  <p className="text-slate-700 leading-relaxed text-sm">{entry.difficulties}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default JournalSection;
