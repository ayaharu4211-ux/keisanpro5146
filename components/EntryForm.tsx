
import React, { useState, useEffect } from 'react';
import { EntryType, Entry, Project } from '../types';

interface EntryFormProps {
  projects: Project[];
  onAddEntry: (entry: Omit<Entry, 'id' | 'date'>) => void;
  onAddProject: (name: string) => void;
}

const EntryForm: React.FC<EntryFormProps> = ({ projects, onAddEntry, onAddProject }) => {
  const [type, setType] = useState<EntryType>('AREA');
  const [selectedProjectId, setSelectedProjectId] = useState('');
  const [newProjectName, setNewProjectName] = useState('');
  const [showProjectInput, setShowProjectInput] = useState(false);
  
  // Form fields
  const [label, setLabel] = useState('');
  const [length, setLength] = useState<string>('');
  const [width, setWidth] = useState<string>('');
  const [unitPrice, setUnitPrice] = useState<string>('');
  const [quantity, setQuantity] = useState<string>('1');
  const [price, setPrice] = useState<string>('');

  useEffect(() => {
    if (projects.length > 0 && !selectedProjectId) {
      setSelectedProjectId(projects[0].id);
    }
  }, [projects, selectedProjectId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectId && !showProjectInput) return;

    if (showProjectInput && newProjectName.trim()) {
      onAddProject(newProjectName);
      setNewProjectName('');
      setShowProjectInput(false);
      return;
    }

    const Q = Number(quantity) || 1;
    const baseEntry = {
      projectId: selectedProjectId,
      type,
      label: label.trim() || (type === 'AREA' ? '面積計算' : '諸経費'),
      unitPrice: Number(unitPrice) || 0,
      quantity: Q,
    };

    if (type === 'AREA') {
      const L = Number(length) || 0;
      const W = Number(width) || 0;
      // mm * mm * 枚数 / 1,000,000 = m2
      const area = (L * W * Q) / 1000000;
      onAddEntry({
        ...baseEntry,
        length: L,
        width: W,
        area,
        total: area * (Number(unitPrice) || 0),
      });
    } else {
      const P = Number(price) || 0;
      onAddEntry({
        ...baseEntry,
        price: P,
        total: Q * P,
      });
    }

    // 「名称項目」だけクリアして、数値は「覚えている」状態にする
    setLabel('');
    // 数値はそのまま保持（ユーザーの要望：入れた数値は覚えてほしい）
  };

  const labelClass = "text-sm font-black text-blue-950 mb-1 block";
  const inputClass = "w-full p-3 rounded-lg border-2 border-blue-200 focus:border-blue-600 focus:ring-0 outline-none text-slate-900 font-bold bg-white";

  return (
    <div className="bg-white rounded-2xl shadow-md border-2 border-blue-100 p-6 mb-8">
      <h2 className="text-xl font-black text-blue-900 mb-6 flex items-center gap-2 border-b-2 border-blue-50 pb-2">
        <i className="fas fa-pen-to-square"></i>
        新規データ入力
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className={labelClass}>現場名</label>
            <div className="flex gap-2">
              {!showProjectInput ? (
                <>
                  <select
                    value={selectedProjectId}
                    onChange={(e) => setSelectedProjectId(e.target.value)}
                    className={inputClass}
                    required={!showProjectInput}
                  >
                    <option value="" disabled>現場を選択</option>
                    {projects.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => setShowProjectInput(true)}
                    className="px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-sm"
                  >
                    <i className="fas fa-plus"></i>
                  </button>
                </>
              ) : (
                <>
                  <input
                    type="text"
                    value={newProjectName}
                    onChange={(e) => setNewProjectName(e.target.value)}
                    placeholder="新しい現場名を入力"
                    className={inputClass}
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowProjectInput(false)}
                    className="px-4 bg-slate-600 text-white rounded-lg hover:bg-slate-700"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </>
              )}
            </div>
          </div>

          <div>
            <label className={labelClass}>入力タイプ</label>
            <div className="flex bg-blue-100 p-1.5 rounded-xl border-2 border-blue-200">
              <button
                type="button"
                onClick={() => setType('AREA')}
                className={`flex-1 py-2 rounded-lg text-sm font-black transition ${
                  type === 'AREA' ? 'bg-blue-700 text-white shadow-lg' : 'text-blue-900 hover:bg-blue-200'
                }`}
              >
                面積(mm)
              </button>
              <button
                type="button"
                onClick={() => setType('MISC')}
                className={`flex-1 py-2 rounded-lg text-sm font-black transition ${
                  type === 'MISC' ? 'bg-blue-700 text-white shadow-lg' : 'text-blue-900 hover:bg-blue-200'
                }`}
              >
                その他
              </button>
            </div>
          </div>
        </div>

        <div>
          <label className={labelClass}>名称・項目（未入力でも可）</label>
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder=""
            className={inputClass}
          />
        </div>

        {type === 'AREA' ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className={labelClass}>長さ (mm)</label>
              <input
                type="number"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className={inputClass}
                required
              />
            </div>
            <div>
              <label className={labelClass}>幅 (mm)</label>
              <input
                type="number"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                className={inputClass}
                required
              />
            </div>
            <div>
              <label className={labelClass}>枚数</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className={inputClass}
                required
              />
            </div>
            <div>
              <label className={labelClass}>単価 (円/m2)</label>
              <input
                type="number"
                value={unitPrice}
                onChange={(e) => setUnitPrice(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>数量 / 個数</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className={inputClass}
                required
              />
            </div>
            <div>
              <label className={labelClass}>金額 (円)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className={inputClass}
                required
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-blue-700 text-white font-black py-4 rounded-xl hover:bg-blue-800 transition shadow-xl active:scale-95 flex items-center justify-center gap-3 text-lg"
        >
          <i className="fas fa-check-double"></i>
          データを確定・保存
        </button>
      </form>
    </div>
  );
};

export default EntryForm;
