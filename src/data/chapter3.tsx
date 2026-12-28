import type { FlowchartStep, ProblemItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';

/**
 * 第3章 解法フロー（1自由度系の強制振動・任意外力・振動伝達）
 * ※参考資料：2026年度 機械力学および演習 中間・期末試験参考資料（事前版）
 */
export const CH3_FLOWCHART_STEPS: FlowchartStep[] = [
  {
    stepNumber: 1,
    title: '外力・強制変位の形態から特解を仮定する',
    description: (
      <>
        不減衰の調和加振なら <MathTex tex="x_f = X\cos\omega t" />、減衰ありなら{' '}
        <MathTex tex="x_f = X_1\cos\omega t + X_2\sin\omega t" /> を仮定し、振動数比 <MathTex tex="\eta" /> による公式または係数比較で定常応答を求める。
      </>
    ),
    formulas: [
      {
        label: '減衰あり調和外力応答（事前配布資料）',
        tex: 'x = \\frac{x_{\\mathrm{st}}}{\\sqrt{(1-\\eta^2)^2 + (2\\zeta\\eta)^2}}\\cos(\\omega t - \\phi),\\quad \\tan\\phi = \\frac{2\\zeta\\eta}{1-\\eta^2}',
      },
    ],
    accentColor: 'navy',
  },
  {
    stepNumber: 2,
    title: '任意外力（インパルス・ステップ・波形）を扱う',
    description: (
      <>
        衝撃力（力積 <MathTex tex="D" />）は初期速度条件へ変換し、一般の外力 <MathTex tex="R(t)" /> には事前配布資料のたたみ込み積分（デュアメル積分）を適用する。
      </>
    ),
    formulas: [
      {
        label: '単位インパルス応答（事前配布資料）',
        tex: 'x = \\frac{D}{m\\omega_d}e^{-\\zeta\\omega_n t}\\sin\\omega_d t',
      },
      {
        label: '任意外力応答（事前配布資料）',
        tex: 'x = \\frac{1}{m\\omega_d}\\int_0^t R(\\tau)e^{-\\zeta\\omega_n(t-\\tau)}\\sin\\omega_d(t-\\tau)\\,d\\tau',
      },
    ],
    accentColor: 'blue',
  },
  {
    stepNumber: 3,
    title: '振動力の伝達率を評価する',
    description: (
      <>
        ばね力と減衰力の合成から基礎・壁へ伝わる力を求め、伝達率 <MathTex tex="T_f" /> を計算する。
      </>
    ),
    formulas: [
      {
        label: '振動伝達率（事前配布資料）',
        tex: 'T_f = \\sqrt{\\frac{1 + (2\\zeta\\eta)^2}{(1-\\eta^2)^2 + (2\\zeta\\eta)^2}}',
      },
    ],
    checkPoints: [
      '振幅が最大となる振動数（共振条件）と、最大振幅の値を混同しない。',
    ],
    accentColor: 'emerald',
  },
];

/**
 * 第3章 演習問題一覧（今後、中間問題集 第3〜5章を順次収録予定）
 */
export const CH3_PROBLEMS: ProblemItem[] = [];
