import { describe, expect, it } from 'vitest';
import { CHAPTERS_META } from '../data/chaptersMeta';
import { SEARCH_CATALOG, searchCatalog } from '../data/searchIndex';

describe('目次・検索カタログ整合性', () => {
  it('CHAPTERS_META と SEARCH_CATALOG の ID が重複なく整合している', () => {
    const catalogIds = SEARCH_CATALOG.map((e) => e.id);
    expect(new Set(catalogIds).size).toBe(catalogIds.length);

    const catalogIdSet = new Set(catalogIds);
    for (const ch of CHAPTERS_META) {
      for (const item of [...ch.toc.manualItems, ...ch.toc.problemItems]) {
        expect(catalogIdSet.has(item.id)).toBe(true);
      }
    }
  });

  it('searchCatalog がキーワードで該当項目を返す', () => {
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
  });
});
