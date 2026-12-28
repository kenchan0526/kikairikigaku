/**
 * 第6章（2自由度系の強制振動・動吸振器）検算・数値計算用の純粋関数群
 */

export type Mat2 = [[number, number], [number, number]];
export type Vec2 = [number, number];

export interface TwoDofEigenResult {
  /** 特性方程式 det(K - λM) = a λ² + b λ + c の係数 */
  characteristic: { a: number; b: number; c: number };
  /** 固有値 λ₁ = ω₁², λ₂ = ω₂²（昇順） */
  eigenvalues: [number, number];
  /** 固有角振動数 ω₁, ω₂（昇順） */
  naturalFrequencies: [number, number];
  /** 固有モードベクトル（第1成分を1に正規化した [1, X₂/X₁]） */
  modeRatios: [number, number];
}

export interface AntiResonanceResult {
  /** x₁ の振幅が 0 となる角振動数 ω（存在しない場合は null） */
  x1Omega: number | null;
  /** x₂ の振幅が 0 となる角振動数 ω（存在しない場合は null） */
  x2Omega: number | null;
}

export interface ForcedAmplitudeResult {
  /** 動的剛性行列 D = K - ω²M */
  dynamicStiffness: Mat2;
  /** 行列式 det(K - ω²M) */
  determinant: number;
  /** 定常振幅 [X₁, X₂] */
  amplitude: Vec2;
}

export interface DvaOptimalResult {
  /** 質量比 μ = m₂ / m₁ */
  massRatio: number;
  /** 主系固有角振動数 ν₁ = √(k₁ / m₁) [rad/s] */
  primaryNaturalFreq: number;
  /** 最適同調の付加系固有角振動数 ν₂ = ν₁ / (1 + μ) [rad/s] */
  optimalAbsorberFreq: number;
  /** 最適ばね定数 k = m₂ ν₂² [N/m] */
  optimalStiffness: number;
  /** 最適減衰比 ζ_opt = c_opt / (2 m₂ ν₁) = √(3μ / (8(1+μ)³)) */
  optimalDampingRatio: number;
  /** 最適粘性減衰係数 c_opt = 2 m₂ ν₁ ζ_opt [Ns/m] */
  optimalDamping: number;
  /** 定点 P, Q の振動数比 ω/ν₁ */
  fixedPointFreqRatios: [number, number];
  /** 定点 P, Q における主系振幅倍率 |X₁/X_st| = √(1 + 2/μ) */
  fixedPointAmplitudeRatio: number;
}

/** 2×2行列の固有値・固有モードを解析的に求める（M, K は対称を想定） */
export function solveTwoDofEigen(M: Mat2, K: Mat2): TwoDofEigenResult {
  const a = M[0][0] * M[1][1] - M[0][1] * M[1][0];
  const b = -(K[0][0] * M[1][1] + K[1][1] * M[0][0] - 2 * K[0][1] * M[0][1]);
  const c = K[0][0] * K[1][1] - K[0][1] * K[1][0];

  const disc = b * b - 4 * a * c;
  if (a === 0 || disc < 0) {
    throw new Error('実数の固有値ペアを求められません。');
  }

  const sqrtDisc = Math.sqrt(disc);
  const r1 = (-b - sqrtDisc) / (2 * a);
  const r2 = (-b + sqrtDisc) / (2 * a);
  const lam1 = Math.min(r1, r2);
  const lam2 = Math.max(r1, r2);

  if (lam1 < 0) {
    throw new Error('負の固有値が含まれています。');
  }

  const ratioFor = (lam: number): number => {
    const a00 = K[0][0] - lam * M[0][0];
    const a01 = K[0][1] - lam * M[0][1];
    if (Math.abs(a01) > 1e-12) {
      return -a00 / a01;
    }
    const a10 = K[1][0] - lam * M[1][0];
    const a11 = K[1][1] - lam * M[1][1];
    return -a10 / a11;
  };

  return {
    characteristic: { a, b, c },
    eigenvalues: [lam1, lam2],
    naturalFrequencies: [Math.sqrt(lam1), Math.sqrt(lam2)],
    modeRatios: [ratioFor(lam1), ratioFor(lam2)],
  };
}

/** 反共振条件（adj(K - ω²M) F = 0）となる正の実角振動数を求める */
export function solveAntiResonance(
  M: Mat2,
  K: Mat2,
  F: Vec2
): AntiResonanceResult {
  const solveLinearOmega = (constTerm: number, w2Coeff: number): number | null => {
    if (Math.abs(w2Coeff) < 1e-12) {
      return null;
    }
    const w2 = constTerm / w2Coeff;
    return w2 > 0 ? Math.sqrt(w2) : null;
  };

  // X₁ の分子 = (K₁₁ - ω²M₁₁)F₀ - (K₀₁ - ω²M₀₁)F₁
  const n1Const = K[1][1] * F[0] - K[0][1] * F[1];
  const n1W2 = M[1][1] * F[0] - M[0][1] * F[1];

  // X₂ の分子 = -(K₁₀ - ω²M₁₀)F₀ + (K₀₀ - ω²M₀₀)F₁
  const n2Const = K[0][0] * F[1] - K[1][0] * F[0];
  const n2W2 = M[0][0] * F[1] - M[1][0] * F[0];

  return {
    x1Omega: solveLinearOmega(n1Const, n1W2),
    x2Omega: solveLinearOmega(n2Const, n2W2),
  };
}

