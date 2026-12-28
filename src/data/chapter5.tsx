import type { FlowchartStep, ProblemItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';

/**
 * 第5章 解法フロー（2自由度系の運動方程式・自由振動）
 * ※参考資料：2026年度 機械力学および演習 期末試験参考資料（事前公開版）
 */
export const CH5_FLOWCHART_STEPS: FlowchartStep[] = [
  {
    stepNumber: 1,
    title: '2自由度の運動方程式を行列形式で立式する',
    description: (
      <>
        ラグランジュ方程式または自由体図を用いて2本の運動方程式を導き、質量行列 <MathTex tex="\mathbf{A}" />・剛性行列 <MathTex tex="\mathbf{B}" /> による行列形式にまとめる。
      </>
    ),
    formulas: [
      {
        label: '自由振動の行列方程式（事前配布資料）',
        tex: '\\mathbf{A}\\begin{bmatrix}\\ddot{x}_1\\\\\\ddot{x}_2\\end{bmatrix} + \\mathbf{B}\\begin{bmatrix}x_1\\\\x_2\\end{bmatrix} = \\begin{bmatrix}0\\\\0\\end{bmatrix}',
      },
    ],
    accentColor: 'purple',
  },
  {
    stepNumber: 2,
    title: '振動数方程式から固有角振動数と固有モードを求める',
    description: (
      <>
        <MathTex tex="x_i = X_i\sin(\lambda t + \phi)" /> を代入し、行列式が 0 となる条件から第1次・第2次固有角振動数（<MathTex tex="\omega_1 < \omega_2" />）と振幅比 <MathTex tex="r_1, r_2" /> を求める。
      </>
    ),
    checkPoints: [
      '固有角振動数は小さい方から第1次（ω₁）、第2次（ω₂）と番号付ける。',
    ],
    accentColor: 'blue',
  },
  {
    stepNumber: 3,
    title: 'モード重ね合わせで初期値問題を解く',
    description: (
      <>
        事前配布資料の一般解へ初期変位・初期速度を代入し、各モードの振幅と位相（または sin・cos 係数）を決定する。
      </>
    ),
    formulas: [
      {
        label: '2自由度自由振動の一般解（事前配布資料）',
        tex: '\\begin{bmatrix}x_1\\\\x_2\\end{bmatrix} = \\alpha\\begin{bmatrix}1\\\\r_1\\end{bmatrix}\\sin(\\omega_1 t + \\phi_1) + \\beta\\begin{bmatrix}1\\\\r_2\\end{bmatrix}\\sin(\\omega_2 t + \\phi_2)',
      },
    ],
    accentColor: 'emerald',
  },
];

/**
 * 第5章 演習問題一覧（今後、期末問題集 第3〜4章を順次収録予定）
 */
export const CH5_PROBLEMS: ProblemItem[] = [];
