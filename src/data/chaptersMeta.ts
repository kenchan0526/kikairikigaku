import type { ChapterId, ChapterMeta } from '../types/content';

/**
 * 全章メタデータ（ナビゲーション・イントロバナー・PCサイドバー／全端末メニュー目次）
 * 章を追加・編集する際は src/types/content.ts の ChapterId と同期させてください。
 */
export const CHAPTERS_META: ChapterMeta[] = [
  {
    id: 'ch1',
    numberLabel: '第1章',
    title: '機械の力学モデル化・運動方程式',
    shortTitle: 'モデル化',
    badgeBgClass: 'bg-navy-800',
    bannerGradientClass: 'from-navy-900 via-navy-800 to-blue-900',
    accentTextClass: 'text-navy-800',
    softBadgeClass: 'bg-navy-50 text-navy-800 border-navy-200',
    subtitle: '剛体・ばね・ダンパのモデル化、等価質量・等価剛性、ラグランジュの運動方程式',
    description:
      '講義 第1〜2回（演習1）および中間問題集 第1章（問1-1〜1-8）に対応。運動エネルギ・ポテンシャルエネルギ・散逸関数から運動方程式を立式する手順を整理します。',
    toc: {
      manualSectionTitle: 'Section 1：解法マニュアル',
      problemSectionTitle: 'Section 2：演習問題',
      manualItems: [
        {
          id: 'ch1-flow',
          label: '力学モデル化・立式ステップ',
          shortLabel: '解法フロー',
        },
      ],
      problemItems: [],
    },
  },
  {
    id: 'ch2',
    numberLabel: '第2章',
    title: '1自由度系の自由振動',
    shortTitle: '1自由度自由',
    badgeBgClass: 'bg-blue-700',
    bannerGradientClass: 'from-navy-900 via-blue-900 to-sky-900',
    accentTextClass: 'text-blue-800',
    softBadgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
    subtitle: '不減衰・減衰自由振動、特性方程式、固有角振動数、減衰比、対数減衰率',
    description:
      '講義 第3〜5回（演習2・3）および中間問題集 第2章（問2-1〜2-16）・期末問題集 第1章（問1-1〜1-2）に対応。自由振動解の導出と減衰パラメータの算出手順を扱います。',
    toc: {
      manualSectionTitle: 'Section 1：解法マニュアル',
      problemSectionTitle: 'Section 2：演習問題',
      manualItems: [
        {
          id: 'ch2-flow',
          label: '自由振動・減衰比の解法フロー',
          shortLabel: '解法フロー',
        },
      ],
      problemItems: [],
    },
  },
  {
    id: 'ch3',
    numberLabel: '第3章',
    title: '1自由度系の強制振動・任意外力・振動伝達',
    shortTitle: '1自由度強制',
    badgeBgClass: 'bg-teal-700',
    bannerGradientClass: 'from-navy-900 via-teal-900 to-emerald-900',
    accentTextClass: 'text-teal-800',
    softBadgeClass: 'bg-teal-50 text-teal-800 border-teal-200',
    subtitle: '調和外力応答、強制変位、共振・振幅倍率・位相遅れ、インパルス・任意外力応答、振動力の伝達',
    description:
      '講義 第6〜8回（演習4・5）および中間問題集 第3章（問3-1〜3-9）・第4章（問4-1〜4-6）・第5章（問5-1〜5-3）に対応。強制振動解・任意外力・伝達率の計算を扱います。',
    toc: {
      manualSectionTitle: 'Section 1：解法マニュアル',
      problemSectionTitle: 'Section 2：演習問題',
      manualItems: [
        {
          id: 'ch3-flow',
          label: '強制・任意外力応答の解法フロー',
          shortLabel: '解法フロー',
        },
      ],
      problemItems: [],
    },
  },
  {
    id: 'ch4',
    numberLabel: '第4章',
    title: '回転軸のふれまわり振動・動つり合わせ',
    shortTitle: '回転体',
    badgeBgClass: 'bg-amber-700',
    bannerGradientClass: 'from-navy-900 via-amber-950 to-orange-950',
    accentTextClass: 'text-amber-800',
    softBadgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    subtitle: '回転軸のふれまわり、危険速度、静不つり合い・偶不つり合い、2面修正',
    description:
      '講義 第9〜10回（演習6）および期末問題集 第2章（問2-1〜2-10）に対応。回転体の危険速度算出と、2面修正による静・偶不つり合い除去を整理します。',
    toc: {
      manualSectionTitle: 'Section 1：解法マニュアル',
      problemSectionTitle: 'Section 2：演習問題',
      manualItems: [
        {
          id: 'ch4-flow',
          label: '危険速度・2面修正の解法フロー',
          shortLabel: '解法フロー',
        },
      ],
      problemItems: [],
    },
  },
  {
    id: 'ch5',
    numberLabel: '第5章',
    title: '2自由度系の運動方程式・自由振動',
    shortTitle: '2自由度自由',
    badgeBgClass: 'bg-indigo-700',
    bannerGradientClass: 'from-navy-900 via-indigo-900 to-violet-950',
    accentTextClass: 'text-indigo-800',
    softBadgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    subtitle: '行列形式の運動方程式、振動数方程式、固有角振動数、固有モードベクトル、初期値問題',
    description:
      '講義 第11〜12回（演習7）および期末問題集 第3章（問3-1〜3-11）・第4章（問4-1〜4-6）に対応。連成系の立式から固有モードの直交性・初期値応答まで扱います。',
    toc: {
      manualSectionTitle: 'Section 1：解法マニュアル',
      problemSectionTitle: 'Section 2：演習問題',
      manualItems: [
        {
          id: 'ch5-flow',
          label: '2自由度自由振動の解法フロー',
          shortLabel: '解法フロー',
        },
      ],
      problemItems: [],
    },
  },
  {
    id: 'ch6',
    numberLabel: '第6章',
    title: '2自由度系の強制振動・動吸振器',
    shortTitle: '動吸振器',
    badgeBgClass: 'bg-emerald-700',
    bannerGradientClass: 'from-navy-900 via-emerald-950 to-teal-950',
    accentTextClass: 'text-emerald-800',
    softBadgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    subtitle: '共振曲線・反共振、2自由度調和外力応答、定点理論による動吸振器の最適設計',
    description:
      '講義 第13〜14回および期末問題集 第5章（問5-1〜5-10）・第6章（問6-1）に対応。反共振条件の特定と最適同調・最適減衰の計算手順を整理します。',
    toc: {
      manualSectionTitle: 'Section 1：解法マニュアル',
      problemSectionTitle: 'Section 2：演習問題',
      manualItems: [
        {
          id: 'ch6-flow',
          label: '反共振・動吸振器設計フロー',
          shortLabel: '解法フロー',
        },
      ],
      problemItems: [],
    },
  },
  {
    id: 'ch7',
    numberLabel: '第7章',
    title: '重要用語・基礎公式 一問一答',
    shortTitle: '一問一答',
    badgeBgClass: 'bg-purple-700',
    bannerGradientClass: 'from-navy-900 via-purple-950 to-slate-900',
    accentTextClass: 'text-purple-800',
    softBadgeClass: 'bg-purple-50 text-purple-800 border-purple-200',
    subtitle: '用語暗記・基礎計算・参考資料確認の一問一答カード',
    description:
      '中間・期末試験で問われる基本定義・単位・振動分類・公式の適用条件を、演習モード（ぼかし表示）を使って確認するための一問一答章です。',
    toc: {
      manualSectionTitle: 'Section 1：一問一答ガイド',
      problemSectionTitle: '収録カード',
      manualItems: [
        {
          id: 'ch7-guide',
          label: 'この章の使い方',
          shortLabel: '使い方',
        },
      ],
      problemItems: [],
    },
  },
];

export function getChapterMeta(id: ChapterId): ChapterMeta {
  return CHAPTERS_META.find((c) => c.id === id) ?? CHAPTERS_META[0];
}
