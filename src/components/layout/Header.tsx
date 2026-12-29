import React, { useState, useEffect, useRef } from 'react';
import {
  Bookmark,
  History,
  ListChecks,
  Menu,
  Sigma,
  Table2,
  X,
} from 'lucide-react';
import type {
  ActiveView,
  ChapterId,
  ChapterMeta,
  ExamFilterMode,
  SearchCatalogEntry,
} from '../../types/content';
import { SITE_CONFIG } from '../../config/siteConfig';
import { CHAPTERS_META } from '../../data/chaptersMeta';
import { usePracticeMode } from '../../context/PracticeModeContext';
import { useReviewMark } from '../../context/ReviewMarkContext';
import { useExamFilter } from '../../context/ExamFilterContext';
import {
  chapterMatchesExamFilter,
  countChapterProblemsByFilter,
  getExamBadgeStyle,
  getExamProblemTotals,
  getExamTypeFromLabel,
  matchesExamFilter,
} from '../../utils/examFilter';
import { SearchBox } from './SearchBox';

export interface HeaderProps {
  activeView: ActiveView;
  onSelectChapter: (id: ChapterId) => void;
  onSelectView: (view: ActiveView) => void;
  activeAnchorId: string;
  onJumpToAnchor: (anchorId: string) => void;
  onSelectSearchResult: (entry: SearchCatalogEntry) => void;
  onOpenChangelog: () => void;
  onChangeExamFilter: (mode: ExamFilterMode) => void;
  onPrefetchView?: (view: ActiveView) => void;
  isTransitionPending?: boolean;
}

const EXAM_TOTALS = getExamProblemTotals();

function getChapterTabPill(
  ch: ChapterMeta,
  examFilter: ExamFilterMode
): { label: string; className: string } {
  if (ch.id === 'ch7') {
    return {
      label: '共通',
      className: 'bg-purple-100 text-purple-800 border-purple-200',
    };
  }
  if (examFilter !== 'all') {
    const count = countChapterProblemsByFilter(ch, examFilter);
    return {
      label: `${count}問`,
      className:
        examFilter === 'final'
          ? 'bg-rose-100 text-rose-800 border-rose-200'
          : 'bg-sky-100 text-sky-800 border-sky-200',
    };
  }
  if (ch.examScope === 'midterm') {
    return {
      label: '中間',
      className: 'bg-sky-100 text-sky-800 border-sky-200',
    };
  }
  if (ch.examScope === 'final') {
    return {
      label: '期末',
      className: 'bg-rose-100 text-rose-800 border-rose-200',
    };
  }
  return {
    label: '中・期',
    className: 'bg-violet-100 text-violet-800 border-violet-200',
  };
}

/**
 * 固定トップヘッダー（上段バー＋モバイル検索/復習バー＋問題集フィルタバー＋横スクロール章タブバー＋全端末メニュー／目次ドロワー）
 */
