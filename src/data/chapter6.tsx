import type { FlowchartStep, ProblemItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';

/**
 * 第6章 解法フロー（2自由度系の強制振動・動吸振器）
 * ※参考資料：2026年度 機械力学および演習 期末試験参考資料（事前公開版）
 */
export const CH6_FLOWCHART_STEPS: FlowchartStep[] = [
  {
    stepNumber: 1,
    title: '調和外力に対する定常解を行列で解く',
    description: (
      <>
        強制振動の運動方程式に <MathTex tex="\begin{bmatrix}x_1 & x_2\end{bmatrix}^{\top} = \begin{bmatrix}X_1 & X_2\end{bmatrix}^{\top}\cos\omega t" /> を代入し、各質点の振幅 <MathTex tex="X_1, X_2" /> を求める。
      </>
    ),
    formulas: [
      {
        label: '調和外力応答（事前配布資料）',
        tex: '\\begin{bmatrix}x_1\\\\x_2\\end{bmatrix} = \\frac{P_0}{k_1}\\frac{\\begin{bmatrix}1 - (\\omega/\\nu_2)^2\\\\1\\end{bmatrix}}{\\left(1 - \\omega^2/\\omega_1^2\\right)\\left(1 - \\omega^2/\\omega_2^2\\right)}\\cos\\omega t',
      },
    ],
    accentColor: 'emerald',
  },
  {
    stepNumber: 2,
    title: '共振曲線と反共振振動数を特定する',
    description: (
      <>
        分母が 0 となる <MathTex tex="\omega = \omega_1, \omega_2" /> が共振、分子が 0 となる条件が反共振（対象質点の振幅が 0）となる。
      </>
    ),
    checkPoints: [
      '反共振が生じる質点と生じない質点を、分子の式を必ず確認して区別する。',
    ],
    accentColor: 'blue',
  },
  {
    stepNumber: 3,
    title: '定点理論で動吸振器の最適同調・最適減衰を設計する',
    description: (
      <>
        質量比 <MathTex tex="\mu" /> から最適振動数比と最適減衰比を算出し、副系のばね定数 <MathTex tex="k" /> と粘性減衰係数 <MathTex tex="c" /> を求める。
      </>
    ),
    formulas: [
      {
        label: '最適同調・最適減衰（事前配布資料）',
        tex: '\\frac{\\nu_2}{\\nu_1} = \\frac{1}{1+\\mu},\\qquad \\zeta_{\\mathrm{opt}} = \\frac{c_{\\mathrm{opt}}}{2m\\nu_1} = \\sqrt{\\frac{3\\mu}{8(1+\\mu)^3}}',
      },
    ],
    accentColor: 'navy',
  },
];

/**
 * 第6章 演習問題一覧（今後、期末問題集 第5〜6章を順次収録予定）
 */
export const CH6_PROBLEMS: ProblemItem[] = [];
