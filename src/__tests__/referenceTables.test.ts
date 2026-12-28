import { describe, expect, it } from 'vitest';
import {
  filterReferenceTable,
  REFERENCE_TABLES,
} from '../data/referenceTablesData';
import referenceTablesRaw from '../data/referenceTablesData.tsx?raw';

describe('頻出表データ整合性・検索検証', () => {
  it('ID重複がなく、各表にヘッダーとデータ行が存在する', () => {
    expect(REFERENCE_TABLES.length).toBeGreaterThan(0);
    const ids = new Set<string>();
    for (const table of REFERENCE_TABLES) {
      expect(ids.has(table.id)).toBe(false);
      ids.add(table.id);
      expect(table.headers.length).toBeGreaterThan(0);
      expect(table.rows.length).toBeGreaterThan(0);
    }
  });

  it('filterReferenceTable がキーワードに一致する行を絞り込む', () => {
    const tInertia = REFERENCE_TABLES.find((t) => t.id === 'ref-inertia')!;
    expect(filterReferenceTable(tInertia, '円板').matchedRowIndices).toEqual([
      0,
    ]);
    expect(filterReferenceTable(tInertia, '棒').matchedRowIndices).toEqual([1]);

    const tDamping = REFERENCE_TABLES.find((t) => t.id === 'ref-damping')!;
    expect(
      filterReferenceTable(tDamping, '不足減衰').matchedRowIndices
    ).toEqual([1]);
    expect(
      filterReferenceTable(tDamping, '臨界減衰').matchedRowIndices
    ).toEqual([2]);

    const tForced = REFERENCE_TABLES.find((t) => t.id === 'ref-forced-1dof')!;
    expect(filterReferenceTable(tForced, '防振').matchedRowIndices).toEqual([
      2,
    ]);

    const tRotor = REFERENCE_TABLES.find((t) => t.id === 'ref-rotor-speed')!;
    expect(
      filterReferenceTable(tRotor, '自動調心').matchedRowIndices
    ).toEqual([3]);

    const t2dof = REFERENCE_TABLES.find((t) => t.id === 'ref-2dof-absorber')!;
    expect(
      filterReferenceTable(t2dof, '最適同調').matchedRowIndices
    ).toEqual([2]);
  });

  it('referenceTablesData.tsx に未変換の生テキスト数式（ドル記法）が残っていない', () => {
    const matches = referenceTablesRaw.match(/\$(?!\{)[^$\n]+\$/g) ?? [];
    expect(matches).toEqual([]);
  });
});
