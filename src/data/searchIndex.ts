import type { ChapterId, SearchCatalogEntry } from '../types/content';
import { CHAPTERS_META } from './chaptersMeta';

const CHAPTER_MANUAL_KEYWORDS: Record<ChapterId, string[]> = {
  ch1: [
    'モデル化',
    '運動方程式',
    'ラグランジュ',
    '等価質量',
    '等価剛性',
    '運動エネルギ',
    'ポテンシャルエネルギ',
    '散逸エネルギ',
    '剛体',
    'ばね',
    'ダンパ',
  ],
  ch2: [
    '1自由度',
    '自由振動',
    '不減衰',
    '減衰',
    '固有角振動数',
    '固有振動数',
    '特性方程式',
    '減衰比',
    '対数減衰率',
    '不足減衰',
    '臨界減衰',
    '過減衰',
  ],
  ch3: [
    '調和外力',
    '強制振動',
    '強制変位',
    '振幅倍率',
    '位相遅れ',
    '共振',
    '任意外力',
    'インパルス',
    'ステップ応答',
    'たたみ込み積分',
    '振動伝達率',
    '振動力の伝達',
  ],
  ch4: [
    '回転体',
    '回転軸',
    'ふれまわり',
    '危険速度',
    '偏心',
    '静不つり合い',
    '偶不つり合い',
    '動つり合わせ',
    '2面修正',
    'ダンカレー',
  ],
  ch5: [
    '2自由度',
    '自由振動',
    '行列形式',
    '振動数方程式',
    '固有モード',
    '直交性',
    '初期値問題',
    '連成',
  ],
  ch6: [
    '2自由度',
    '強制振動',
    '共振曲線',
    '反共振',
    '動吸振器',
    '定点理論',
    '最適同調',
    '最適減衰',
  ],
  ch7: [
    '一問一答',
    '重要用語',
    '基礎公式',
    '暗記',
    '演習モード',
    '定義',
    '単位',
  ],
};

function buildManualEntries(): SearchCatalogEntry[] {
  const entries: SearchCatalogEntry[] = [];
  for (const ch of CHAPTERS_META) {
    for (const item of ch.toc.manualItems) {
      entries.push({
        id: item.id,
        chapterId: ch.id,
        chapterLabel: ch.numberLabel,
        chapterShortTitle: ch.shortTitle ?? ch.title,
        badgeBgClass: ch.badgeBgClass,
        numberLabel: item.shortLabel,
        title: item.label,
        kind: 'manual',
        tags: ['解法マニュアル'],
        keywords: [
          ch.title,
          ch.subtitle,
          item.label,
          item.shortLabel,
          ...CHAPTER_MANUAL_KEYWORDS[ch.id],
        ],
        isReviewable: false,
      });
    }
  }
  return entries;
}

/**
 * 全章横断インクリメンタル検索 ＆ 復習リスト用カタログ
 * 問題・一問一答カードを追加したら、必ずここにもエントリを追加してください。
 */
export const SEARCH_CATALOG: SearchCatalogEntry[] = [
  ...buildManualEntries(),
];

export function findCatalogEntryById(
  id: string
): SearchCatalogEntry | undefined {
  return SEARCH_CATALOG.find((entry) => entry.id === id);
}

export function getReviewableEntriesByIds(ids: string[]): SearchCatalogEntry[] {
  const byId = new Map(
    SEARCH_CATALOG.filter((e) => e.isReviewable).map((e) => [e.id, e])
  );
  const result: SearchCatalogEntry[] = [];
  for (const id of ids) {
    const found = byId.get(id);
    if (found) result.push(found);
  }
  return result;
}

export function normalizeSearchText(raw: string): string {
  return raw.normalize('NFKC').toLowerCase().trim();
}

export function searchCatalog(
  rawQuery: string,
  limit = 20
): SearchCatalogEntry[] {
  const normalized = normalizeSearchText(rawQuery);
  if (!normalized) return [];

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const scored: { entry: SearchCatalogEntry; score: number }[] = [];

  for (const entry of SEARCH_CATALOG) {
    const numLower = entry.numberLabel.normalize('NFKC').toLowerCase();
    const titleLower = entry.title.normalize('NFKC').toLowerCase();
    const haystack = [
      numLower,
      titleLower,
      entry.chapterLabel,
      entry.chapterShortTitle,
      ...entry.tags,
      ...entry.keywords,
    ]
      .join(' ')
      .normalize('NFKC')
      .toLowerCase();

    if (!tokens.every((t) => haystack.includes(t))) continue;

    let score = 0;
    if (numLower === normalized) score += 100;
    else if (numLower.includes(normalized)) score += 60;
    if (titleLower.includes(normalized)) score += 40;
    if (entry.isReviewable) score += 5;

    scored.push({ entry, score });
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.entry);
}
