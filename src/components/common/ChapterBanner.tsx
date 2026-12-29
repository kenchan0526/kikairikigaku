import React from 'react';
import type { ChapterMeta } from '../../types/content';
import { useExamFilter } from '../../context/ExamFilterContext';
import { countChapterProblemsByFilter } from '../../utils/examFilter';

export interface ChapterBannerProps {
  chapter: ChapterMeta;
}

const SCOPE_BADGE_MAP: Record<
  ChapterMeta['examScope'],
  { label: string; className: string }
> = {
  midterm: {
    label: '中間問題集 収録',
    className: 'bg-sky-400/25 border-sky-200/50 text-sky-50',
  },
  final: {
    label: '期末問題集 収録',
    className: 'bg-rose-400/25 border-rose-200/50 text-rose-50',
  },
  both: {
    label: '中間・期末問題集 収録',
    className: 'bg-violet-400/25 border-violet-200/50 text-violet-50',
  },
};

/**
 * 各章冒頭のイントロバナー（章テーマカラーのグラデーション背景・章バッジ・問題集範囲バッジ・見出し・概要説明）
 */
export const ChapterBanner: React.FC<ChapterBannerProps> = ({ chapter }) => {
  const { examFilter } = useExamFilter();
  const isCh7 = chapter.id === 'ch7';
  const scopeBadge = isCh7
    ? {
        label: '中間・期末 共通',
        className: 'bg-purple-400/25 border-purple-200/50 text-purple-50',
      }
    : SCOPE_BADGE_MAP[chapter.examScope];
  const filteredCount = countChapterProblemsByFilter(chapter, examFilter);

  return (
    <section
      className={`rounded-2xl bg-gradient-to-br ${chapter.bannerGradientClass} text-white p-6 sm:p-8 shadow-md relative overflow-hidden`}
    >
      {/* 背景の控えめな装飾リング */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 w-52 h-52 rounded-full border-[18px] border-white/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-16 -bottom-16 w-40 h-40 rounded-full border-[12px] border-white/5"
        aria-hidden="true"
      />

      <div className="relative z-10 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {chapter.bannerBadge ? (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-sm text-white border border-white/25">
              {chapter.bannerBadge}
            </span>
          ) : (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-sm text-white border border-white/25">
              {chapter.numberLabel}
            </span>
          )}
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${scopeBadge.className}`}
          >
            {scopeBadge.label}
          </span>
          {examFilter !== 'all' && !isCh7 && (
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                examFilter === 'final'
                  ? 'bg-rose-500/80 border-rose-200/70 text-white'
                  : 'bg-sky-500/80 border-sky-200/70 text-white'
              }`}
            >
              {examFilter === 'final' ? '期末問題集のみ絞り込み中' : '中間問題集のみ絞り込み中'}（{filteredCount}問）
            </span>
          )}
          {!chapter.bannerBadge && (
            <span className="text-xs sm:text-sm font-medium text-blue-100">
              {chapter.subtitle}
            </span>
          )}
        </div>

        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-snug">
          {chapter.bannerHeading ?? chapter.title}
        </h2>

        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-4xl">
          {chapter.description}
        </p>
      </div>
    </section>
  );
};
