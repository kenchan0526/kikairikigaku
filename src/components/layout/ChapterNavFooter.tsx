import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ChapterId } from '../../types/content';
import { CHAPTERS_META } from '../../data/chaptersMeta';
import { useExamFilter } from '../../context/ExamFilterContext';
import { chapterMatchesExamFilter } from '../../utils/examFilter';

export interface ChapterNavFooterProps {
  activeChapterId: ChapterId;
  onSelectChapter: (id: ChapterId) => void;
  onPrefetchChapter?: (id: ChapterId) => void;
}

/**
 * ページ最下部の章移動ナビゲーションボタン（「前の章へ戻る」「次の章へ進む」）
 */
export const ChapterNavFooter: React.FC<ChapterNavFooterProps> = ({
  activeChapterId,
  onSelectChapter,
  onPrefetchChapter,
}) => {
  const { examFilter } = useExamFilter();
  const visibleChapters = CHAPTERS_META.filter((c) =>
    chapterMatchesExamFilter(c, examFilter)
  );
  const currentIndex = visibleChapters.findIndex(
    (c) => c.id === activeChapterId
  );
  const prevChapter =
    currentIndex > 0 ? visibleChapters[currentIndex - 1] : null;
  const nextChapter =
    currentIndex >= 0 && currentIndex < visibleChapters.length - 1
      ? visibleChapters[currentIndex + 1]
      : null;

  const handleNavigate = (targetId: ChapterId) => {
    onSelectChapter(targetId);
  };

  return (
    <nav
      aria-label="前後の章への移動"
      className="pt-6 mt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      {prevChapter ? (
        <button
          type="button"
          onClick={() => handleNavigate(prevChapter.id)}
          onMouseEnter={() => onPrefetchChapter?.(prevChapter.id)}
          onFocus={() => onPrefetchChapter?.(prevChapter.id)}
          onTouchStart={() => onPrefetchChapter?.(prevChapter.id)}
          className="group flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-blue-300 hover:bg-blue-50/30 transition-all text-left cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-slate-100 group-hover:bg-blue-100 text-slate-600 group-hover:text-blue-700 flex items-center justify-center shrink-0 transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-500">
              前の章へ戻る
            </div>
            <div className="font-bold text-navy-900 text-sm truncate mt-0.5">
              {prevChapter.numberLabel}：{prevChapter.title}
            </div>
          </div>
        </button>
      ) : (
        <div className="hidden sm:block" />
      )}

      {nextChapter ? (
        <button
          type="button"
          onClick={() => handleNavigate(nextChapter.id)}
          onMouseEnter={() => onPrefetchChapter?.(nextChapter.id)}
          onFocus={() => onPrefetchChapter?.(nextChapter.id)}
          onTouchStart={() => onPrefetchChapter?.(nextChapter.id)}
          className="group flex items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-blue-300 hover:bg-blue-50/30 transition-all text-right cursor-pointer"
        >
          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold text-slate-500">
              次の章へ進む
            </div>
            <div className="font-bold text-navy-900 text-sm truncate mt-0.5">
              {nextChapter.numberLabel}：{nextChapter.title}
            </div>
          </div>
          <div className="w-9 h-9 rounded-xl bg-slate-100 group-hover:bg-blue-100 text-slate-600 group-hover:text-blue-700 flex items-center justify-center shrink-0 transition-colors">
            <ArrowRight className="w-4 h-4" />
          </div>
        </button>
      ) : (
        <div className="hidden sm:block" />
      )}
    </nav>
  );
};
