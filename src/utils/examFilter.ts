import type {
  ChapterMeta,
  ExamFilterMode,
  ExamWorkbookType,
} from '../types/content';
import { CHAPTERS_META } from '../data/chaptersMeta';

export interface ExamBadgeStyle {
  label: string;
  shortLabel: string;
  numberBadgeClass: string;
  tagClass: string;
  textClass: string;
  drawerDefaultClass: string;
  sectionHeaderClass: string;
  sectionBorderClass: string;
}

const MIDTERM_STYLE: ExamBadgeStyle = {
  label: '中間問題集',
  shortLabel: '中間',
  numberBadgeClass: 'bg-sky-700 text-white',
  tagClass: 'bg-sky-100 text-sky-900 border-sky-300',
  textClass: 'text-sky-800',
  drawerDefaultClass:
    'bg-sky-50/70 text-sky-950 border-sky-200 hover:bg-sky-100',
  sectionHeaderClass: 'bg-sky-50 text-sky-950 border-sky-200',
  sectionBorderClass: 'border-sky-600',
};

const FINAL_STYLE: ExamBadgeStyle = {
  label: '期末問題集',
  shortLabel: '期末',
  numberBadgeClass: 'bg-rose-700 text-white',
  tagClass: 'bg-rose-100 text-rose-900 border-rose-300',
  textClass: 'text-rose-800',
  drawerDefaultClass:
    'bg-rose-50/70 text-rose-950 border-rose-200 hover:bg-rose-100',
  sectionHeaderClass: 'bg-rose-50 text-rose-950 border-rose-200',
  sectionBorderClass: 'border-rose-600',
};

const COMMON_STYLE: ExamBadgeStyle = {
  label: '共通',
  shortLabel: '共通',
  numberBadgeClass: 'bg-navy-800 text-white',
  tagClass: 'bg-purple-100 text-purple-900 border-purple-300',
  textClass: 'text-purple-800',
  drawerDefaultClass:
    'bg-white text-navy-800 border-slate-200 hover:bg-navy-50',
  sectionHeaderClass: 'bg-purple-50 text-purple-950 border-purple-200',
  sectionBorderClass: 'border-purple-600',
};

/**
 * 問題番号ラベル（例：「中間 問2-1」「期末 問2-1」「[7-1]」）から試験区分を判定する。
 * 共通項目・一問一答・解法フロー等は null を返す。
 */
export function getExamTypeFromLabel(label: string): ExamWorkbookType | null {
  const trimmed = label.trim();
  if (trimmed.startsWith('期末')) return 'final';
  if (trimmed.startsWith('中間')) return 'midterm';
  return null;
}

/**
 * 指定された問題ラベルが現在の問題集絞り込みモードに一致するか判定する。
 * 共通項目（null）はどのモードでも常に表示対象とする。
 */
export function matchesExamFilter(
  label: string,
  filter: ExamFilterMode
): boolean {
  if (filter === 'all') return true;
  const examType = getExamTypeFromLabel(label);
  if (examType === null) return true;
  return examType === filter;
}

/**
 * 指定された章が現在の問題集絞り込みモードで表示対象となるか判定する。
 */
export function chapterMatchesExamFilter(
  chapter: ChapterMeta,
  filter: ExamFilterMode
): boolean {
  if (filter === 'all') return true;
  return chapter.examScope === 'both' || chapter.examScope === filter;
}

/**
 * 指定された章に含まれる対象問題の件数を返す（第7章一問一答は常に全件）。
 */
export function countChapterProblemsByFilter(
  chapter: ChapterMeta,
  filter: ExamFilterMode
): number {
  if (chapter.id === 'ch7') {
    return chapter.toc.problemItems.length;
  }
  return chapter.toc.problemItems.filter((p) =>
    matchesExamFilter(p.numberLabel, filter)
  ).length;
}

/**
 * 全演習問題（第1〜6章）の試験区分別問題数を算出する。
 */
export function getExamProblemTotals(): {
  all: number;
  midterm: number;
  final: number;
} {
  let midterm = 0;
  let final = 0;
  for (const ch of CHAPTERS_META) {
    if (ch.id === 'ch7') continue;
    for (const p of ch.toc.problemItems) {
      const t = getExamTypeFromLabel(p.numberLabel);
      if (t === 'midterm') midterm += 1;
      else if (t === 'final') final += 1;
    }
  }
  return { all: midterm + final, midterm, final };
}

/**
 * 試験区分に応じた色分けスタイルを返す。
 */
export function getExamBadgeStyle(
  examType: ExamWorkbookType | null
): ExamBadgeStyle {
  if (examType === 'midterm') return MIDTERM_STYLE;
  if (examType === 'final') return FINAL_STYLE;
  return COMMON_STYLE;
}
