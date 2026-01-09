
import React, { useState } from 'react';
import { TeamData, TeamRole } from '../types';
import { TEAMS } from '../constants';
import { User, ClipboardCheck, MessageCircle, Info } from 'lucide-react';

interface Props {
  data: TeamData | null;
  onSave: (data: TeamData) => void;
}

const ROLES: TeamRole[] = ['Coordinador/a', 'Investigador/a', 'Diseñador/a', 'Comunicador/a'];

const TeamSection: React.FC<Props> = ({ data, onSave }) => {
  const [selectedTeam, setSelectedTeam] = useState(data?.name || '');
  const [members, setMembers] = useState(data?.members || ROLES.map(r => ({ role: r, name: '' })));
  const [agreements, setAgreements] = useState(data?.agreements || '');

  const handleSave = () => {
    if (!selectedTeam) return alert('Por favor selecciona un nombre de equipo.');
    onSave({ name: selectedTeam, members, agreements });
    alert('¡Información del equipo guardada con éxito!');
  };

  const updateMember = (role: TeamRole, name: string) => {
    setMembers(members.map(m => m.role === role ? { ...m, name } : m));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4">
        <div className="bg-blue-100 p-4 rounded-2xl text-blue-600">
          <User size={32} />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Nuestro Equipo 🍎🥦</h2>
          <p className="text-slate-500">Organiza los roles y acuerdos para un gran trabajo colaborativo.</p>
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-200">
        <label className="block text-sm font-bold text-slate-700 mb-3">Nombre del Equipo (Fruta o Verdura)</label>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-9 gap-3">
          {TEAMS.map((team) => (
            <button
              key={team}
              onClick={() => setSelectedTeam(team)}
              className={`
                p-3 rounded-xl text-sm font-bold transition-all border
                ${selectedTeam === team 
                  ? 'bg-emerald-600 text-white border-emerald-600 scale-105 shadow-md shadow-emerald-100' 
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-emerald-300'}
              `}
            >
              {team}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <ClipboardCheck className="text-emerald-500" /> Roles del Equipo
          </h3>
          <div className="space-y-4">
            {ROLES.map((role) => {
              const member = members.find(m => m.role === role);
              return (
                <div key={role} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 focus-within:ring-2 focus-within:ring-emerald-500 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">{role}</label>
                    <Info size={14} className="text-slate-300" />
                  </div>
                  <input
                    type="text"
                    placeholder={`Nombre del/la ${role.toLowerCase()}`}
                    value={member?.name || ''}
                    onChange={(e) => updateMember(role, e.target.value)}
                    className="w-full bg-transparent outline-none font-bold text-slate-800 text-lg placeholder:text-slate-300"
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <MessageCircle className="text-amber-500" /> Acuerdos y Normas
          </h3>
          <div className="bg-white p-1 rounded-2xl shadow-sm border border-slate-200">
            <textarea
              value={agreements}
              onChange={(e) => setAgreements(e.target.value)}
              placeholder="Ejemplo: Todos participamos en las reuniones, respetamos los tiempos, pedimos ayuda si la necesitamos..."
              className="w-full p-6 min-h-[350px] rounded-2xl bg-slate-50 border-none outline-none focus:bg-white transition-colors"
            />
          </div>
          <button
            onClick={handleSave}
            className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-colors"
          >
            Guardar Configuración del Equipo
          </button>
        </div>
      </div>

      <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 flex gap-4">
        <div className="bg-blue-200 text-blue-700 p-3 rounded-full h-fit">
          <Info size={24} />
        </div>
        <div className="text-sm text-blue-800 leading-relaxed">
          <p className="font-bold mb-1">Dato importante sobre roles:</p>
          <p>Para equipos de 5 integrantes, se recomienda duplicar el rol de <b>Investigador/a</b> o <b>Diseñador/a</b> para equilibrar la carga de trabajo.</p>
        </div>
      </div>
    </div>
  );
};

export default TeamSection;