/** 調和外力 F cos(ωt) に対する定常振幅 [X₁, X₂] を計算する */
export function solveForcedAmplitude(
  M: Mat2,
  K: Mat2,
  F: Vec2,
  omega: number
): ForcedAmplitudeResult {
  const w2 = omega * omega;
  const d00 = K[0][0] - w2 * M[0][0];
  const d01 = K[0][1] - w2 * M[0][1];
  const d10 = K[1][0] - w2 * M[1][0];
  const d11 = K[1][1] - w2 * M[1][1];
  const det = d00 * d11 - d01 * d10;

  if (Math.abs(det) < 1e-12) {
    throw new Error('共振点のため振幅が発散します。');
  }

  const x1 = (d11 * F[0] - d01 * F[1]) / det;
  const x2 = (-d10 * F[0] + d00 * F[1]) / det;

  return {
    dynamicStiffness: [
      [d00, d01],
      [d10, d11],
    ],
    determinant: det,
    amplitude: [x1, x2],
  };
}

/** 問5-7 の問題データ・検算 */
export const Q5_7_DATA = {
  M: [
    [2, 0],
    [0, 5],
  ] as Mat2,
  K: [
    [98, -60],
    [-60, 200],
  ] as Mat2,
  F: [0, 1] as Vec2,
};

export function checkQ5_7() {
  return {
    eigen: solveTwoDofEigen(Q5_7_DATA.M, Q5_7_DATA.K),
    antiResonance: solveAntiResonance(Q5_7_DATA.M, Q5_7_DATA.K, Q5_7_DATA.F),
  };
}

/** 問5-8 の問題データ・検算 */
export const Q5_8_DATA = {
  M: [
    [9, -3],
    [-3, 4],
  ] as Mat2,
  K: [
    [117, -57],
    [-57, 61],
  ] as Mat2,
  F: [0, 180] as Vec2,
  omega: 2,
};

export function checkQ5_8() {
  return {
    eigen: solveTwoDofEigen(Q5_8_DATA.M, Q5_8_DATA.K),
    antiResonance: solveAntiResonance(Q5_8_DATA.M, Q5_8_DATA.K, Q5_8_DATA.F),
    forced: solveForcedAmplitude(
      Q5_8_DATA.M,
      Q5_8_DATA.K,
      Q5_8_DATA.F,
      Q5_8_DATA.omega
    ),
  };
}

/** 問5-9 の問題データ・検算（問題集 p.14：外力ベクトル [P₀, -P₀]ᵀ） */
export const Q5_9_DATA = {
  M: [
    [2, 1],
    [1, 2],
  ] as Mat2,
  K: [
    [40, -20],
    [-20, 50],
  ] as Mat2,
  F: [1, -1] as Vec2,
};

export function checkQ5_9() {
  return {
    eigen: solveTwoDofEigen(Q5_9_DATA.M, Q5_9_DATA.K),
    antiResonance: solveAntiResonance(Q5_9_DATA.M, Q5_9_DATA.K, Q5_9_DATA.F),
  };
}

/** 問5-10 の問題データ・検算 */
export const Q5_10_DATA = {
  M: [
    [7, -1],
    [-1, 1],
  ] as Mat2,
  K: [
    [100, -40],
    [-40, 22],
  ] as Mat2,
  F: [80, -80] as Vec2,
  omega: 3,
};

export function checkQ5_10() {
  return {
    eigen: solveTwoDofEigen(Q5_10_DATA.M, Q5_10_DATA.K),
    antiResonance: solveAntiResonance(Q5_10_DATA.M, Q5_10_DATA.K, Q5_10_DATA.F),
    forced: solveForcedAmplitude(
      Q5_10_DATA.M,
      Q5_10_DATA.K,
      Q5_10_DATA.F,
      Q5_10_DATA.omega
    ),
  };
}

/**
 * 問6-1 動吸振器（定点理論）の最適設計値を計算する
 * @param m1 主系質量 [kg]
 * @param k1 主系ばね定数 [N/m]
 * @param m2 付加系（動吸振器）質量 [kg]
 */
export function solveDvaOptimal(
  m1: number,
  k1: number,
  m2: number
): DvaOptimalResult {
  const massRatio = m2 / m1;
  const primaryNaturalFreq = Math.sqrt(k1 / m1);
  const optimalAbsorberFreq = primaryNaturalFreq / (1 + massRatio);
  const optimalStiffness = m2 * optimalAbsorberFreq * optimalAbsorberFreq;
  const optimalDampingRatio = Math.sqrt(
    (3 * massRatio) / (8 * Math.pow(1 + massRatio, 3))
  );
  const optimalDamping = 2 * m2 * primaryNaturalFreq * optimalDampingRatio;

  const shift = Math.sqrt(massRatio / (2 + massRatio));
  const lp = Math.sqrt((1 - shift) / (1 + massRatio));
  const lq = Math.sqrt((1 + shift) / (1 + massRatio));
  const fixedPointAmplitudeRatio = Math.sqrt(1 + 2 / massRatio);

  return {
    massRatio,
    primaryNaturalFreq,
    optimalAbsorberFreq,
    optimalStiffness,
    optimalDampingRatio,
    optimalDamping,
    fixedPointFreqRatios: [lp, lq],
    fixedPointAmplitudeRatio,
  };
}

/** 問6-1 の問題データ・検算 */
export function checkQ6_1() {
  return solveDvaOptimal(100, 3600, 20);
}
