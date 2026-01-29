
import { Project, Entry } from '../types';

const PROJECTS_KEY = 'm2_tool_projects';
const ENTRIES_KEY = 'm2_tool_entries';

export const getProjects = (): Project[] => {
  const data = localStorage.getItem(PROJECTS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveProjects = (projects: Project[]) => {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
};

export const getEntries = (): Entry[] => {
  const data = localStorage.getItem(ENTRIES_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveEntries = (entries: Entry[]) => {
  localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
};
