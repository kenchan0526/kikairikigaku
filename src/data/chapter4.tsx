import type { FlowchartStep, ProblemItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';

/**
 * 第4章 解法フロー（回転軸のふれまわり振動・動つり合わせ）
 * ※参考資料：2026年度 機械力学および演習 期末試験参考資料（事前公開版）
 */
export const CH4_FLOWCHART_STEPS: FlowchartStep[] = [
  {
    stepNumber: 1,
    title: '軸中心と重心の幾何関係から運動方程式を立てる',
    description: (
      <>
        回転軸のたわみ <MathTex tex="\delta" /> や軸剛性 <MathTex tex="K" />、偏心距離 <MathTex tex="r" /> を整理し、軸中心 S および重心 G の運動応答を求める。
      </>
    ),
    formulas: [
      {
        label: '軸中心 S と重心 G の振幅（事前配布資料）',
        tex: 'x_S = \\frac{\\eta^2}{1-\\eta^2}r\\cos\\omega t,\\qquad x_G = \\frac{1}{1-\\eta^2}r\\cos\\omega t',
      },
    ],
    accentColor: 'amber',
  },
  {
    stepNumber: 2,
    title: '危険速度を求める',
    description: (
      <>
        振幅が発散する条件（<MathTex tex="\eta = 1" />）から危険速度を求め、多自由度・複数回転体の場合は事前配布資料の近似式を用いる。
      </>
    ),
    formulas: [
      {
        label: '危険速度の近似式（事前配布資料）',
        tex: '\\frac{1}{\\omega^2} = \\frac{1}{\\Omega^2} + \\frac{1}{\\omega_0^2} + \\frac{1}{\\omega_1^2} + \\cdots + \\frac{1}{\\Lambda_N^2}',
      },
    ],
    checkPoints: [
      '軸のたわみ δ・距離・質量の単位を SI（m, kg, N, rad/s）に統一してから代入する。',
    ],
    accentColor: 'navy',
  },
  {
    stepNumber: 3,
    title: '2面修正による静不つり合い・偶不つり合いの除去',
    description: (
      <>
        修正面 A・B の距離 <MathTex tex="a, b, c, d, l" /> と不つり合いベクトル <MathTex tex="U_1, U_2" /> から、修正面に付加する質量モーメントを連立して解く。
      </>
    ),
    formulas: [
      {
        label: '2面修正のつり合い条件（事前配布資料）',
        tex: '\\frac{b\\mathbf{M}_1 + d\\mathbf{M}_2}{l} = -\\mathbf{U}_{R_1},\\qquad \\frac{a\\mathbf{M}_1 + c\\mathbf{M}_2}{l} = -\\mathbf{U}_{R_2}',
      },
    ],
    checkPoints: [
      'ベクトル成分（x, y）に分けて解き、最後に距離と角度（deg）へ変換する。',
    ],
    accentColor: 'emerald',
  },
];

/**
 * 第4章 演習問題一覧（今後、期末問題集 第2章 問2-1〜2-10 を順次収録予定）
 */
export const CH4_PROBLEMS: ProblemItem[] = [];
