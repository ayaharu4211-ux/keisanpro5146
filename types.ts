
export type EntryType = 'AREA' | 'MISC';

export interface Entry {
  id: string;
  projectId: string;
  type: EntryType;
  date: string; // YYYY-MM-DD
  label: string;
  length?: number;
  width?: number;
  area?: number;
  unitPrice: number;
  quantity: number; // 面積の場合は「枚数」、その他の場合は「数量」
  price?: number;
  total: number;
}

export interface Project {
  id: string;
  name: string;
  createdAt: string;
}

export interface MonthlySummary {
  month: string; // YYYY-MM
  totalAmount: number;
  totalArea: number;
}
