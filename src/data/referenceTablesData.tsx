import type { ReactNode } from 'react';
import { MathTex } from '../components/common/MathTex';

export type ReferenceTableCategoryId = 'modeling' | 'vibration';

export interface ReferenceTableCategoryMeta {
  id: ReferenceTableCategoryId;
  label: string;
  badgeBgClass: string;
  borderClass: string;
  accentTextClass: string;
}

export const REFERENCE_TABLE_CATEGORIES: ReferenceTableCategoryMeta[] = [
  {
    id: 'modeling',
    label: '力学モデル・慣性モーメント',
    badgeBgClass: 'bg-navy-800',
    borderClass: 'border-navy-800',
    accentTextClass: 'text-navy-900',
  },
  {
    id: 'vibration',
    label: '振動分類・応答形式',
    badgeBgClass: 'bg-emerald-700',
    borderClass: 'border-emerald-700',
    accentTextClass: 'text-emerald-950',
  },
];

export interface ReferenceTableHeader {
  label: ReactNode;
  align?: 'left' | 'center' | 'right';
}

export interface ReferenceTableRow {
  cells: (string | ReactNode)[];
  searchText: string;
  highlightImportant?: boolean;
}

export interface ReferenceTableDef {
  id: string;
  numberCircle: string;
  category: ReferenceTableCategoryId;
  title: string;
  sourceBadge: string;
  isLargeTable?: boolean;
  leadNotes?: ReactNode;
  headers: ReferenceTableHeader[];
  rows: ReferenceTableRow[];
  footerNotes?: ReactNode;
  keywords: string[];
}

export function normalizeTableQuery(input: string): string {
  return input
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[−ー―]/g, '-')
    .replace(/[＝]/g, '=')
    .replace(/\s+/g, ' ')
    .trim();
}

function compactText(text: string): string {
  return normalizeTableQuery(text).replace(/[\s.]/g, '');
}

export function matchesTableQuery(haystack: string, rawQuery: string): boolean {
  const q = normalizeTableQuery(rawQuery);
  if (!q) return true;
  if (normalizeTableQuery(haystack).includes(q)) return true;
  const qCompact = compactText(q);
  if (!qCompact) return true;
  return compactText(haystack).includes(qCompact);
}

export function filterReferenceTable(
  table: ReferenceTableDef,
  rawQuery: string
): { matchedTable: boolean; matchedRowIndices: number[] } {
  const q = normalizeTableQuery(rawQuery);
  if (!q) {
    return {
      matchedTable: true,
      matchedRowIndices: table.rows.map((_, idx) => idx),
    };
  }

  const matchedRowIndices: number[] = [];
  table.rows.forEach((row, idx) => {
    if (matchesTableQuery(row.searchText, q)) {
      matchedRowIndices.push(idx);
    }
  });

  if (matchedRowIndices.length > 0) {
    return { matchedTable: true, matchedRowIndices };
  }

  const metaHaystack = [table.title, table.sourceBadge, ...table.keywords].join(
    ' '
  );
  if (matchesTableQuery(metaHaystack, q)) {
    return {
      matchedTable: true,
      matchedRowIndices: table.rows.map((_, idx) => idx),
    };
  }

  return { matchedTable: false, matchedRowIndices: [] };
}

/**
 * 機械力学 頻出数表・特性一覧（問題集・試験参考資料準拠）
 * クイック検索用のチップ文字列（ReferenceTablesPage.tsx の QUICK_SEARCH_CHIPS）と同期すること。
 */
export const REFERENCE_TABLES: ReferenceTableDef[] = [
  {
    id: 'ref-inertia',
    numberCircle: '①',
    category: 'modeling',
    title: '代表的な剛体の慣性モーメント一覧',
    sourceBadge: '問題集記載値',
    keywords: ['慣性モーメント', '円板', '円柱', '棒', '質点', 'I', 'J'],
    headers: [
      { label: '対象剛体', align: 'left' },
      { label: '回転軸の位置', align: 'left' },
      { label: '慣性モーメント', align: 'center' },
      { label: '備考', align: 'left' },
    ],
    rows: [
      {
        cells: [
          '均質な円板・円柱（質量 M, 半径 R）',
          '重心周り',
          <MathTex tex="\frac{1}{2}MR^2" />,
          '問題集 問1-4〜1-7, 問2-2 等で明記',
        ],
        searchText: '均質な円板 円柱 重心周り 1/2 MR^2 mr^2/2',
        highlightImportant: true,
      },
      {
        cells: [
          '一様な棒（質量 m, 長さ L）',
          '端点周り',
          <MathTex tex="\frac{1}{3}mL^2" />,
          '中間問題集 問2-15 で明記',
        ],
        searchText: '一様な棒 端点周り 1/3 mL^2 mL^2/3',
      },
      {
        cells: [
          '質点（質量 m, 支点からの距離 l）',
          '支点周り',
          <MathTex tex="ml^2" />,
          '中間問題集 問2-16 で明記',
        ],
        searchText: '質点 支点周り ml^2',
      },
    ],
  },
  {
    id: 'ref-damping',
    numberCircle: '②',
    category: 'vibration',
    title: '減衰比 ζ による1自由度自由振動の分類',
    sourceBadge: '事前配布参考資料',
    keywords: ['減衰比', '不減衰', '不足減衰', '臨界減衰', '過減衰', '自由振動'],
    headers: [
      { label: '分類', align: 'left' },
      { label: <>減衰比 <MathTex tex="\zeta" /> の条件</>, align: 'center' },
      { label: '変位応答の一般解', align: 'left' },
    ],
    rows: [
      {
        cells: [
          '不減衰',
          <MathTex tex="\zeta = 0" />,
          <MathTex tex="x = a\cos\omega_n t + b\sin\omega_n t" />,
        ],
        searchText: '不減衰 0 cos sin',
      },
      {
        cells: [
          '不足減衰（減衰振動）',
          <MathTex tex="0 < \zeta < 1" />,
          <MathTex tex="x = e^{-\zeta\omega_n t}\left(a\cos\omega_d t + b\sin\omega_d t\right)" />,
        ],
        searchText: '不足減衰 減衰振動 0<ζ<1 ωd',
        highlightImportant: true,
      },
      {
        cells: [
          '臨界減衰',
          <MathTex tex="\zeta = 1" />,
          <MathTex tex="x = (A + Bt)e^{-\omega_n t}" />,
        ],
        searchText: '臨界減衰 ζ=1',
      },
      {
        cells: [
          '過減衰',
          <MathTex tex="\zeta > 1" />,
          <MathTex tex="x = Ae^{\lambda_1 t} + Be^{\lambda_2 t}" />,
        ],
        searchText: '過減衰 ζ>1 λ1 λ2',
      },
    ],
  },
];