export const Header: React.FC<HeaderProps> = ({
  activeView,
  onSelectChapter,
  onSelectView,
  activeAnchorId,
  onJumpToAnchor,
  onSelectSearchResult,
  onOpenChangelog,
  onChangeExamFilter,
  onPrefetchView,
  isTransitionPending = false,
}) => {
  const { isPracticeMode, togglePracticeMode } = usePracticeMode();
  const { markedCount, isMarked } = useReviewMark();
  const { examFilter } = useExamFilter();
  const visibleChapters = CHAPTERS_META.filter((ch) =>
    chapterMatchesExamFilter(ch, examFilter)
  );
  const [drawerState, setDrawerState] = useState<{
    open: boolean;
    view: ActiveView;
  }>({ open: false, view: activeView });
  const activeTabRef = useRef<HTMLButtonElement | null>(null);

  const isMobileDrawerOpen =
    drawerState.open && drawerState.view === activeView;

  const setMobileDrawerOpen = (open: boolean) => {
    setDrawerState({ open, view: activeView });
  };

  const isChapterView =
    activeView !== 'review' &&
    activeView !== 'formulas' &&
    activeView !== 'step-guide' &&
    activeView !== 'tables';
  const currentChapter: ChapterMeta | null = isChapterView
    ? (CHAPTERS_META.find((c) => c.id === activeView) ?? CHAPTERS_META[0])
    : null;

  useEffect(() => {
    if (!isMobileDrawerOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerState((prev) => ({ ...prev, open: false }));
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileDrawerOpen]);

  useEffect(() => {
    if (!isChapterView) return;
    activeTabRef.current?.scrollIntoView({
      inline: 'nearest',
      block: 'nearest',
      behavior: 'smooth',
    });
  }, [activeView, isChapterView]);

  const handleMobileItemClick = (anchorId: string) => {
    setMobileDrawerOpen(false);
    onJumpToAnchor(anchorId);
  };

  const handleMobileViewClick = (view: ActiveView) => {
    setMobileDrawerOpen(false);
    onSelectView(view);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm pt-[env(safe-area-inset-top)] print:hidden">
      {/* 上段バー */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
        {/* 左側：ハンバーガーボタン（全端末表示）＋略称バッジ＋タイトル */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(!isMobileDrawerOpen)}
            aria-expanded={isMobileDrawerOpen}
            aria-label="メニューを開閉"
            title="メニュー・目次・更新履歴"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
          >
            {isMobileDrawerOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>

          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-navy-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center shrink-0 shadow-sm select-none">
            {SITE_CONFIG.badgeCode}
          </div>

          <div className="min-w-0">
            <h1 className="font-bold text-navy-900 text-[13px] sm:text-base lg:text-[17px] truncate leading-tight">
              {SITE_CONFIG.appName}
            </h1>
            <p className="hidden sm:block text-[11px] text-slate-500 truncate mt-0.5">
              {SITE_CONFIG.headerSubtitle}
            </p>
          </div>
        </div>

        {/* 中央：PC専用インクリメンタル検索ボックス */}
        <div className="hidden lg:flex flex-1 max-w-sm xl:max-w-md mx-2">
          <SearchBox
            onSelectResult={onSelectSearchResult}
            className="w-full"
          />
        </div>

        {/* 右側：PCナビボタン（復習・公式・解法・頻出表）＋演習モードトグル */}
        <div className="shrink-0 flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => onSelectView('review')}
            onMouseEnter={() => onPrefetchView?.('review')}
            onFocus={() => onPrefetchView?.('review')}
            aria-current={activeView === 'review' ? 'page' : undefined}
            className={`hidden lg:inline-flex items-center gap-1.5 leading-none px-2.5 xl:px-3 py-1.5 rounded-full border text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeView === 'review'
                ? 'bg-amber-100 border-amber-400 text-amber-950 shadow-sm'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-amber-50 hover:border-amber-300'
            }`}
          >
            <Bookmark
              className={`w-3.5 h-3.5 shrink-0 ${
                activeView === 'review' ? 'text-amber-700' : 'text-amber-600'
              }`}
            />
            <span className="shrink-0">復習リスト</span>
            {markedCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-amber-600 text-white text-[10px] font-bold shrink-0">
                {markedCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onSelectView('formulas')}
            onMouseEnter={() => onPrefetchView?.('formulas')}
            onFocus={() => onPrefetchView?.('formulas')}
            aria-current={activeView === 'formulas' ? 'page' : undefined}
            className={`hidden lg:inline-flex items-center gap-1.5 leading-none px-2.5 xl:px-3 py-1.5 rounded-full border text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeView === 'formulas'
                ? 'bg-teal-100 border-teal-400 text-teal-950 shadow-sm'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-teal-50 hover:border-teal-300'
            }`}
          >
            <Sigma
              className={`w-3.5 h-3.5 shrink-0 ${
                activeView === 'formulas' ? 'text-teal-800' : 'text-teal-700'
              }`}
            />
            <span className="shrink-0">公式シート</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectView('step-guide')}
            onMouseEnter={() => onPrefetchView?.('step-guide')}
            onFocus={() => onPrefetchView?.('step-guide')}
            aria-current={activeView === 'step-guide' ? 'page' : undefined}
            className={`hidden lg:inline-flex items-center gap-1.5 leading-none px-2.5 xl:px-3 py-1.5 rounded-full border text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeView === 'step-guide'
                ? 'bg-indigo-100 border-indigo-400 text-indigo-950 shadow-sm'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-indigo-50 hover:border-indigo-300'
            }`}
          >
            <ListChecks
              className={`w-3.5 h-3.5 shrink-0 ${
                activeView === 'step-guide'
                  ? 'text-indigo-800'
                  : 'text-indigo-700'
              }`}
            />
            <span className="shrink-0">解法</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectView('tables')}
            onMouseEnter={() => onPrefetchView?.('tables')}
            onFocus={() => onPrefetchView?.('tables')}
            aria-current={activeView === 'tables' ? 'page' : undefined}
            className={`hidden lg:inline-flex items-center gap-1.5 leading-none px-2.5 xl:px-3 py-1.5 rounded-full border text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeView === 'tables'
                ? 'bg-sky-100 border-sky-400 text-sky-950 shadow-sm'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-sky-50 hover:border-sky-300'
            }`}
          >
            <Table2
              className={`w-3.5 h-3.5 shrink-0 ${
                activeView === 'tables' ? 'text-sky-800' : 'text-sky-700'
              }`}
            />
            <span className="shrink-0">頻出表</span>
          </button>

          {/* 演習モードトグル */}
          <button
            type="button"
            role="switch"
            aria-checked={isPracticeMode}
            onClick={togglePracticeMode}
            className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-full border transition-all cursor-pointer select-none ${
              isPracticeMode
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900 shadow-sm'
                : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200/70'
            }`}
          >
            <span className="text-[11px] sm:text-xs font-bold whitespace-nowrap">
              演習モード
            </span>
            <span
              className={`relative inline-flex h-[18px] w-8 sm:h-5 sm:w-9 items-center rounded-full transition-colors ${
                isPracticeMode ? 'bg-emerald-600' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${
                  isPracticeMode
                    ? 'translate-x-4 sm:translate-x-[18px]'
                    : 'translate-x-0.5'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* モバイル／タブレット専用：検索ボックス＋復習ボタンのみ（公式・解法・頻出表はドロワーへ集約） */}
      <div className="lg:hidden border-t border-slate-100 bg-slate-50/80 px-3 py-1.5 flex items-center gap-2">
        <SearchBox
          onSelectResult={onSelectSearchResult}
          className="flex-1 min-w-0"
          compact
          mobileFullWidthDropdown
        />

        <button
          type="button"
          onClick={() => onSelectView('review')}
          onMouseEnter={() => onPrefetchView?.('review')}
          onTouchStart={() => onPrefetchView?.('review')}
          aria-current={activeView === 'review' ? 'page' : undefined}
          className={`inline-flex items-center justify-center gap-1.5 leading-none px-3 py-1.5 rounded-full border text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeView === 'review'
              ? 'bg-amber-100 border-amber-400 text-amber-950'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-amber-50'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span className="shrink-0">復習</span>
          {markedCount > 0 && (
            <span className="inline-flex items-center justify-center min-w-[16px] h-[16px] px-1 rounded-full bg-amber-600 text-white text-[10px] font-bold shrink-0">
              {markedCount}
            </span>
          )}
        </button>
      </div>

      {/* 問題集絞り込みバー（全端末表示・1行コンパクト設計） */}
      <div className="border-t border-slate-100 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="text-[11px] font-bold text-slate-500 shrink-0 whitespace-nowrap">
              問題集：
            </span>
            <div
              role="group"
              aria-label="問題集の絞り込み"
              className="flex items-center gap-1 shrink-0"
            >
              <button
                type="button"
                onClick={() => onChangeExamFilter('all')}
                aria-pressed={examFilter === 'all'}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 leading-none ${
                  examFilter === 'all'
                    ? 'bg-navy-800 text-white border-navy-800 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                すべて
              </button>
              <button
                type="button"
                onClick={() => onChangeExamFilter('midterm')}
                aria-pressed={examFilter === 'midterm'}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 leading-none ${
                  examFilter === 'midterm'
                    ? 'bg-sky-700 text-white border-sky-700 shadow-sm'
                    : 'bg-sky-50 text-sky-900 border-sky-200 hover:bg-sky-100'
                }`}
              >
                中間 {EXAM_TOTALS.midterm}
              </button>
              <button
                type="button"
                onClick={() => onChangeExamFilter('final')}
                aria-pressed={examFilter === 'final'}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 leading-none ${
                  examFilter === 'final'
                    ? 'bg-rose-700 text-white border-rose-700 shadow-sm'
                    : 'bg-rose-50 text-rose-900 border-rose-200 hover:bg-rose-100'
                }`}
              >
                期末 {EXAM_TOTALS.final}
              </button>
            </div>
          </div>

          <p className="hidden md:block text-[11px] font-medium text-slate-600 truncate">
            {examFilter === 'final'
              ? `期末問題集 ${EXAM_TOTALS.final}問を表示中（第2章 2問・第4章 10問・第5章 17問・第6章 11問）`
              : examFilter === 'midterm'
                ? `中間問題集 ${EXAM_TOTALS.midterm}問を表示中（第1章 8問・第2章 16問・第3章 18問）`
                : `中間 ${EXAM_TOTALS.midterm}問＋期末 ${EXAM_TOTALS.final}問（計 ${EXAM_TOTALS.all}問）を表示中`}
          </p>
        </div>
      </div>

      {/* 下段バー：章切り替えタブバー（横スクロールで全文表示） */}
      <div className="relative border-t border-slate-100 bg-white">
        <nav
          aria-label="章切り替えナビゲーション"
          className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 flex flex-nowrap overflow-x-auto thin-scrollbar scroll-smooth"
        >
          {visibleChapters.map((ch) => {
            const isActive = activeView === ch.id;
            const pill = getChapterTabPill(ch, examFilter);
            return (
              <button
                key={ch.id}
                ref={isActive ? activeTabRef : undefined}
                type="button"
                onClick={() => onSelectChapter(ch.id)}
                onMouseEnter={() => onPrefetchView?.(ch.id)}
                onFocus={() => onPrefetchView?.(ch.id)}
                onTouchStart={() => onPrefetchView?.(ch.id)}
                aria-current={isActive ? 'page' : undefined}
                title={`${ch.numberLabel}：${ch.title}`}
                className={`group shrink-0 whitespace-nowrap flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 text-[11px] sm:text-xs leading-none transition-colors border-b-[2.5px] cursor-pointer ${
                  isActive
                    ? 'border-[#2563eb] bg-[#eff6ff] text-[#1d4ed8] font-bold'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium'
                }`}
              >
                <span
                  className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold text-white shrink-0 ${ch.badgeBgClass}`}
                >
                  {ch.numberLabel}
                </span>
                <span className="shrink-0">{ch.shortTitle ?? ch.title}</span>
                <span
                  className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-bold border shrink-0 leading-none ${pill.className}`}
                >
                  {pill.label}
                </span>
              </button>
            );
          })}
        </nav>
        {/* 横スクロールを示唆する右端フェード */}
        <div
          aria-hidden="true"
          className="lg:hidden pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-white via-white/80 to-transparent"
        />
        {isTransitionPending && (
          <div
            aria-hidden="true"
            className="h-[2px] w-full bg-blue-100 overflow-hidden"
          >
            <div className="h-full w-1/3 bg-blue-600 animate-pulse rounded-full" />
          </div>
        )}
      </div>

      {/* 全端末共通メニュー／目次ドロワー */}
      {isMobileDrawerOpen && (
        <>
          <div
            className="fixed inset-x-0 top-full h-screen bg-slate-900/30 z-30"
            onClick={() => setMobileDrawerOpen(false)}
            aria-hidden="true"
          />

          <div className="relative z-40 bg-white border-t border-slate-200 max-h-[75vh] overflow-y-auto shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="max-w-2xl space-y-4">
                {/* 横断メニュー：狭幅のみ表示（PCでは上部ヘッダー常設のため重複させない） */}
                <div className="lg:hidden grid grid-cols-2 sm:grid-cols-3 gap-2 pb-3 border-b border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleMobileViewClick('formulas')}
                    onTouchStart={() => onPrefetchView?.('formulas')}
                    className={`flex items-center justify-center gap-1.5 leading-none px-2.5 py-2.5 rounded-xl border text-xs font-bold whitespace-nowrap cursor-pointer ${
                      activeView === 'formulas'
                        ? 'bg-teal-100 border-teal-400 text-teal-950'
                        : 'bg-teal-50/70 border-teal-200 text-teal-900'
                    }`}
                  >
                    <Sigma className="w-3.5 h-3.5 shrink-0" />
                    <span className="shrink-0">公式シート</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMobileViewClick('step-guide')}
                    onTouchStart={() => onPrefetchView?.('step-guide')}
                    className={`flex items-center justify-center gap-1.5 leading-none px-2.5 py-2.5 rounded-xl border text-xs font-bold whitespace-nowrap cursor-pointer ${
                      activeView === 'step-guide'
                        ? 'bg-indigo-100 border-indigo-400 text-indigo-950'
                        : 'bg-indigo-50/70 border-indigo-200 text-indigo-900'
                    }`}
                  >
                    <ListChecks className="w-3.5 h-3.5 shrink-0" />
                    <span className="shrink-0">ステップ解法</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMobileViewClick('tables')}
                    onTouchStart={() => onPrefetchView?.('tables')}
                    className={`col-span-2 sm:col-span-1 flex items-center justify-center gap-1.5 leading-none px-2.5 py-2.5 rounded-xl border text-xs font-bold whitespace-nowrap cursor-pointer ${
                      activeView === 'tables'
                        ? 'bg-sky-100 border-sky-400 text-sky-950'
                        : 'bg-sky-50/70 border-sky-200 text-sky-900'
                    }`}
                  >
                    <Table2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="shrink-0">頻出表</span>
                  </button>
                </div>

                {currentChapter ? (
                  <>
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold text-white shrink-0 ${currentChapter.badgeBgClass}`}
                        >
                          {currentChapter.numberLabel}
                        </span>
                        <span className="font-bold text-sm text-navy-900 truncate">
                          {currentChapter.title}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMobileDrawerOpen(false)}
                        className="text-xs font-semibold text-slate-500 hover:text-slate-800 px-2 py-1 shrink-0 cursor-pointer"
                      >
                        閉じる
                      </button>
                    </div>

                    <div>
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        {currentChapter.toc.manualSectionTitle ??
                          'Section 1：解法マニュアル'}
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {currentChapter.toc.manualItems.map((item) => {
                          const isCurrent = activeAnchorId === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleMobileItemClick(item.id)}
                              className={`px-3 py-2 rounded-lg text-xs font-semibold text-left border transition-colors truncate cursor-pointer ${
                                isCurrent
                                  ? 'bg-blue-50 text-blue-700 border-blue-300'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              {item.shortLabel}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {currentChapter.toc.problemItems.length > 0 && (
                      <div>
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                          {currentChapter.toc.problemSectionTitle ??
                            'Section 2：問題一覧'}
                        </div>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                          {currentChapter.toc.problemItems
                            .filter((prob) =>
                              matchesExamFilter(prob.numberLabel, examFilter)
                            )
                            .map((prob) => {
                              const isCurrent = activeAnchorId === prob.id;
                              const marked = isMarked(prob.id);
                              const style = getExamBadgeStyle(
                                getExamTypeFromLabel(prob.numberLabel)
                              );
                              return (
                                <button
                                  key={prob.id}
                                  type="button"
                                  onClick={() => handleMobileItemClick(prob.id)}
                                  className={`relative px-1.5 py-2 rounded-lg text-[11px] sm:text-xs font-bold text-center border transition-colors whitespace-nowrap cursor-pointer ${
                                    isCurrent
                                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                                      : marked
                                        ? 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100'
                                        : style.drawerDefaultClass
                                  }`}
                                >
                                  {prob.numberLabel}
                                  {marked && !isCurrent && (
                                    <span
                                      aria-hidden="true"
                                      className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-amber-500"
                                    />
                                  )}
                                </button>
                              );
                            })}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold text-slate-500">
                      各章へ移動
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {visibleChapters.map((ch) => {
                        const pill = getChapterTabPill(ch, examFilter);
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => {
                              setMobileDrawerOpen(false);
                              onSelectChapter(ch.id);
                            }}
                            className="flex items-center justify-between gap-1.5 px-2.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-left cursor-pointer min-w-0"
                          >
                            <span className="flex items-center gap-1.5 min-w-0">
                              <span
                                className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold text-white shrink-0 ${ch.badgeBgClass}`}
                              >
                                {ch.numberLabel}
                              </span>
                              <span className="text-xs font-semibold text-navy-900 truncate">
                                {ch.shortTitle ?? ch.title}
                              </span>
                            </span>
                            <span
                              className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-bold border shrink-0 leading-none ${pill.className}`}
                            >
                              {pill.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileDrawerOpen(false);
                      onOpenChangelog();
                    }}
                    className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-xs font-semibold text-slate-700 hover:text-teal-900 transition-colors cursor-pointer"
                  >
                    <History className="w-3.5 h-3.5" />
                    <span>バージョン変更履歴（v{__APP_VERSION__}）</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
