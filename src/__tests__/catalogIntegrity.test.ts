import { describe, expect, it } from 'vitest';
import { CHAPTERS_META } from '../data/chaptersMeta';
import {
  SEARCH_CATALOG,
  SEARCH_QUICK_HINTS,
  searchCatalog,
} from '../data/searchIndex';
import { CH1_PROBLEMS } from '../data/chapter1';
import { CH2_PROBLEMS } from '../data/chapter2';
import { CH3_PROBLEMS } from '../data/chapter3';
import { CH4_PROBLEMS } from '../data/chapter4';
import { CH5_PROBLEMS } from '../data/chapter5';
import { CH6_PROBLEMS } from '../data/chapter6';

describe('目次・検索カタログ整合性', () => {
  it('CHAPTERS_META と SEARCH_CATALOG の ID が重複なく整合している', () => {
    const catalogIds = SEARCH_CATALOG.map((e) => e.id);
    expect(new Set(catalogIds).size).toBe(catalogIds.length);

    const catalogById = new Map(SEARCH_CATALOG.map((e) => [e.id, e]));
    for (const ch of CHAPTERS_META) {
      for (const item of [...ch.toc.manualItems, ...ch.toc.problemItems]) {
        const entry = catalogById.get(item.id);
        expect(entry).toBeDefined();
        if (entry && entry.kind === 'problem') {
          expect(entry.numberLabel).toBe(
            (item as { numberLabel: string }).numberLabel
          );
        }
      }
    }
  });

  it('全82問の問題ラベルが重複せず、中間／期末の別を含み、CHAPTERS_META・SEARCH_CATALOG・各章データ間で一致する', () => {
    const allProblems = [
      ...CH1_PROBLEMS,
      ...CH2_PROBLEMS,
      ...CH3_PROBLEMS,
      ...CH4_PROBLEMS,
      ...CH5_PROBLEMS,
      ...CH6_PROBLEMS,
    ];
    expect(allProblems.length).toBe(82);

    const labels = allProblems.map((p) => p.numberBadge);
    expect(new Set(labels).size).toBe(allProblems.length);

    const catalogById = new Map(SEARCH_CATALOG.map((e) => [e.id, e]));
    const tocLabelById = new Map<string, string>();
    for (const ch of CHAPTERS_META) {
      for (const item of ch.toc.problemItems) {
        tocLabelById.set(item.id, item.numberLabel);
      }
    }

    for (const p of allProblems) {
      expect(p.numberBadge).toMatch(/^(中間|期末) 問\d+-\d+$/);
      expect(catalogById.get(p.id)?.numberLabel).toBe(p.numberBadge);
      expect(tocLabelById.get(p.id)).toBe(p.numberBadge);
    }
  });

  it('SEARCH_QUICK_HINTS の全候補が1件以上ヒットする', () => {
    expect(SEARCH_QUICK_HINTS.length).toBeGreaterThan(0);
    for (const hint of SEARCH_QUICK_HINTS) {
      expect(searchCatalog(hint).length, `候補「${hint}」が0件`).toBeGreaterThan(
        0
      );
    }
  });

  it('searchCatalog がキーワードや中間／期末付き問題番号で該当項目を返す', () => {
    expect(searchCatalog('ラグランジュ').some((e) => e.id === 'ch1-flow')).toBe(
      true
    );
    expect(searchCatalog('摩擦ダンパ').some((e) => e.id === 'q1-2')).toBe(true);
    expect(searchCatalog('倒立振子').some((e) => e.id === 'q2-17')).toBe(true);
    expect(searchCatalog('地震計').some((e) => e.id === 'q3-5')).toBe(true);
    expect(searchCatalog('2面修正').some((e) => e.id === 'q4-7')).toBe(true);
    expect(searchCatalog('発電機').some((e) => e.id === 'q5-2')).toBe(true);
    expect(searchCatalog('動吸振器').some((e) => e.id === 'q6-11')).toBe(true);
    expect(searchCatalog('対数減衰率').some((e) => e.id === 'g7-4')).toBe(true);

    // 重複していた問題番号の中間／期末区別検索
    expect(searchCatalog('期末 問2-1')[0]?.id).toBe('q4-1');
    expect(searchCatalog('期末2-1')[0]?.id).toBe('q4-1');
    expect(searchCatalog('中間 問2-1')[0]?.id).toBe('q2-1');
    expect(searchCatalog('中間2-1')[0]?.id).toBe('q2-1');
    expect(searchCatalog('期末 問5-1')[0]?.id).toBe('q6-1');
    expect(searchCatalog('中間 問5-1')[0]?.id).toBe('q3-16');
  });
});
