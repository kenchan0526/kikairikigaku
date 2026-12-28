import type { ReactNode } from 'react';
import { MathTex } from '../components/common/MathTex';

export type ReferenceTableCategoryId = 'modeling' | 'vibration' | 'rotor-2dof';

export interface ReferenceTableCategoryMeta {
  id: ReferenceTableCategoryId;
  label: string;
  badgeBgClass: string;
  borderClass: string;
  accentTextClass: string;
}

export const REFERENCE_TABLE_CATEGORIES: ReferenceTableCategoryMeta[] = [
  {
    id: 'modeling',
    label: 'モデル化・微分方程式',
    badgeBgClass: 'bg-navy-800',
    borderClass: 'border-navy-800',
    accentTextClass: 'text-navy-900',
  },
  {
    id: 'vibration',
    label: '1自由度振動・応答',
    badgeBgClass: 'bg-teal-700',
    borderClass: 'border-teal-700',
    accentTextClass: 'text-teal-950',
  },
  {
    id: 'rotor-2dof',
    label: '回転体・2自由度・動吸振器',
    badgeBgClass: 'bg-emerald-700',
    borderClass: 'border-emerald-700',
    accentTextClass: 'text-emerald-950',
  },
];

export interface ReferenceTableHeader {
  label: ReactNode;
  align?: 'left' | 'center' | 'right';
}

export interface ReferenceTableRow {
  cells: (string | ReactNode)[];
  searchText: string;
  highlightImportant?: boolean;
}

export interface ReferenceTableDef {
  id: string;
  numberCircle: string;
  category: ReferenceTableCategoryId;
  title: string;
  sourceBadge: string;
  isLargeTable?: boolean;
  leadNotes?: ReactNode;
  headers: ReferenceTableHeader[];
  rows: ReferenceTableRow[];
  footerNotes?: ReactNode;
  keywords: string[];
}

export function normalizeTableQuery(input: string): string {
  return input
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[−ー―]/g, '-')
    .replace(/[＝]/g, '=')
    .replace(/\s+/g, ' ')
    .trim();
}

function compactText(text: string): string {
  return normalizeTableQuery(text).replace(/[\s.]/g, '');
}

export function matchesTableQuery(haystack: string, rawQuery: string): boolean {
  const q = normalizeTableQuery(rawQuery);
  if (!q) return true;
  if (normalizeTableQuery(haystack).includes(q)) return true;
  const qCompact = compactText(q);
  if (!qCompact) return true;
  return compactText(haystack).includes(qCompact);
}

export function filterReferenceTable(
  table: ReferenceTableDef,
  rawQuery: string
): { matchedTable: boolean; matchedRowIndices: number[] } {
  const q = normalizeTableQuery(rawQuery);
  if (!q) {
    return {
      matchedTable: true,
      matchedRowIndices: table.rows.map((_, idx) => idx),
    };
  }

  const matchedRowIndices: number[] = [];
  table.rows.forEach((row, idx) => {
    if (matchesTableQuery(row.searchText, q)) {
      matchedRowIndices.push(idx);
    }
  });

  if (matchedRowIndices.length > 0) {
    return { matchedTable: true, matchedRowIndices };
  }

  const metaHaystack = [table.title, table.sourceBadge, ...table.keywords].join(
    ' '
  );
  if (matchesTableQuery(metaHaystack, q)) {
    return {
      matchedTable: true,
      matchedRowIndices: table.rows.map((_, idx) => idx),
    };
  }

  return { matchedTable: false, matchedRowIndices: [] };
}

/**
 * 機械力学 頻出数表・特性一覧（全6表・講義資料＆事前配布試験参考資料準拠）
 * クイック検索用のチップ文字列（ReferenceTablesPage.tsx の QUICK_SEARCH_CHIPS）と同期すること。
 */
