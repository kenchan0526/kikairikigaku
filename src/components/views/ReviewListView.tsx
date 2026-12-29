import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookmarkX,
  CheckCircle2,
  EyeOff,
  Play,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import type {
  ChapterId,
  ExamFilterMode,
  SearchCatalogEntry,
} from '../../types/content';
import { CHAPTERS_META } from '../../data/chaptersMeta';
import { getReviewableEntriesByIds } from '../../data/searchIndex';
import { useReviewMark } from '../../context/ReviewMarkContext';
import { usePracticeMode } from '../../context/PracticeModeContext';
import {
  getExamBadgeStyle,
  getExamTypeFromLabel,
  matchesExamFilter,
} from '../../utils/examFilter';
import {
  loadReviewItems,
  type ReviewResolvedItem,
} from '../../utils/reviewItemLoader';
import { ProblemCard } from '../common/ProblemCard';
import { GlossaryCard } from '../common/GlossaryCard';

export interface ReviewListViewProps {
  onJumpToItem: (chapterId: ChapterId, itemId: string) => void;
  onSelectChapter: (chapterId: ChapterId) => void;
}

interface ReviewPracticeSession {
  id: number;
  label: string;
  entries: SearchCatalogEntry[];
  items: ReviewResolvedItem[];
  currentIndex: number;
  isLoading: boolean;
  isComplete: boolean;
}

/**
 * 復習リストビュー（章横断で「あとで復習」にマークされた問題・語句を章別にグループ表示＆演習モードで連続復習）
 */
