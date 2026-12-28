import type { FlowchartStep, ProblemItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';

/**
 * 第2章 解法フロー（1自由度系の自由振動）
 * ※参考資料：2026年度 機械力学および演習 中間・期末試験参考資料（事前版）
 */
export const CH2_FLOWCHART_STEPS: FlowchartStep[] = [
  {
    stepNumber: 1,
    title: '運動方程式の形から解を仮定する',
    description: (
      <>
        不減衰系 <MathTex tex="A\ddot{x} + Bx = 0" /> か減衰系{' '}
        <MathTex tex="A\ddot{x} + B\dot{x} + Cx = 0" /> かを見極め、事前配布資料の仮定解を代入して特性方程式を立てる。
      </>
    ),
    formulas: [
      { label: '不減衰系の仮定解', tex: 'x = a\\cos\\lambda t \\;\\text{または}\\; b\\sin\\lambda t' },
      { label: '減衰系の仮定解', tex: 'x = ae^{\\lambda t}' },
    ],
    accentColor: 'navy',
  },
  {
    stepNumber: 2,
    title: '固有角振動数・減衰比・減衰固有角振動数を求める',
    description: (
      <>
        運動方程式の係数から <MathTex tex="\omega_n" />・<MathTex tex="\zeta" />・
        <MathTex tex="\omega_d" /> を算出し、減衰比の大きさ（不足減衰・臨界減衰・過減衰）で一般解の形を選ぶ。
      </>
    ),
    formulas: [
      {
        label: '不足減衰の一般解（事前配布資料）',
        tex: 'x = e^{-\\zeta\\omega_n t}\\left(a\\cos\\omega_d t + b\\sin\\omega_d t\\right)',
      },
      {
        label: '臨界減衰の一般解（事前配布資料）',
        tex: 'x = (A + Bt)e^{-\\omega_n t}',
      },
    ],
    checkPoints: [
      '過減衰では実数指数解 x = A e^{λ₁t} + B e^{λ₂t} を用いる。',
    ],
    accentColor: 'blue',
  },
  {
    stepNumber: 3,
    title: '初期条件を代入して積分定数を決定する',
    description: (
      <>
        <MathTex tex="x(0)" /> および <MathTex tex="\dot{x}(0)" /> を一般解と時間微分へ代入し、未定定数を求めて応答式を完成させる。
      </>
    ),
    checkPoints: [
      '微分時の積の微分（指数関数と三角関数の両方）に注意する。',
      '1周期ごとの振幅比が与えられた場合は対数減衰率から減衰比を求める。',
    ],
    accentColor: 'emerald',
  },
];

/**
 * 第2章 演習問題一覧（今後、中間問題集 第2章・期末問題集 第1章を順次収録予定）
 */
export const CH2_PROBLEMS: ProblemItem[] = [];
