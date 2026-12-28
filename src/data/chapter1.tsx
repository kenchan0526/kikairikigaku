import type { FlowchartStep, ProblemItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';

/**
 * 第1章 解法フロー（機械の力学モデル化・運動方程式）
 * ※参考資料：2026年度 機械力学および演習 中間・期末試験参考資料（事前版）
 */
export const CH1_FLOWCHART_STEPS: FlowchartStep[] = [
  {
    stepNumber: 1,
    title: '一般化座標と拘束条件を設定する',
    description: (
      <>
        剛体・質点の変位 <MathTex tex="x" /> や回転角 <MathTex tex="\theta" /> の正の向きを決め、滑らずに転がる条件（
        <MathTex tex="x = r\theta" />
        ）などの幾何学的拘束をすべて一般化座標 <MathTex tex="q" /> で表す。
      </>
    ),
    checkPoints: [
      '微小回転の仮定がある場合のみ sinθ ≈ θ, cosθ ≈ 1 − θ²/2 を適用する。',
      'ばねの取り付け位置・てこ比から各点の変位と速度を正確に変換する。',
    ],
    accentColor: 'navy',
  },
  {
    stepNumber: 2,
    title: 'エネルギ関数（L・D）と一般化力 Q を作成する',
    description: (
      <>
        運動エネルギ <MathTex tex="T" />・ポテンシャルエネルギ <MathTex tex="U" />・散逸エネルギ{' '}
        <MathTex tex="D" /> を一般化座標と速度で表し、ラグランジアン <MathTex tex="L = T - U" /> を構成する。
      </>
    ),
    formulas: [
      {
        label: 'ラグランジアン',
        tex: 'L = T - U',
      },
    ],
    checkPoints: [
      '剛体の運動エネルギには並進成分と回転成分の両方を含める。',
      '非保存力（外力・摩擦力など）は一般化力 Q_nc に整理する。',
    ],
    accentColor: 'blue',
  },
  {
    stepNumber: 3,
    title: 'ラグランジュ方程式に代入して運動方程式を整える',
    description: (
      <>
        事前配布資料のラグランジュ方程式へ代入し、等価質量・等価減衰係数・等価剛性を整理する。
      </>
    ),
    formulas: [
      {
        label: 'ラグランジュの運動方程式（事前配布資料）',
        tex: '\\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}}\\right) + \\frac{\\partial D}{\\partial \\dot{q}} - \\frac{\\partial L}{\\partial q} = Q_{\\mathrm{nc}}',
      },
    ],
    checkPoints: [
      '符号の取り違い（復元項が負にならないか）を物理的向きで検算する。',
    ],
    accentColor: 'emerald',
  },
];

/**
 * 第1章 演習問題一覧（今後、中間問題集 第1章 問1-1〜1-8 を順次収録予定）
 */
export const CH1_PROBLEMS: ProblemItem[] = [];
