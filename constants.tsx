
import React from 'react';
import { Section } from './types';
import { Home, HelpCircle, BookOpen, Calendar, Users, Heart } from 'lucide-react';

export const TEAMS = [
  'Manzana', 'Plátano', 'Frutilla', 'Naranja', 'Uva', 'Zanahoria', 'Brócoli', 'Tomate', 'Palta'
];

export const NAV_ITEMS = [
  { label: Section.Inicio, icon: <Home size={20} /> },
  { label: Section.Equipo, icon: <Users size={20} /> },
  { label: Section.Preguntas, icon: <HelpCircle size={20} /> },
  { label: Section.Diario, icon: <BookOpen size={20} /> },
  { label: Section.Gantt, icon: <Calendar size={20} /> },
  { label: Section.Reflexion, icon: <Heart size={20} /> },
];

export const ABP_STAGES = [
  {
    title: 'Investigación',
    questions: [
      '¿Qué alimentos son saludables y cuáles no?',
      '¿Cuánta actividad física necesitamos a nuestra edad?',
      '¿Cómo afecta la pubertad a nuestras necesidades de salud?'
    ]
  },
  {
    title: 'Diseño de Soluciones',
    questions: [
      '¿Qué campaña podemos crear para motivar a otros?',
      '¿Cómo presentaremos los datos de nuestra investigación?',
      '¿Qué materiales artísticos usaremos para comunicar?'
    ]
  },
  {
    title: 'Implementación',
    questions: [
      '¿Cómo llevaremos a cabo nuestra feria saludable?',
      '¿Están listos nuestros prototipos y presentaciones?',
      '¿Cómo organizaremos el espacio escolar?'
    ]
  },
  {
    title: 'Socialización',
    questions: [
      '¿Qué impacto tuvo nuestro proyecto?',
      '¿Qué aprendimos del trabajo de otros equipos?',
      '¿Cómo seguiremos cuidándonos en el futuro?'
    ]
  }
];

export const DRIVING_QUESTION = "¿Cómo podemos promover hábitos de vida saludable en nuestra comunidad escolar y comprender por qué son fundamentales para nuestra vida cotidiana?";

export const GANTT_WEEKS = [
  { week: 1, label: 'Mayo - Sem 1', task: 'Formación de equipos.', phase: 'Inicio', progress: 100 },
  { week: 2, label: 'Mayo - Sem 2', task: 'Investigación y datos.', phase: 'Investigación', progress: 100 },
  { week: 3, label: 'Mayo - Sem 3', task: 'Análisis y Coevaluación.', phase: 'Investigación', progress: 80, eval: 'coevaluation' },
  { week: 4, label: 'Mayo - Sem 4', task: 'Diseño de propuestas.', phase: 'Diseño', progress: 40 },
  { week: 5, label: 'Junio - Sem 1', task: 'Prototipos y Cotejo.', phase: 'Implementación', progress: 20, eval: 'checklist' },
  { week: 6, label: 'Junio - Sem 2', task: 'Ensayo y ajustes.', phase: 'Preparación', progress: 0 },
  { week: 7, label: 'Junio - Sem 3', task: 'Feria y Reflexión.', phase: 'Socialización', progress: 0, eval: 'reflection' },
];