export const REFERENCE_TABLES: ReferenceTableDef[] = [
  {
    id: 'ref-inertia',
    numberCircle: '①',
    category: 'modeling',
    title: '代表的な剛体の慣性モーメント一覧',
    sourceBadge: '問題集記載値',
    keywords: ['慣性モーメント', '円板', '円柱', '棒', '質点', 'I', 'J'],
    headers: [
      { label: '対象剛体', align: 'left' },
      { label: '回転軸の位置', align: 'left' },
      { label: '慣性モーメント', align: 'center' },
      { label: '問題集の参照箇所', align: 'left' },
    ],
    rows: [
      {
        cells: [
          '均質な円板・円柱（質量 M, 半径 R）',
          '重心周り',
          <MathTex tex="\frac{1}{2}MR^2" />,
          '中間問1-4〜1-7, 2-2 等／期末問3-3, 3-5, 3-11, 4-6',
        ],
        searchText: '均質な円板 円柱 重心周り 1/2 MR^2 mr^2/2',
        highlightImportant: true,
      },
      {
        cells: [
          '一様な棒（質量 m, 長さ L）',
          '端点周り',
          <MathTex tex="\frac{1}{3}mL^2" />,
          '中間問2-15',
        ],
        searchText: '一様な棒 端点周り 1/3 mL^2 mL^2/3',
      },
      {
        cells: [
          '質点（質量 m, 支点からの距離 l）',
          '支点周り',
          <MathTex tex="ml^2" />,
          '中間問2-16',
        ],
        searchText: '質点 支点周り ml^2',
      },
    ],
  },
  {
    id: 'ref-ode-ansatz',
    numberCircle: '②',
    category: 'modeling',
    title: '微分方程式の形と解の仮定一覧',
    sourceBadge: '事前配布参考資料',
    keywords: ['微分方程式', '解の仮定', '特解', '自由振動', '強制振動'],
    headers: [
      { label: '微分方程式の形', align: 'left' },
      { label: '解の仮定', align: 'left' },
      { label: '適用場面', align: 'left' },
    ],
    rows: [
      {
        cells: [
          <MathTex tex="A\ddot{x} + Bx = 0" />,
          <MathTex tex="x = a\cos\lambda t \;\text{または}\; b\sin\lambda t" />,
          '不減衰1自由度系の自由振動',
        ],
        searchText: "不減衰 自由振動 cos sin A x''+Bx=0",
      },
      {
        cells: [
          <MathTex tex="A\ddot{x} + B\dot{x} + Cx = 0" />,
          <MathTex tex="x = ae^{\lambda t}" />,
          '減衰1自由度系の自由振動',
        ],
        searchText: '減衰 自由振動 指数 ae^λt',
      },
      {
        cells: [
          <MathTex tex="A\ddot{x} + Bx = C\cos\omega t" />,
          <MathTex tex="x_f = X\cos\omega t" />,
          '不減衰1自由度系の調和外力応答',
        ],
        searchText: '不減衰 調和外力 強制振動 Xcosωt',
      },
      {
        cells: [
          <MathTex tex="A\ddot{x} + B\dot{x} + Cx = D\cos\omega t" />,
          <MathTex tex="x_f = X_1\cos\omega t + X_2\sin\omega t" />,
          '減衰1自由度系の調和外力応答',
        ],
        searchText: '減衰 調和外力 強制振動 X1cos+X2sin',
        highlightImportant: true,
      },
      {
        cells: [
          <MathTex tex="\mathbf{A}\ddot{\mathbf{x}} + \mathbf{B}\mathbf{x} = \mathbf{0}" />,
          <MathTex tex="x_i(t) = X_i\sin(\lambda t + \phi)" />,
          '不減衰2自由度系の自由振動',
        ],
        searchText: '2自由度 自由振動 行列 固有モード',
      },
      {
        cells: [
          <MathTex tex="\mathbf{A}\ddot{\mathbf{x}} + \mathbf{B}\mathbf{x} = \mathbf{F}_0\cos\omega t" />,
          <MathTex tex="x_i = X_i\cos\omega t" />,
          '不減衰2自由度系の強制振動',
        ],
        searchText: '2自由度 強制振動 行列 cosωt',
      },
    ],
  },
  {
    id: 'ref-damping',
    numberCircle: '③',
    category: 'vibration',
    title: '減衰比 ζ による1自由度自由振動の分類',
    sourceBadge: '講義第5回・事前配布資料',
    keywords: ['減衰比', '不減衰', '不足減衰', '臨界減衰', '過減衰', '自由振動'],
    headers: [
      { label: '分類', align: 'left' },
      { label: <>減衰比 <MathTex tex="\zeta" /> の条件</>, align: 'center' },
      { label: '変位応答の一般解', align: 'left' },
      { label: '挙動の特徴', align: 'left' },
    ],
    rows: [
      {
        cells: [
          '不減衰',
          <MathTex tex="\zeta = 0" />,
          <MathTex tex="x = a\cos\omega_n t + b\sin\omega_n t" />,
          '一定振幅で単振動を継続',
        ],
        searchText: '不減衰 ζ=0 単振動',
      },
      {
        cells: [
          '不足減衰（減衰振動）',
          <MathTex tex="0 < \zeta < 1" />,
          <MathTex tex="x = e^{-\zeta\omega_n t}(a\cos\omega_d t + b\sin\omega_d t)" />,
          '振動しながら平衡点へ漸近',
        ],
        searchText: '不足減衰 減衰振動 0<ζ<1 ωd',
        highlightImportant: true,
      },
      {
        cells: [
          '臨界減衰',
          <MathTex tex="\zeta = 1" />,
          <MathTex tex="x = (A + Bt)e^{-\omega_n t}" />,
          '振動せず最も速く平衡点へ漸近',
        ],
        searchText: '臨界減衰 ζ=1 最速',
      },
      {
        cells: [
          '過減衰',
          <MathTex tex="\zeta > 1" />,
          <MathTex tex="x = Ae^{\lambda_1 t} + Be^{\lambda_2 t}" />,
          '振動せずゆっくり平衡点へ漸近',
        ],
        searchText: '過減衰 ζ>1 λ1 λ2',
      },
    ],
  },
  {
    id: 'ref-forced-1dof',
    numberCircle: '④',
    category: 'vibration',
    title: '1自由度強制・任意外力応答の主要指標',
    sourceBadge: '講義第6・8回・参考資料',
    keywords: ['強制振動', '共振', '位相差', '伝達率', '防振', 'インパルス', 'ステップ'],
    headers: [
      { label: '現象・指標', align: 'left' },
      { label: '条件・数式', align: 'left' },
      { label: 'ポイント', align: 'left' },
    ],
    rows: [
      {
        cells: [
          '共振点での位相差',
          <MathTex tex="\eta = 1\;(\omega = \omega_n) \Rightarrow \phi = 90^\circ\;(\pi/2)" />,
          '減衰比 ζ の値によらず必ず 90°',
        ],
        searchText: '共振 位相差 90度 η=1',
      },
      {
        cells: [
          '振幅最大となる角振動数',
          <MathTex tex="\omega_{\text{peak}} = \omega_n\sqrt{1 - 2\zeta^2}" />,
          'ζ < 1/√2 のときにピークが存在',
        ],
        searchText: '最大振幅 ピーク √(1-2ζ^2)',
        highlightImportant: true,
      },
      {
        cells: [
          '振動伝達率の防振条件',
          <MathTex tex="\eta > \sqrt{2} \iff T_f < 1" />,
          'η = √2 で ζ によらず T_f = 1',
        ],
        searchText: '振動伝達率 防振 Tf<1 η>√2',
        highlightImportant: true,
      },
      {
        cells: [
          'インパルス応答（力積 D）',
          <MathTex tex="x = \frac{D}{m\omega_d}e^{-\zeta\omega_n t}\sin\omega_d t" />,
          '初期条件 x(0) = 0, ẋ(0) = D/m',
        ],
        searchText: 'インパルス 衝撃 力積 D',
      },
      {
        cells: [
          '単位ステップ応答（外力 R）',
          <MathTex tex="x = \frac{R}{k}\left[1 - e^{-\zeta\omega_n t}\left(\cos\omega_d t + \frac{\zeta}{\sqrt{1-\zeta^2}}\sin\omega_d t\right)\right]" />,
          '定常値は静的変位 R/k に収束',
        ],
        searchText: 'ステップ応答 静的変位 R/k',
      },
    ],
  },
  {
    id: 'ref-rotor-speed',
    numberCircle: '⑤',
    category: 'rotor-2dof',
    title: '回転体の速度域別挙動（ふれまわり振動）',
    sourceBadge: '講義第9回補足資料 p.3〜4',
    keywords: ['回転体', '危険速度', '自動調心', 'ふれまわり', '偏心', 'G', 'S', 'O'],
    headers: [
      { label: '回転速度域', align: 'center' },
      { label: '並び順（中心 O 基準）', align: 'center' },
      { label: '軸中心 OS / 重心 OG の挙動', align: 'left' },
    ],
    rows: [
      {
        cells: [
          <MathTex tex="\omega < \omega_n\;(\eta < 1)" />,
          'O — S — G',
          '軸のたわみと偏心が同位相で拡大',
        ],
        searchText: 'ω<ωn η<1 低速 同位相 O-S-G',
      },
      {
        cells: [
          <MathTex tex="\omega = \omega_n\;(\eta = 1)" />,
          '共振（発散）',
          '危険速度：不減衰モデルで振幅無限大',
        ],
        searchText: 'ω=ωn 危険速度 共振 発散',
        highlightImportant: true,
      },
      {
        cells: [
          <MathTex tex="\omega > \omega_n\;(\eta > 1)" />,
          'O — G — S',
          '位相反転し、重心が軸中心より内側へ',
        ],
        searchText: 'ω>ωn 高速 逆位相 O-G-S',
      },
      {
        cells: [
          <MathTex tex="\omega \gg \omega_n\;(\eta \to \infty)" />,
          'G ≈ O（自動調心）',
          '重心振幅 OG → 0、軸中心振幅 OS → r',
        ],
        searchText: 'ω>>ωn 自動調心作用 OG=0 OS=r',
        highlightImportant: true,
      },
    ],
  },
  {
    id: 'ref-2dof-absorber',
    numberCircle: '⑥',
    category: 'rotor-2dof',
    title: '2自由度系・動吸振器の主要設計パラメータ',
    sourceBadge: '講義第14回・事前配布資料',
    keywords: ['2自由度', '動吸振器', '定点理論', '最適同調', '最適減衰', '反共振', '質量比'],
    headers: [
      { label: 'パラメータ／条件', align: 'left' },
      { label: '定義・計算式', align: 'left' },
      { label: '備考', align: 'left' },
    ],
    rows: [
      {
        cells: [
          '質量比',
          <MathTex tex="\mu = \frac{m_2}{m_1}" />,
          '主系 m₁ に対する動吸振器 m₂ の比',
        ],
        searchText: '質量比 μ m2/m1',
      },
      {
        cells: [
          '主系・副系固有角振動数',
          <MathTex tex="\nu_1 = \sqrt{\frac{k_1}{m_1}},\quad \nu_2 = \sqrt{\frac{k_2}{m_2}}" />,
          '不減衰で ω = ν₂ のとき主系が反共振',
        ],
        searchText: '固有角振動数 ν1 ν2 反共振',
      },
      {
        cells: [
          '最適同調条件（定点理論）',
          <MathTex tex="\frac{\nu_2}{\nu_1} = \frac{1}{1+\mu}" />,
          '定点 P・Q の振幅倍率を等しくする',
        ],
        searchText: '最適同調 定点理論 1/(1+μ)',
        highlightImportant: true,
      },
      {
        cells: [
          '最適減衰条件（定点理論）',
          <MathTex tex="\zeta_{\mathrm{opt}} = \frac{c_{\mathrm{opt}}}{2m_2\nu_1} = \sqrt{\frac{3\mu}{8(1+\mu)^3}}" />,
          '定点 P・Q で共振曲線が極大をとる',
        ],
        searchText: '最適減衰 定点理論 c_opt ζ_opt',
        highlightImportant: true,
      },
    ],
  },
];
