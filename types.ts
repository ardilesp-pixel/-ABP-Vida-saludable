
export type TeamRole = 'Coordinador/a' | 'Investigador/a' | 'Diseñador/a' | 'Comunicador/a';

export interface TeamMember {
  role: TeamRole;
  name: string;
}

export interface TeamData {
  name: string;
  members: TeamMember[];
  agreements: string;
}

export interface JournalEntry {
  id: string;
  week: number;
  whatDidWeDo: string;
  whatDidWeLearn: string;
  difficulties: string;
  date: string;
}

export interface ReflectionData {
  participationScore: number;
  teamworkChecklist: Record<string, boolean>;
  personalReflection: string;
  date: string;
}

export enum Section {
  Inicio = 'Inicio',
  Preguntas = 'Preguntas Guía',
  Diario = 'Diario de Avance',
  Gantt = 'Organización',
  Equipo = 'Nuestro Equipo',
  Reflexion = 'Reflexión'
}
