import type { ReactNode } from 'react';
import { MathTex } from '../components/common/MathTex';

export interface StepGuideStep {
  stepLabel: string;
  title: string;
  inputsAndRefs: ReactNode;
  formulas?: ReactNode;
  output: ReactNode;
  caution?: ReactNode;
}

export interface StepGuideMiniTable {
  title: string;
  caption?: string;
  headers: ReactNode[];
  rows: ReactNode[][];
}

export interface StepGuideField {
  id: string;
  circleNumber: string;
  shortLabel: string;
  title: string;
  badgeBgClass: string;
  borderClass: string;
  softBgClass: string;
  accentTextClass: string;
  applicableScenes: ReactNode;
  references: string[];
  symbolNote?: ReactNode;
  steps: StepGuideStep[];
  miniTables?: StepGuideMiniTable[];
}

/**
 * 機械力学 再現性ステップ解法まとめ（土台2分野）
 * すべての数式は <MathTex /> で描画（生テキスト数式不使用）。
 */
export const STEP_GUIDE_FIELDS: StepGuideField[] = [
  {
    id: 'sg-1',
    circleNumber: '①',
    shortLabel: 'モデル化・立式',
    title: '力学モデル化・ラグランジュ方程式による立式',
    badgeBgClass: 'bg-navy-800',
    borderClass: 'border-navy-800',
    softBgClass: 'bg-slate-50',
    accentTextClass: 'text-navy-900',
    applicableScenes:
      'ばね・ダンパ・剛体（円板・円柱・棒など）が組み合わさった系の等価質量・等価剛性・運動方程式を求める問題。',
    references: ['26中間試験参考資料（事前版）', '中間問題集 第1章'],
    symbolNote: (
      <>
        記号整理：一般化座標を <MathTex tex="q" />、運動エネルギを{' '}
        <MathTex tex="T" />、ポテンシャルエネルギを <MathTex tex="U" />、散逸エネルギを{' '}
        <MathTex tex="D" />、非保存一般化力を <MathTex tex="Q_{\mathrm{nc}}" /> とする。
      </>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '一般化座標の設定と拘束条件の整理',
        inputsAndRefs: (
          <>
            問題図の変位・回転角の正の向きを決め、転がり条件（
            <MathTex tex="x = r\theta" />
            ）やてこ比を使って各部品の変位・速度を <MathTex tex="q, \dot{q}" /> で表す。
          </>
        ),
        output: 'すべての質点・剛体・ばね・ダンパの変位/速度表現。',
        caution:
          '微小回転の仮定がある場合のみ sinθ ≈ θ を適用し、ポテンシャルエネルギでは2次項まで残す。',
      },
      {
        stepLabel: 'STEP 2',
        title: 'L・D を構成してラグランジュ方程式へ代入',
        inputsAndRefs: (
          <>
            STEP 1 の関係式を <MathTex tex="T, U, D" /> へ代入し、
            <MathTex tex="L = T - U" /> を作成する。
          </>
        ),
        formulas: (
          <MathTex
            tex="\frac{d}{dt}\left(\frac{\partial L}{\partial \dot{q}}\right) + \frac{\partial D}{\partial \dot{q}} - \frac{\partial L}{\partial q} = Q_{\mathrm{nc}}"
            display
          />
        ),
        output: (
          <>
            整理済みの運動方程式（または等価質量・等価剛性・等価減衰係数）。
          </>
        ),
        caution:
          '円板・円柱の並進エネルギと回転エネルギの足し忘れ、および各項の符号ミスを必ず確認する。',
      },
    ],
    miniTables: [
      {
        title: '早見ミニ表①｜問題集記載の代表的な慣性モーメント',
        headers: ['対象', '回転軸の位置', '慣性モーメント'],
        rows: [
          ['円板・円柱（質量 M, 半径 R）', '重心周り', <MathTex tex="\frac{1}{2}MR^2" />],
          ['棒（質量 m, 長さ L）', '端点周り', <MathTex tex="\frac{1}{3}mL^2" />],
          ['質点（質量 m, 距離 l）', '支点周り', <MathTex tex="ml^2" />],
        ],
      },
    ],
  },
  {
    id: 'sg-2',
    circleNumber: '②',
    shortLabel: '1自由度自由振動',
    title: '1自由度系の自由振動・減衰比の解法',
    badgeBgClass: 'bg-blue-700',
    borderClass: 'border-blue-700',
    softBgClass: 'bg-blue-50/40',
    accentTextClass: 'text-blue-950',
    applicableScenes:
      '不減衰・減衰1自由度系の固有角振動数、減衰比、対数減衰率、初期値応答を求める問題。',
    references: ['26中間試験参考資料（事前版）', '中間問題集 第2章'],
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '微分方程式の形と減衰比の判定',
        inputsAndRefs: (
          <>
            運動方程式 <MathTex tex="m\ddot{x} + c\dot{x} + kx = 0" /> の係数から{' '}
            <MathTex tex="\omega_n, \zeta" /> を求め、減衰の区分を確認する。
          </>
        ),
        formulas: (
          <MathTex
            tex="\omega_n = \sqrt{\frac{k}{m}},\qquad \zeta = \frac{c}{2\sqrt{mk}},\qquad \omega_d = \omega_n\sqrt{1-\zeta^2}\;\;(\zeta < 1)"
            display
          />
        ),
        output: (
          <>
            不減衰固有角振動数 <MathTex tex="\omega_n" />、減衰比 <MathTex tex="\zeta" />、減衰区分。
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '区分に応じた一般解と初期条件の適用',
        inputsAndRefs: (
          <>
            事前配布資料の一般解へ <MathTex tex="x(0)" />・<MathTex tex="\dot{x}(0)" /> を代入して積分定数を決定する。
          </>
        ),
        formulas: (
          <MathTex
            tex="x = e^{-\zeta\omega_n t}\left(a\cos\omega_d t + b\sin\omega_d t\right)\;\;(0 < \zeta < 1)"
            display
          />
        ),
        output: (
          <>
            時刻 <MathTex tex="t" /> に対する変位応答 <MathTex tex="x(t)" />。
          </>
        ),
        caution:
          '臨界減衰（ζ = 1）は (A + Bt)e^{-ω_n t}、過減衰（ζ > 1）は Ae^{λ₁t} + Be^{λ₂t} を用いる。',
      },
    ],
  },
];
