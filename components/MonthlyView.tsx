
import React, { useState } from 'react';
import { Entry, Project } from '../types';

interface MonthlyViewProps {
  entries: Entry[];
  projects: Project[];
}

const MonthlyView: React.FC<MonthlyViewProps> = ({ entries, projects }) => {
  const [selectedMonth, setSelectedMonth] = useState<string>(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  });

  const months: string[] = Array.from<string>(new Set(entries.map(e => e.date.substring(0, 7)))).sort().reverse();
  
  const filteredEntries = entries.filter(e => e.date.startsWith(selectedMonth));
  
  const projectSummary = projects.map(project => {
    const projectEntries = filteredEntries.filter(e => e.projectId === project.id);
    const totalArea = projectEntries.reduce((sum, e) => sum + (e.area || 0), 0);
    const totalAmount = projectEntries.reduce((sum, e) => sum + e.total, 0);
    return {
      name: project.name,
      totalArea,
      totalAmount,
      count: projectEntries.length
    };
  }).filter(p => p.count > 0);

  const monthTotal = projectSummary.reduce((sum, p) => sum + p.totalAmount, 0);
  const monthArea = projectSummary.reduce((sum, p) => sum + p.totalArea, 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-6 bg-white p-6 rounded-2xl shadow-sm border-2 border-blue-100">
        <h2 className="text-2xl font-black text-blue-950 flex items-center gap-2">
          <i className="fas fa-calendar-check text-blue-700"></i>
          月間閲覧
        </h2>
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="p-3 rounded-xl border-2 border-blue-300 bg-blue-50 text-blue-900 font-black focus:ring-4 focus:ring-blue-200 outline-none shadow-sm text-lg cursor-pointer"
        >
          {months.length > 0 ? months.map(m => (
            <option key={m} value={m}>{m.replace('-', '年')}月</option>
          )) : (
            <option value={selectedMonth}>{selectedMonth.replace('-', '年')}月</option>
          )}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-800 rounded-2xl p-6 text-white shadow-xl flex items-center justify-between border-b-8 border-blue-950">
          <div>
            <p className="text-blue-200 text-sm font-black uppercase tracking-widest mb-1">期間内 合計面積</p>
            <p className="text-4xl font-black">{monthArea.toFixed(2)} <span className="text-xl">m²</span></p>
          </div>
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-3xl">
            <i className="fas fa-chart-area"></i>
          </div>
        </div>
        <div className="bg-orange-600 rounded-2xl p-6 text-white shadow-xl flex items-center justify-between border-b-8 border-orange-800">
          <div>
            <p className="text-orange-200 text-sm font-black uppercase tracking-widest mb-1">期間内 合計金額</p>
            <p className="text-4xl font-black">¥{monthTotal.toLocaleString()}</p>
          </div>
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-3xl">
            <i className="fas fa-coins"></i>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border-2 border-blue-100 overflow-hidden">
        <div className="p-5 border-b-2 border-blue-100 bg-blue-50">
          <h3 className="font-black text-blue-950 text-lg flex items-center gap-2">
            <i className="fas fa-building text-blue-700"></i>
            現場別集計結果
          </h3>
        </div>
        {projectSummary.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-base">
              <thead className="bg-blue-900 text-white font-black text-xs uppercase">
                <tr>
                  <th className="px-6 py-4">現場名</th>
                  <th className="px-6 py-4 text-center">データ件数</th>
                  <th className="px-6 py-4 text-right">面積合計</th>
                  <th className="px-6 py-4 text-right">金額合計</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-blue-50">
                {projectSummary.map((p, idx) => (
                  <tr key={idx} className="hover:bg-blue-50 transition-colors">
                    <td className="px-6 py-5 font-black text-blue-900 text-lg">{p.name}</td>
                    <td className="px-6 py-5 text-center text-slate-900 font-bold">{p.count} 件</td>
                    <td className="px-6 py-5 text-right font-black text-blue-950">{p.totalArea.toFixed(2)} m²</td>
                    <td className="px-6 py-5 text-right font-black text-orange-700 text-xl italic">¥{p.totalAmount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-16 text-center text-blue-900 font-black italic">
            選択された月の記録が見つかりません
          </div>
        )}
      </div>
    </div>
  );
};

export default MonthlyView;
