import type {
  ChapterId,
  GlossaryItem,
  ProblemItem,
  SearchCatalogEntry,
} from '../types/content';

export type ReviewResolvedItem =
  | {
      kind: 'problem';
      entry: SearchCatalogEntry;
      problem: ProblemItem;
    }
  | {
      kind: 'glossary';
      entry: SearchCatalogEntry;
      glossary: GlossaryItem;
    };

/**
 * 復習リストの選択エントリに必要な章データのみを動的インポートし、
 * entries の順序を保って問題／一問一答オブジェクトを解決する。
 */
export async function loadReviewItems(
  entries: SearchCatalogEntry[]
): Promise<ReviewResolvedItem[]> {
  if (entries.length === 0) return [];

  const neededChapters = new Set<ChapterId>(entries.map((e) => e.chapterId));
  const problemsById = new Map<string, ProblemItem>();
  const glossaryById = new Map<string, GlossaryItem>();

  const loaders: Promise<void>[] = [];

  if (neededChapters.has('ch1')) {
    loaders.push(
      import('../data/chapter1').then((mod) => {
        for (const p of mod.CH1_PROBLEMS) problemsById.set(p.id, p);
      })
    );
  }
  if (neededChapters.has('ch2')) {
    loaders.push(
      import('../data/chapter2').then((mod) => {
        for (const p of mod.CH2_PROBLEMS) problemsById.set(p.id, p);
      })
    );
  }
  if (neededChapters.has('ch3')) {
    loaders.push(
      import('../data/chapter3').then((mod) => {
        for (const p of mod.CH3_PROBLEMS) problemsById.set(p.id, p);
      })
    );
  }
  if (neededChapters.has('ch4')) {
    loaders.push(
      import('../data/chapter4').then((mod) => {
        for (const p of mod.CH4_PROBLEMS) problemsById.set(p.id, p);
      })
    );
  }
  if (neededChapters.has('ch5')) {
    loaders.push(
      import('../data/chapter5').then((mod) => {
        for (const p of mod.CH5_PROBLEMS) problemsById.set(p.id, p);
      })
    );
  }
  if (neededChapters.has('ch6')) {
    loaders.push(
      import('../data/chapter6').then((mod) => {
        for (const p of mod.CH6_PROBLEMS) problemsById.set(p.id, p);
      })
    );
  }
  if (neededChapters.has('ch7')) {
    loaders.push(
      import('../data/chapter7').then((mod) => {
        for (const g of mod.CH7_GLOSSARY_ITEMS) glossaryById.set(g.id, g);
      })
    );
  }

  await Promise.all(loaders);

  const resolved: ReviewResolvedItem[] = [];
  for (const entry of entries) {
    if (entry.kind === 'glossary') {
      const glossary = glossaryById.get(entry.id);
      if (glossary) {
        resolved.push({ kind: 'glossary', entry, glossary });
      }
    } else {
      const problem = problemsById.get(entry.id);
      if (problem) {
        resolved.push({ kind: 'problem', entry, problem });
      }
    }
  }

  return resolved;
}
