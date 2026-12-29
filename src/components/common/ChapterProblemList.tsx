import React from 'react';
import { Filter } from 'lucide-react';
import type { ChapterMeta, ProblemItem } from '../../types/content';
import { useExamFilter } from '../../context/ExamFilterContext';
import {
  getExamBadgeStyle,
  getExamTypeFromLabel,
  matchesExamFilter,
} from '../../utils/examFilter';
import { ProblemCard } from './ProblemCard';

export interface ChapterProblemListProps {
  chapter: ChapterMeta;
  problems: ProblemItem[];
}

/**
 * 第1〜6章の演習問題一覧（中間／期末のセクション見出し区切り＋問題集絞り込み対応）
 */
export const ChapterProblemList: React.FC<ChapterProblemListProps> = ({
  chapter,
  problems,
}) => {
  const { examFilter, setExamFilter } = useExamFilter();

  const filteredProblems = problems.filter((p) =>
    matchesExamFilter(p.numberBadge, examFilter)
  );

  if (problems.length === 0) {
    return (
      <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-6 text-center space-y-2">
        <p className="text-sm font-bold text-navy-900">
          演習問題データは順次収録予定です
        </p>
      </div>
    );
  }

  // URL直打ち等で現在フィルタに一致しない章が表示された場合の案内
  if (filteredProblems.length === 0) {
    const filterLabel =
      examFilter === 'final' ? '期末問題集のみ' : '中間問題集のみ';
    const chapterScopeLabel =
      chapter.examScope === 'final' ? '期末問題集' : '中間問題集';

    return (
      <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-6 sm:p-8 text-center space-y-4">
        <div className="mx-auto w-11 h-11 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
          <Filter className="w-5 h-5" />
        </div>
        <div className="space-y-1.5 max-w-md mx-auto">
          <p className="text-sm sm:text-base font-bold text-navy-900">
            現在「{filterLabel}」で絞り込み中です
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {chapter.numberLabel}は{chapterScopeLabel}の範囲のため非表示になっています。
          </p>
        </div>
        <button
          type="button"
          onClick={() => setExamFilter('all')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-navy-800 hover:bg-navy-700 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
        >
          すべての問題を表示に戻す
        </button>
      </div>
    );
  }

  const midtermProblems = filteredProblems.filter(
    (p) => getExamTypeFromLabel(p.numberBadge) === 'midterm'
  );
  const finalProblems = filteredProblems.filter(
    (p) => getExamTypeFromLabel(p.numberBadge) === 'final'
  );
  const hasBothInView =
    midtermProblems.length > 0 && finalProblems.length > 0;

  // 通常表示で中間・期末が混在する章（第2章）はセクション見出しを自動挿入
  if (hasBothInView) {
    const midStyle = getExamBadgeStyle('midterm');
    const finStyle = getExamBadgeStyle('final');

    return (
      <div className="space-y-8">
        <div className="space-y-5">
          <div
            className={`flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl border border-l-4 ${midStyle.sectionHeaderClass} ${midStyle.sectionBorderClass}`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold ${midStyle.numberBadgeClass}`}
              >
                {midStyle.shortLabel}
              </span>
              <h3 className="font-extrabold text-sm sm:text-base">
                中間問題集の問題（{midtermProblems.length}問）
              </h3>
            </div>
            <span className="text-xs font-medium opacity-80">
              {midtermProblems[0].numberBadge} 〜{' '}
              {midtermProblems[midtermProblems.length - 1].numberBadge}
            </span>
          </div>
          <div className="space-y-6">
            {midtermProblems.map((problem) => (
              <ProblemCard key={problem.id} problem={problem} />
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div
            className={`flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl border border-l-4 ${finStyle.sectionHeaderClass} ${finStyle.sectionBorderClass}`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold ${finStyle.numberBadgeClass}`}
              >
                {finStyle.shortLabel}
              </span>
              <h3 className="font-extrabold text-sm sm:text-base">
                期末問題集の問題（{finalProblems.length}問）
              </h3>
            </div>
            <span className="text-xs font-medium opacity-80">
              {finalProblems[0].numberBadge} 〜{' '}
              {finalProblems[finalProblems.length - 1].numberBadge}
            </span>
          </div>
          <div className="space-y-6">
            {finalProblems.map((problem) => (
              <ProblemCard key={problem.id} problem={problem} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const activeExamType =
    examFilter !== 'all'
      ? examFilter
      : midtermProblems.length > 0
        ? 'midterm'
        : finalProblems.length > 0
          ? 'final'
          : null;
  const activeStyle = getExamBadgeStyle(activeExamType);

  return (
    <div className="space-y-5">
      {activeExamType && (
        <div
          className={`flex flex-wrap items-center justify-between gap-2 px-4 py-2 rounded-xl border text-xs sm:text-sm ${activeStyle.sectionHeaderClass}`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold ${activeStyle.numberBadgeClass}`}
            >
              {activeStyle.label}
            </span>
            <span className="font-bold">
              {examFilter === 'all'
                ? `${activeStyle.label}を収録（${filteredProblems.length}問）`
                : `${activeStyle.label}の問題を表示中（${filteredProblems.length}問）`}
            </span>
          </div>
          {examFilter !== 'all' && (
            <button
              type="button"
              onClick={() => setExamFilter('all')}
              className="text-xs font-bold underline underline-offset-2 hover:opacity-80 cursor-pointer whitespace-nowrap"
            >
              すべての問題を表示
            </button>
          )}
        </div>
      )}

      <div className="space-y-6">
        {filteredProblems.map((problem) => (
          <ProblemCard key={problem.id} problem={problem} />
        ))}
      </div>
    </div>
  );
};