const ReviewListViewInner: React.FC<ReviewListViewProps> = ({
  onJumpToItem,
  onSelectChapter,
}) => {
  const { markedIds, isMarked, removeMark, clearAllMarks } = useReviewMark();
  const { isPracticeMode, startPracticeSession } = usePracticeMode();
  const [selectedChapter, setSelectedChapter] = useState<'all' | ChapterId>(
    'all'
  );
  const [selectedExam, setSelectedExam] = useState<ExamFilterMode>('all');
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [session, setSession] = useState<ReviewPracticeSession | null>(null);

  const markedEntries = useMemo(
    () => getReviewableEntriesByIds(markedIds),
    [markedIds]
  );

  // CHAPTERS_META 順 → カタログ順に整列した全登録リスト
  const sortedMarkedEntries = useMemo(() => {
    const chapterOrder = new Map<ChapterId, number>(
      CHAPTERS_META.map((ch, idx) => [ch.id, idx])
    );
    return markedEntries.slice().sort((a, b) => {
      const ca = chapterOrder.get(a.chapterId) ?? 99;
      const cb = chapterOrder.get(b.chapterId) ?? 99;
      if (ca !== cb) return ca - cb;
      return a.id.localeCompare(b.id, undefined, { numeric: true });
    });
  }, [markedEntries]);

  const examFilteredEntries = useMemo(
    () =>
      selectedExam === 'all'
        ? sortedMarkedEntries
        : sortedMarkedEntries.filter((e) =>
            matchesExamFilter(e.numberLabel, selectedExam)
          ),
    [sortedMarkedEntries, selectedExam]
  );

  const examCounts = useMemo(() => {
    let midterm = 0;
    let final = 0;
    for (const entry of sortedMarkedEntries) {
      const t = getExamTypeFromLabel(entry.numberLabel);
      if (t === 'midterm') midterm += 1;
      else if (t === 'final') final += 1;
    }
    return { midterm, final };
  }, [sortedMarkedEntries]);

  // マークが1件以上存在する章ごとの件数
  const chapterCounts = useMemo(() => {
    const map = new Map<ChapterId, number>();
    for (const entry of examFilteredEntries) {
      map.set(entry.chapterId, (map.get(entry.chapterId) ?? 0) + 1);
    }
    return map;
  }, [examFilteredEntries]);

  // フィルタ中だった章が0件になったら 'all' として扱う（派生値）
  const activeFilter: 'all' | ChapterId =
    selectedChapter !== 'all' && (chapterCounts.get(selectedChapter) ?? 0) === 0
      ? 'all'
      : selectedChapter;

  const filteredEntries = useMemo(
    () =>
      activeFilter === 'all'
        ? examFilteredEntries
        : examFilteredEntries.filter((e) => e.chapterId === activeFilter),
    [examFilteredEntries, activeFilter]
  );

  // 章ごとのグルーピング（CHAPTERS_META 順）
  const groupedSections = useMemo(() => {
    const groups: {
      chapter: (typeof CHAPTERS_META)[number];
      items: SearchCatalogEntry[];
    }[] = [];

    for (const ch of CHAPTERS_META) {
      const items = filteredEntries.filter((e) => e.chapterId === ch.id);
      if (items.length > 0) {
        groups.push({ chapter: ch, items });
      }
    }
    return groups;
  }, [filteredEntries]);

  const handleConfirmClear = () => {
    clearAllMarks();
    setConfirmClearAll(false);
    setSelectedChapter('all');
  };

  const launchSession = (targetEntries: SearchCatalogEntry[], label: string) => {
    if (targetEntries.length === 0) return;
    const sessionId = Date.now();
    // すでに演習モードがONでも確実に全ステップ・解答を隠した状態へリセット
    startPracticeSession();
    setSession({
      id: sessionId,
      label,
      entries: targetEntries,
      items: [],
      currentIndex: 0,
      isLoading: true,
      isComplete: false,
    });
    window.scrollTo({ top: 0, behavior: 'auto' });

    void loadReviewItems(targetEntries)
      .then((items) => {
        setSession((prev) =>
          prev && prev.id === sessionId
            ? {
                ...prev,
                items,
                isLoading: false,
              }
            : prev
        );
      })
      .catch(() => {
        setSession((prev) =>
          prev && prev.id === sessionId ? { ...prev, isLoading: false } : prev
        );
      });
  };

  const handleExitSession = () => {
    setSession(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const moveSessionIndex = (nextIndex: number) => {
    setSession((prev) => {
      if (!prev) return prev;
      if (nextIndex < 0) return prev;
      if (nextIndex >= prev.items.length) {
        return { ...prev, isComplete: true };
      }
      return { ...prev, currentIndex: nextIndex, isComplete: false };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ========== 演習モードで復習セッション中 ==========
  if (session) {
    const total = session.items.length;
    const currentItem = session.items[session.currentIndex];
    const progressPct =
      total > 0
        ? session.isComplete
          ? 100
          : Math.round(((session.currentIndex + 1) / total) * 100)
        : 0;
    const remainingMarkedEntries = session.entries.filter((e) =>
      isMarked(e.id)
    );

    return (
      <div className="space-y-5">
        {/* セッション上部コントロールバー */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={handleExitSession}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-bold text-slate-800 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span>復習リストに戻る</span>
            </button>

            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 text-[11px] font-bold whitespace-nowrap shrink-0">
                <EyeOff className="w-3 h-3 shrink-0" />
                <span>演習モード復習</span>
              </span>
              <span className="text-xs font-bold text-navy-900 truncate">
                {session.label}
              </span>
              {!session.isLoading && total > 0 && !session.isComplete && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-navy-800 text-white text-xs font-bold whitespace-nowrap shrink-0">
                  {session.currentIndex + 1} / {total} 問
                </span>
              )}
            </div>
          </div>

          {!session.isLoading && total > 0 && (
            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all duration-300 rounded-full"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          )}

          {!isPracticeMode && !session.isComplete && (
            <div className="rounded-xl bg-amber-50 border border-amber-300 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950">
              <span>
                現在「演習モード」がOFFになっているため、解説・解答が表示されています。
              </span>
              <button
                type="button"
                onClick={startPracticeSession}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                ONに戻して隠す
              </button>
            </div>
          )}
        </section>

        {/* 読み込み中スケルトン */}
        {session.isLoading ? (
          <div
            aria-hidden="true"
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 animate-pulse"
          >
            <div className="h-7 w-1/3 bg-slate-200 rounded-lg" />
            <div className="h-24 w-full bg-slate-100 rounded-xl" />
            <div className="h-32 w-full bg-slate-100 rounded-xl" />
          </div>
        ) : total === 0 ? (
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center space-y-4">
            <p className="text-sm font-bold text-slate-700">
              対象の復習問題を読み込めませんでした。
            </p>
            <button
              type="button"
              onClick={handleExitSession}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-navy-800 text-white text-xs font-bold hover:bg-navy-700 cursor-pointer"
            >
              復習リストに戻る
            </button>
          </section>
        ) : session.isComplete ? (
          /* 完了画面 */
          <section className="bg-white rounded-2xl border border-emerald-200 shadow-sm p-6 sm:p-10 text-center space-y-5">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-2 max-w-lg mx-auto">
              <h3 className="text-lg sm:text-xl font-extrabold text-navy-900">
                復習演習（全{total}問）を完了しました！
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                このセットのうち、現在も復習マークが残っているのは{' '}
                <strong className="text-amber-800">
                  {remainingMarkedEntries.length}問
                </strong>{' '}
                です。苦手な問題だけもう一度解き直すか、復習リストへ戻って整理できます。
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              {remainingMarkedEntries.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    launchSession(
                      remainingMarkedEntries,
                      `${session.label}（残り）`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
                >
                  <Play className="w-4 h-4 shrink-0" />
                  <span>
                    残りの問題でもう一度演習（{remainingMarkedEntries.length}問）
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={() => launchSession(session.entries, session.label)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-navy-900 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>同じセットをもう一度演習</span>
              </button>
              <button
                type="button"
                onClick={handleExitSession}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-navy-800 hover:bg-navy-700 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <span>復習リストに戻る</span>
              </button>
            </div>
          </section>
        ) : (
          /* 問題表示＋前後ナビ */
          <>
            {currentItem && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 px-1">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold text-white shrink-0 ${currentItem.entry.badgeBgClass}`}
                  >
                    {currentItem.entry.chapterLabel}
                  </span>
                  <span className="text-xs font-semibold text-slate-600">
                    {currentItem.entry.chapterShortTitle}
                  </span>
                </div>

                {currentItem.kind === 'problem' ? (
                  <ProblemCard
                    key={`${session.id}-${currentItem.entry.id}`}
                    problem={currentItem.problem}
                  />
                ) : (
                  <GlossaryCard
                    key={`${session.id}-${currentItem.entry.id}`}
                    item={currentItem.glossary}
                  />
                )}
              </div>
            )}

            <nav
              aria-label="復習演習 問題移動"
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-3.5 sm:p-4 flex items-center justify-between gap-2"
            >
              <button
                type="button"
                onClick={() => moveSessionIndex(session.currentIndex - 1)}
                disabled={session.currentIndex === 0}
                className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs sm:text-sm font-bold text-slate-800 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0 whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span>前の問題</span>
              </button>

              <span className="text-xs font-bold text-slate-600 truncate text-center px-1">
                {currentItem?.entry.numberLabel}
              </span>

              <button
                type="button"
                onClick={() => moveSessionIndex(session.currentIndex + 1)}
                className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              >
                <span>
                  {session.currentIndex + 1 === total
                    ? '復習を完了する'
                    : '次の問題'}
                </span>
                {session.currentIndex + 1 === total ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <ArrowRight className="w-4 h-4 shrink-0" />
                )}
              </button>
            </nav>
          </>
        )}
      </div>
    );
  }

  // ========== 通常一覧モード（章別グループ表示） ==========
  const activeFilterLabel =
    activeFilter === 'all'
      ? '全登録問題'
      : (CHAPTERS_META.find((c) => c.id === activeFilter)?.numberLabel ?? '');

  return (
    <div className="space-y-6">
      {/* バナー */}
      <section className="rounded-2xl bg-gradient-to-br from-navy-900 via-navy-800 to-amber-900 text-white p-5 sm:p-8 shadow-md relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-10 -top-10 w-48 h-48 rounded-full border-[16px] border-white/10"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-400/25 border border-amber-200/40 text-amber-100">
                <BookmarkCheck className="w-3.5 h-3.5 shrink-0" />
                REVIEW LIST ／ 全章横断
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/15 text-white">
                {sortedMarkedEntries.length}件 登録中
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-snug">
              復習リスト（あとで復習）
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-3xl">
              各問題・語句カードで「あとで復習」をONにした項目だけを章別にまとめています。状態はこのブラウザの
              localStorage に自動保存され、リロード後も保持されます。
            </p>
          </div>

          {filteredEntries.length > 0 && (
            <button
              type="button"
              onClick={() => launchSession(filteredEntries, activeFilterLabel)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs sm:text-sm shadow-md transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Play className="w-4 h-4 shrink-0" />
              <span>演習モードで復習（{filteredEntries.length}問）</span>
            </button>
          )}
        </div>
      </section>

      {/* 空状態 */}
      {sortedMarkedEntries.length === 0 ? (
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 text-center space-y-5">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
            <Bookmark className="w-7 h-7" />
          </div>
          <div className="space-y-2 max-w-lg mx-auto">
            <h3 className="text-base sm:text-lg font-extrabold text-navy-900">
              あとで復習にマークされた問題はまだありません
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              各問題の右上にある「あとで復習」ボタンをクリックすると、苦手な問題や直前に確認したい語句だけを章別に一覧表示し、演習モードで順に解き直すことができます。
            </p>
          </div>

          <div className="pt-2 space-y-2.5">
            <div className="text-xs font-bold text-slate-500">
              章を開いて問題をマークする
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-w-2xl mx-auto">
              {CHAPTERS_META.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelectChapter(ch.id)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition-colors text-left cursor-pointer min-w-0"
                >
                  <span
                    className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold text-white shrink-0 ${ch.badgeBgClass}`}
                  >
                    {ch.numberLabel}
                  </span>
                  <span className="text-xs font-semibold text-navy-900 truncate">
                    {ch.shortTitle ?? ch.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <div className="space-y-6">
          {/* フィルタ・演習開始・一括解除バー */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
            {/* 試験区分フィルタ */}
            <div className="flex flex-wrap items-center gap-1.5 pb-2.5 border-b border-slate-100">
              <span className="text-[11px] font-bold text-slate-500 mr-1 shrink-0">
                問題集：
              </span>
              <button
                type="button"
                onClick={() => setSelectedExam('all')}
                aria-pressed={selectedExam === 'all'}
                className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                  selectedExam === 'all'
                    ? 'bg-navy-800 text-white border-navy-800'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                すべて ({sortedMarkedEntries.length})
              </button>
              <button
                type="button"
                onClick={() => setSelectedExam('midterm')}
                aria-pressed={selectedExam === 'midterm'}
                className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                  selectedExam === 'midterm'
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-sky-50 text-sky-900 border-sky-200 hover:bg-sky-100'
                }`}
              >
                中間のみ ({examCounts.midterm})
              </button>
              <button
                type="button"
                onClick={() => setSelectedExam('final')}
                aria-pressed={selectedExam === 'final'}
                className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                  selectedExam === 'final'
                    ? 'bg-rose-700 text-white border-rose-700'
                    : 'bg-rose-50 text-rose-900 border-rose-200 hover:bg-rose-100'
                }`}
              >
                期末のみ ({examCounts.final})
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedChapter('all')}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                    activeFilter === 'all'
                      ? 'bg-navy-800 text-white border-navy-800'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  すべて ({examFilteredEntries.length})
                </button>
                {CHAPTERS_META.filter(
                  (ch) => (chapterCounts.get(ch.id) ?? 0) > 0
                ).map((ch) => {
                  const count = chapterCounts.get(ch.id) ?? 0;
                  const isActive = activeFilter === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setSelectedChapter(ch.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-amber-600 text-white border-amber-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50'
                      }`}
                    >
                      {ch.numberLabel} ({count})
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {!confirmClearAll ? (
                  <button
                    type="button"
                    onClick={() => setConfirmClearAll(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 hover:bg-rose-100 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Trash2 className="w-3.5 h-3.5 shrink-0" />
                    <span>すべて解除</span>
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleConfirmClear}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      本当にすべて解除する
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClearAll(false)}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      キャンセル
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 章ごとのグループ一覧 */}
          <div className="space-y-6">
            {groupedSections.map(({ chapter, items }) => (
              <section key={chapter.id} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-200 pb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold text-white shrink-0 ${chapter.badgeBgClass}`}
                    >
                      {chapter.numberLabel}
                    </span>
                    <h3 className="font-extrabold text-navy-900 text-sm sm:text-base truncate">
                      {chapter.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        launchSession(
                          items,
                          `${chapter.numberLabel}：${chapter.shortTitle ?? chapter.title}`
                        )
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Play className="w-3 h-3 shrink-0" />
                      <span>この章を演習（{items.length}問）</span>
                    </button>
                    <span className="text-xs font-bold text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full shrink-0 whitespace-nowrap">
                      {items.length}件
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => onJumpToItem(item.chapterId, item.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onJumpToItem(item.chapterId, item.id);
                        }
                      }}
                      className="group bg-white rounded-xl border border-slate-200 shadow-sm hover:border-amber-400 hover:shadow-md transition-all p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 cursor-pointer"
                    >
                      <div className="space-y-1.5 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold text-white shrink-0 ${item.badgeBgClass}`}
                          >
                            {item.chapterLabel}
                          </span>
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold shrink-0 whitespace-nowrap ${
                              item.kind === 'glossary'
                                ? 'bg-purple-700 text-white'
                                : getExamBadgeStyle(
                                    getExamTypeFromLabel(item.numberLabel)
                                  ).numberBadgeClass
                            }`}
                          >
                            {item.numberLabel}
                          </span>
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${
                              item.kind === 'glossary'
                                ? 'bg-amber-50 text-amber-900 border-amber-200'
                                : 'bg-blue-50 text-blue-800 border-blue-200'
                            }`}
                          >
                            {item.kind === 'glossary' ? '語句' : '計算・問題'}
                          </span>
                          {item.tags.slice(0, 2).map((tag, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-600"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="font-bold text-navy-900 text-sm sm:text-base leading-snug group-hover:text-blue-700 transition-colors break-words">
                          {item.title}
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
                          この問題へジャンプ
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeMark(item.id);
                          }}
                          aria-label={`${item.numberLabel} の復習マークを解除`}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-rose-50 hover:text-rose-700 border border-slate-200 hover:border-rose-200 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                        >
                          <BookmarkX className="w-3.5 h-3.5 shrink-0" />
                          <span>解除</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export const ReviewListView = React.memo(ReviewListViewInner);
export default ReviewListView;
