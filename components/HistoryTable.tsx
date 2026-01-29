
import React from 'react';
import { Entry, Project } from '../types';

interface HistoryTableProps {
  entries: Entry[];
  projects: Project[];
  onDeleteEntry: (id: string) => void;
}

const HistoryTable: React.FC<HistoryTableProps> = ({ entries, projects, onDeleteEntry }) => {
  const getProjectName = (id: string) => projects.find(p => p.id === id)?.name || '不明な現場';

  if (entries.length === 0) {
    return (
      <div className="bg-white rounded-2xl border-2 border-dashed border-blue-200 p-12 text-center text-blue-900 font-bold italic">
        本日のデータはまだありません
      </div>
    );
  }

  const dailyTotal = entries.reduce((sum, e) => sum + e.total, 0);
  const dailyArea = entries.reduce((sum, e) => sum + (e.area || 0), 0);

  return (
    <div className="bg-white rounded-2xl shadow-lg border-2 border-blue-100 overflow-hidden">
      <div className="p-5 border-b-2 border-blue-100 bg-blue-900 flex flex-wrap justify-between items-center gap-4">
        <h3 className="font-black text-white text-lg flex items-center gap-2">
          <i className="fas fa-list-ul"></i>
          本日の履歴
        </h3>
        <div className="flex gap-6 text-sm font-black">
          <span className="bg-white text-blue-900 px-3 py-1 rounded-full shadow-sm">
            合計: {dailyArea.toFixed(2)} m²
          </span>
          <span className="bg-orange-500 text-white px-3 py-1 rounded-full shadow-sm">
            総額: ¥{dailyTotal.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-base">
          <thead className="bg-blue-50 text-blue-950 font-black text-xs uppercase tracking-tighter">
            <tr>
              <th className="px-5 py-4 border-b-2 border-blue-100">現場名</th>
              <th className="px-5 py-4 border-b-2 border-blue-100">項目</th>
              <th className="px-5 py-4 border-b-2 border-blue-100">詳細 / 計算</th>
              <th className="px-5 py-4 border-b-2 border-blue-100 text-right">金額</th>
              <th className="px-5 py-4 border-b-2 border-blue-100 text-center">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-blue-50">
            {entries.map((entry) => (
              <tr key={entry.id} className="hover:bg-blue-50 transition-colors">
                <td className="px-5 py-4 font-black text-blue-900 whitespace-nowrap">
                  {getProjectName(entry.projectId)}
                </td>
                <td className="px-5 py-4 font-bold text-slate-900">
                  <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-black mr-2 align-middle ${
                    entry.type === 'AREA' ? 'bg-blue-700 text-white' : 'bg-green-700 text-white'
                  }`}>
                    {entry.type === 'AREA' ? '面積' : '他'}
                  </span>
                  {entry.label}
                </td>
                <td className="px-5 py-4 text-slate-900 font-medium">
                  {entry.type === 'AREA' ? (
                    <span className="flex flex-col">
                      <span className="text-xs text-blue-800 font-bold">
                        {entry.length}mm × {entry.width}mm × {entry.quantity}枚
                      </span>
                      <span className="text-blue-950 font-black">{entry.area?.toFixed(2)} m²</span>
                    </span>
                  ) : (
                    <span>{entry.quantity}個 × ¥{entry.price?.toLocaleString()}</span>
                  )}
                </td>
                <td className="px-5 py-4 text-right font-black text-slate-900 text-lg">
                  ¥{entry.total.toLocaleString()}
                </td>
                <td className="px-5 py-4 text-center">
                  <button
                    onClick={() => onDeleteEntry(entry.id)}
                    className="text-red-600 hover:text-red-800 hover:bg-red-50 transition-all p-2 rounded-full"
                  >
                    <i className="fas fa-trash-can text-lg"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HistoryTable;
