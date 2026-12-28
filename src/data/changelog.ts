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
    version: '2.0.1',
    date: '2026-12-29',
    title: 'PNG版PWAアイコン・Apple Touchアイコンを機械力学デザインへ刷新',
    changes: [
      {
        category: 'improve',
        text: 'public/pwa-192x192.png・pwa-512x512.png・apple-touch-icon.png を減衰自由振動波形＋「機力 / 機械力学」デザインへ刷新し、iOS / Android ホーム画面でも白縁が出ないフルブリード仕様に調整',
      },
      {
        category: 'improve',
        text: 'public/icon.svg の日本語フォントフォールバックを補強し、波形と文字の余白バランスを改善',
      },
    ],
  },
  {
    version: '2.0.0',
    date: '2026-12-29',
    title: '全7章（演習82問＋一問一答21問）および横断ビュー完全版を収録',
    changes: [
      {
        category: 'feature',
        text: '第2〜6章の演習問題74問（中間問題集・期末問題集の全問）と専用インラインSVG図解、検算用純粋関数群（ch2〜ch6Calculations.ts）を実装',
      },
      {
        category: 'feature',
        text: '第7章に重要用語・基礎計算・事前配布参考資料確認の一問一答21問（g7-1〜g7-21）を収録',
      },
      {
        category: 'improve',
        text: '公式シート・再現性ステップ解法（全6分野）・頻出表（全6表）を完全版化し、ダンカレー公式および動吸振器の最適減衰公式の表記を講義資料準拠へ統一',
      },
      {
        category: 'fix',
        text: 'GlossaryCard の種別ラベルを「参考資料・分類」へ更新し、問題集・配布解答集間の誤記・食い違い箇所を各問の注記ボックスで明確化',
      },
    ],
  },
  {
    version: '1.2.0',
    date: '2026-12-29',
    title: '第1章「機械の力学モデル化・運動方程式」全8問・SVG図解を収録',
    changes: [
      {
        category: 'feature',
        text: '第1章の解法マニュアルを4ステップへ拡充し、中間問題集 第1章（問1-1〜問1-8）の完全ステップ解説を収録',
      },
      {
        category: 'feature',
        text: '全8問＋問1-1解答用のインラインSVG図解9種（横長図はスマホ横スクロール対応）を実装',
      },
      {
        category: 'improve',
        text: '目次・検索カタログ・復習リストに問1-1〜1-8を登録し、Vitestによるエネルギ検算テストと原本表記差異の注記を追加',
      },
    ],
  },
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
