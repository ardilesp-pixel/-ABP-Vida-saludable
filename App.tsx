
import React, { useState, useEffect } from 'react';
import { Section, JournalEntry, TeamData } from './types';
import { NAV_ITEMS, DRIVING_QUESTION } from './constants';
import { Menu, X, ChevronRight, Heart, Sparkles, Apple, Carrot, Cherry, Leaf } from 'lucide-react';
import HomeSection from './components/HomeSection';
import QuestionsSection from './components/QuestionsSection';
import JournalSection from './components/JournalSection';
import GanttSection from './components/GanttSection';
import TeamSection from './components/TeamSection';
import ReflectionSection from './components/ReflectionSection';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>(Section.Inicio);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [teamData, setTeamData] = useState<TeamData | null>(null);

  useEffect(() => {
    const savedEntries = localStorage.getItem('journal_entries');
    if (savedEntries) setJournalEntries(JSON.parse(savedEntries));
    
    const savedTeam = localStorage.getItem('team_data');
    if (savedTeam) setTeamData(JSON.parse(savedTeam));
  }, []);

  const saveJournal = (entries: JournalEntry[]) => {
    setJournalEntries(entries);
    localStorage.setItem('journal_entries', JSON.stringify(entries));
  };

  const saveTeam = (data: TeamData) => {
    setTeamData(data);
    localStorage.setItem('team_data', JSON.stringify(data));
  };

  const renderSection = () => {
    switch (activeSection) {
      case Section.Inicio: return <HomeSection onStart={() => setActiveSection(Section.Equipo)} />;
      case Section.Preguntas: return <QuestionsSection />;
      case Section.Diario: return <JournalSection entries={journalEntries} onSave={saveJournal} />;
      case Section.Gantt: return <GanttSection />;
      case Section.Equipo: return <TeamSection data={teamData} onSave={saveTeam} />;
      case Section.Reflexion: return <ReflectionSection />;
      default: return <HomeSection onStart={() => setActiveSection(Section.Equipo)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      {/* Mobile Header */}
      <header className="md:hidden bg-emerald-600 text-white p-4 flex justify-between items-center sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-2">
          <div className="bg-white p-1 rounded-lg animate-heartbeat">
             <Heart size={20} className="text-emerald-600 fill-current" />
          </div>
          <span className="font-bold text-lg">Bitácora ABP</span>
        </div>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-1">
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <nav className={`
        fixed inset-0 z-40 bg-white transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} 
        transition-transform duration-300 ease-in-out md:relative md:translate-x-0 
        md:w-72 md:h-screen md:sticky md:top-0 border-r border-slate-200 flex flex-col
      `}>
        <div className="hidden md:flex p-6 items-center gap-3 border-b border-slate-100">
          <div className="bg-emerald-100 p-2 rounded-xl text-emerald-600 animate-heartbeat">
            <Heart size={24} fill="currentColor" />
          </div>
          <div>
            <h1 className="font-bold text-slate-800 text-xl leading-none">ABP</h1>
            <p className="text-emerald-600 text-xs font-semibold uppercase tracking-wider mt-1">Vida Saludable</p>
          </div>
        </div>

        <div className="p-4 md:p-6 flex-1 space-y-2 mt-16 md:mt-0 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                setActiveSection(item.label as Section);
                setIsMenuOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200
                ${activeSection === item.label 
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200 translate-x-1' 
                  : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-600'}
              `}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
              {activeSection === item.label && <ChevronRight className="ml-auto" size={16} />}
            </button>
          ))}
        </div>

        {/* Sidebar Footer: Animated Fruits Zone */}
        <div className="p-6 border-t border-slate-100 bg-emerald-50/30 overflow-hidden relative h-40">
           <div className="flex justify-center items-end gap-6 h-full pb-4">
              <div className="animate-float text-emerald-500">
                <Apple size={36} fill="currentColor" fillOpacity={0.2} />
              </div>
              <div className="animate-float-delayed text-orange-500">
                <Carrot size={40} fill="currentColor" fillOpacity={0.2} />
              </div>
              <div className="animate-float-fast text-rose-500">
                <Cherry size={32} fill="currentColor" fillOpacity={0.2} />
              </div>
              <div className="animate-float text-teal-500">
                <Leaf size={28} fill="currentColor" fillOpacity={0.2} />
              </div>
           </div>
           <p className="absolute bottom-2 left-0 w-full text-center text-[10px] font-bold text-emerald-800/40 uppercase tracking-[0.2em]">Cuidando tu salud</p>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-10 max-w-5xl mx-auto w-full">
        {renderSection()}
      </main>

      {/* Overlay for mobile menu */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-30 md:hidden" 
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
