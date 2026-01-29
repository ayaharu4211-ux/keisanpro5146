
import React, { useState, useEffect, useMemo } from 'react';
import Layout from './components/Layout';
import EntryForm from './components/EntryForm';
import HistoryTable from './components/HistoryTable';
import MonthlyView from './components/MonthlyView';
import { Project, Entry } from './types';
import { getProjects, saveProjects, getEntries, saveEntries } from './utils/storage';

const App: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [activeTab, setActiveTab] = useState<'DAILY' | 'MONTHLY'>('DAILY');

  // Load initial data
  useEffect(() => {
    const storedProjects = getProjects();
    const storedEntries = getEntries();
    setProjects(storedProjects);
    setEntries(storedEntries);
  }, []);

  // Save data on changes
  useEffect(() => {
    saveProjects(projects);
  }, [projects]);

  useEffect(() => {
    saveEntries(entries);
  }, [entries]);

  const handleAddProject = (name: string) => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name,
      createdAt: new Date().toISOString(),
    };
    setProjects(prev => [...prev, newProject]);
  };

  const handleAddEntry = (entryData: Omit<Entry, 'id' | 'date'>) => {
    const today = new Date().toISOString().split('T')[0];
    const newEntry: Entry = {
      ...entryData,
      id: crypto.randomUUID(),
      date: today,
    };
    setEntries(prev => [...prev, newEntry]);
  };

  const handleDeleteEntry = (id: string) => {
    if (window.confirm('このデータを削除しますか？')) {
      setEntries(prev => prev.filter(e => e.id !== id));
    }
  };

  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);
  const todayEntries = useMemo(() => entries.filter(e => e.date === todayStr), [entries, todayStr]);

  return (
    <Layout>
      <div className="mb-6 flex p-1 bg-white border border-blue-100 rounded-xl shadow-sm">
        <button
          onClick={() => setActiveTab('DAILY')}
          className={`flex-1 py-3 px-4 rounded-lg font-bold transition flex items-center justify-center gap-2 ${
            activeTab === 'DAILY' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-blue-50'
          }`}
        >
          <i className="fas fa-edit"></i>
          日次入力
        </button>
        <button
          onClick={() => setActiveTab('MONTHLY')}
          className={`flex-1 py-3 px-4 rounded-lg font-bold transition flex items-center justify-center gap-2 ${
            activeTab === 'MONTHLY' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-blue-50'
          }`}
        >
          <i className="fas fa-calendar-alt"></i>
          月間閲覧
        </button>
      </div>

      {activeTab === 'DAILY' ? (
        <div className="animate-in fade-in duration-300">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-blue-900">
              {todayStr.replace(/-/g, '/')} <span className="text-sm font-normal text-slate-500 ml-2">本日の記録</span>
            </h2>
          </div>
          <EntryForm 
            projects={projects} 
            onAddEntry={handleAddEntry} 
            onAddProject={handleAddProject} 
          />
          <HistoryTable 
            entries={todayEntries} 
            projects={projects} 
            onDeleteEntry={handleDeleteEntry}
          />
        </div>
      ) : (
        <div className="animate-in slide-in-from-right duration-300">
          <MonthlyView entries={entries} projects={projects} />
        </div>
      )}

      {/* Persistent Summary Bubble for Mobile or Sidebar */}
      {activeTab === 'DAILY' && todayEntries.length > 0 && (
        <div className="fixed bottom-20 right-4 left-4 md:left-auto md:w-64 bg-white border border-blue-200 shadow-2xl rounded-2xl p-4 flex items-center justify-between z-40 animate-bounce-subtle">
          <div className="text-xs text-slate-500 font-bold uppercase">本日合計</div>
          <div className="text-right">
            <div className="text-blue-600 font-black">¥{todayEntries.reduce((s, e) => s + e.total, 0).toLocaleString()}</div>
            <div className="text-[10px] text-slate-400">{todayEntries.reduce((s, e) => s + (e.area || 0), 0).toFixed(2)} m²</div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
