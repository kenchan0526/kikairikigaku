import { describe, expect, it } from 'vitest';
import { CHAPTERS_META, getChapterMeta } from '../data/chaptersMeta';
import {
  chapterMatchesExamFilter,
  countChapterProblemsByFilter,
  getExamProblemTotals,
  getExamTypeFromLabel,
  matchesExamFilter,
} from '../utils/examFilter';

describe('examFilter（中間／期末問題集の判定・絞り込み）', () => {
  it('全演習問題の試験区分別件数が 中間42問・期末40問・計82問 である', () => {
    expect(getExamProblemTotals()).toEqual({
      all: 82,
      midterm: 42,
      final: 40,
    });
  });

  it('全問題・一問一答のラベルから試験区分を正しく判定する', () => {
    for (const ch of CHAPTERS_META) {
      if (ch.id === 'ch7') {
        for (const item of ch.toc.problemItems) {
          expect(getExamTypeFromLabel(item.numberLabel)).toBeNull();
          expect(matchesExamFilter(item.numberLabel, 'midterm')).toBe(true);
          expect(matchesExamFilter(item.numberLabel, 'final')).toBe(true);
        }
      } else {
        for (const item of ch.toc.problemItems) {
          const examType = getExamTypeFromLabel(item.numberLabel);
          expect(examType === 'midterm' || examType === 'final').toBe(true);
        }
      }
    }
  });

  it('章単位の絞り込み判定が 中間／期末の範囲と一致する', () => {
    const finalChapters = CHAPTERS_META.filter((ch) =>
      chapterMatchesExamFilter(ch, 'final')
    ).map((ch) => ch.id);
    expect(finalChapters).toEqual(['ch2', 'ch4', 'ch5', 'ch6', 'ch7']);

    const midtermChapters = CHAPTERS_META.filter((ch) =>
      chapterMatchesExamFilter(ch, 'midterm')
    ).map((ch) => ch.id);
    expect(midtermChapters).toEqual(['ch1', 'ch2', 'ch3', 'ch7']);
  });

  it('混在章（第2章）を 中間／期末 で正確に絞り込める', () => {
    const ch2 = getChapterMeta('ch2');
    expect(countChapterProblemsByFilter(ch2, 'all')).toBe(18);
    expect(countChapterProblemsByFilter(ch2, 'midterm')).toBe(16);
    expect(countChapterProblemsByFilter(ch2, 'final')).toBe(2);

    const ch2FinalIds = ch2.toc.problemItems
      .filter((p) => matchesExamFilter(p.numberLabel, 'final'))
      .map((p) => p.id);
    expect(ch2FinalIds).toEqual(['q2-17', 'q2-18']);
  });
});
