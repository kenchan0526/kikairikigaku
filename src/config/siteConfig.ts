/**
 * 科目・サイト固有の設定（単一ソース）
 */
export const SITE_CONFIG = {
  appName: '機械力学 ステップ解法＆試験対策問題集',
  shortName: '機械力学',
  badgeCode: '機力',
  academicYearLabel: '2026年度 中間・期末試験 対応',
  headerSubtitle:
    '2026年度 機械力学および演習（中間・期末対応） ／ オフラインPWA',
  footerTitle:
    '機械力学 ステップ解法＆試験対策問題集（2026年度 中間・期末試験対応）',
  /** 科目ごとに一意な英数字プレフィックス（localStorage・PWAイベント衝突防止） */
  storagePrefix: 'kikairikigaku_2026',
  printTitles: {
    formulaSheet: '機械力学 全章横断 主要公式・試験参考資料シート',
    stepGuide: '機械力学 再現性ステップ解法まとめ',
    referenceTables: '機械力学 頻出数表・特性一覧（講義資料・教科書準拠）',
  },
} as const;

export const PWA_OFFLINE_READY_EVENT = `${SITE_CONFIG.storagePrefix}-pwa-offline-ready`;
export const REVIEW_MARKS_STORAGE_KEY = `${SITE_CONFIG.storagePrefix}_review_marks_v1`;
export const PRACTICE_MODE_STORAGE_KEY = `${SITE_CONFIG.storagePrefix}_practice_mode_v1`;
export const EXAM_FILTER_STORAGE_KEY = `${SITE_CONFIG.storagePrefix}_exam_filter_v1`;
