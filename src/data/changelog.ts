export type ChangeCategory = 'feature' | 'improve' | 'fix';

export interface ChangelogChangeItem {
  category: ChangeCategory;
  text: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  changes: ChangelogChangeItem[];
}

/**
 * バージョン変更履歴（最新順）
 * 各種修正時は必ず package.json（および package-lock.json）の version 更新とセットで先頭に追加すること。
 * 先頭エントリの version と package.json の一致は src/__tests__/changelog.test.ts で自動検証される。
 */
export const CHANGELOG: ChangelogEntry[] = [
  {
    version: '1.1.0',
    date: '2026-12-29',
    title: '機械力学バージョン初期セットアップ＆全7章構成を構築',
    changes: [
      {
        category: 'feature',
        text: 'アプリ名・PWAマニフェスト・storagePrefix・アイコン・READMEを2026年度「機械力学および演習」仕様へ移行',
      },
      {
        category: 'feature',
        text: '講義計画・中間/期末問題集に沿った全7章構成（モデル化／1自由度自由／1自由度強制／回転体／2自由度自由／動吸振器／一問一答）の土台・解法フロー・検索カタログを整備',
      },
      {
        category: 'improve',
        text: '公式シート・再現性ステップ解法・頻出表からテンプレート表記を除去し、事前配布試験参考資料・問題集準拠の土台へ更新',
      },
    ],
  },
  {
    version: '1.0.0',
    date: '2026-12-29',
    title: '初回リリース（テンプレート初期構築）',
    changes: [
      {
        category: 'feature',
        text: 'サンプル2章（計算・図解・条件分岐・一問一答）、演習モード、復習リスト、インクリメンタル検索を収録',
      },
      {
        category: 'feature',
        text: '全章公式シート、再現性ステップ解法まとめ、頻出表（検索・ハイライト・先頭列固定・A4印刷・iOS PWAガイド対応）を標準搭載',
      },
    ],
  },
];
