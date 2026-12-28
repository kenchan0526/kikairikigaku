/**
 * 第4章（回転軸のふれまわり振動・動つり合わせ）解析解・検算用の純粋関数群
 */

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

/**
 * 問2-3：静たわみ・偏心・危険速度・円運動半径（点S）
 */
export function q2_3Whirling(
  M = 2.0,
  delta = 0.49e-3,
  m = 0.04,
  h = 0.1,
  omega = 120,
  g = 9.8
): {
  k: number;
  r: number;
  omegaC: number;
  eta: number;
  radiusS: number;
} {
  const k = (M * g) / delta;
  const r = (m / (M + m)) * h;
  const omegaC = Math.sqrt(k / (M + m));
  const eta = omega / omegaC;
  const radiusS = Math.abs((eta * eta) / (1 - eta * eta)) * r;
  return { k, r, omegaC, eta, radiusS };
}

/**
 * 問2-5：静不つり合い・重心偏心・危険速度・軸剛性
 */
export function q2_5Whirling(
  M = 2.0,
  m = 0.01,
  Rdisk = 0.1,
  omega = 320,
  ampS = 1.93e-3
): {
  staticUnbalance: number;
  eccentricity: number;
  etaSq: number;
  omegaN: number;
  stiffnessK: number;
} {
  const staticUnbalance = m * Rdisk;
  const eccentricity = (m * Rdisk) / (M + m);
  // 図2-5より ω > ω_n（逆位相）のため -η²/(1-η²) r = ampS → η² = ampS / (ampS - r)
  const ratio = ampS / eccentricity;
  const etaSq = ratio / (ratio - 1);
  const omegaN = omega / Math.sqrt(etaSq);
  const stiffnessK = (M + m) * omegaN * omegaN;
  return { staticUnbalance, eccentricity, etaSq, omegaN, stiffnessK };
}

/**
 * 問2-6 (4)：偏心付き小球の回転半径と軸剛性の同定
 */
export function q2_6BallWhirling(
  m = 0.02,
  d = 0.005,
  omega1 = 100,
  r1 = 0.01,
  omega2 = 200
): {
  kHigh: number;
  kLow: number;
  omegaNHigh: number;
  omegaNLow: number;
  r2: number;
} {
  const c = m * omega1 * omega1; // (m ω₁²) / k = η₁²
  const ratio = d / r1; // |1 - η₁²| = d / r₁
  // ω_n > ω₁ なら η₁² < 1 → 1 - η₁² = d/r₁ → η₁² = 1 - d/r₁
  const kHigh = c / (1 - ratio);
  // ω_n < ω₁ なら η₁² > 1 → η₁² - 1 = d/r₁ → η₁² = 1 + d/r₁
  const kLow = c / (1 + ratio);
  const omegaNHigh = Math.sqrt(kHigh / m);
  const omegaNLow = Math.sqrt(kLow / m);
  const eta2Sq = (omega2 / omegaNHigh) ** 2;
  const r2 = Math.abs(d / (1 - eta2Sq));
  return { kHigh, kLow, omegaNHigh, omegaNLow, r2 };
}

export interface UnbalanceMassInput {
  /** 端面Aからの軸方向距離 z [m] */
  z: number;
  /** 質量 [kg] */
  m: number;
  /** 回転軸からの距離 [m] */
  r: number;
  /** x軸に対する角度 [deg] */
  thetaDeg: number;
}

export interface TwoPlaneCorrectionResult {
  rAx: number;
  rAy: number;
  rA: number;
  thetaADeg: number;
  thetaAPosDeg: number;
  rBx: number;
  rBy: number;
  rB: number;
  thetaBDeg: number;
  thetaBPosDeg: number;
}

/**
 * 2面修正の汎用計算（端面A: z=0, 端面B: z=L）
 */
export function solveTwoPlaneBalancing(
  L: number,
  mass1: UnbalanceMassInput,
  mass2: UnbalanceMassInput,
  mA: number,
  mB: number
): TwoPlaneCorrectionResult {
  const u1x = mass1.m * mass1.r * Math.cos(mass1.thetaDeg * DEG_TO_RAD);
  const u1y = mass1.m * mass1.r * Math.sin(mass1.thetaDeg * DEG_TO_RAD);
  const u2x = mass2.m * mass2.r * Math.cos(mass2.thetaDeg * DEG_TO_RAD);
  const u2y = mass2.m * mass2.r * Math.sin(mass2.thetaDeg * DEG_TO_RAD);

  // 端面A中心周りのモーメントつり合い
  const rBx = -(mass1.z * u1x + mass2.z * u2x) / (L * mB);
  const rBy = -(mass1.z * u1y + mass2.z * u2y) / (L * mB);
  const rB = Math.hypot(rBx, rBy);
  const thetaBDeg = Math.atan2(rBy, rBx) * RAD_TO_DEG;
  const thetaBPosDeg = ((thetaBDeg % 360) + 360) % 360;

  // 端面B中心周りのモーメントつり合い
  const rAx = -((L - mass1.z) * u1x + (L - mass2.z) * u2x) / (L * mA);
  const rAy = -((L - mass1.z) * u1y + (L - mass2.z) * u2y) / (L * mA);
  const rA = Math.hypot(rAx, rAy);
  const thetaADeg = Math.atan2(rAy, rAx) * RAD_TO_DEG;
  const thetaAPosDeg = ((thetaADeg % 360) + 360) % 360;

  return {
    rAx,
    rAy,
    rA,
    thetaADeg,
    thetaAPosDeg,
    rBx,
    rBy,
    rB,
    thetaBDeg,
    thetaBPosDeg,
  };
}

/**
 * 問2-7：長さ 0.4 m の円柱の2面修正
 */
export function q2_7TwoPlane(): TwoPlaneCorrectionResult {
  return solveTwoPlaneBalancing(
    0.4,
    { z: 0.1, m: 0.01, r: 0.02, thetaDeg: 60 },
    { z: 0.3, m: 0.03, r: 0.01, thetaDeg: 150 },
    0.005,
    0.005
  );
}

/**
 * 問2-8：長さ 0.8 m の円柱の2面修正
 */
export function q2_8TwoPlane(): TwoPlaneCorrectionResult {
  return solveTwoPlaneBalancing(
    0.8,
    { z: 0.3, m: 0.02, r: 0.04, thetaDeg: 90 },
    { z: 0.6, m: 0.01, r: 0.03, thetaDeg: 180 },
    0.006,
    0.006
  );
}

/**
 * 問2-9：おもり2個の危険速度と同一平面内（等距離 d）の動つり合わせ
 */
export function q2_9Balancing(
  mA_g = 10,
  rA_mm = 10,
  omega1 = 6.0,
  mB_g = 30,
  rB_mm = 5.0,
  r1_mm = 5.0,
  r2_mm = 10.0
): {
  sqrtK_kgUnits: number;
  k_Nm: number;
  omega2: number;
  staticSum_gmm: number;
  m1_g: number;
  m2_g: number;
} {
  const mA_kg = mA_g * 1e-3;
  const mB_kg = mB_g * 1e-3;
  const sqrtK_kgUnits = omega1 * Math.sqrt(mA_kg);
  const k_Nm = sqrtK_kgUnits * sqrtK_kgUnits;
  const omega2 = sqrtK_kgUnits / Math.sqrt(mA_kg + mB_kg);

  // 静不つり合い: 10×10 - 30×5 + 5 m₁ + 10 m₂ = 0 → 5 m₁ + 10 m₂ = 50
  const staticSum_gmm = mB_g * rB_mm - mA_g * rA_mm;
  // m₁周りのモーメントつり合い: (10×10 - 30×5)·d + 10 m₂ · 2d = 0
  const m2_g = staticSum_gmm / (2 * r2_mm);
  const m1_g = (staticSum_gmm - r2_mm * m2_g) / r1_mm;

  return { sqrtK_kgUnits, k_Nm, omega2, staticSum_gmm, m1_g, m2_g };
}

/**
 * 問2-10：質量変更時の危険速度と非対称位置（150 mm, 250 mm）の動つり合わせ
 */
export function q2_10Balancing(
  mA1_g = 4.0,
  omega1 = 10.0,
  mA2_g = 9.0,
  rA_mm = 5.0,
  m1_g = 3.0,
  m2_g = 2.0,
  d1_mm = 150,
  d2_mm = 250
): {
  sqrtK_kgUnits: number;
  k_Nm: number;
  omega2: number;
  staticSum_gmm: number;
  r1_mm: number;
  r2_mm: number;
} {
  const mA1_kg = mA1_g * 1e-3;
  const mA2_kg = mA2_g * 1e-3;
  const sqrtK_kgUnits = omega1 * Math.sqrt(mA1_kg);
  const k_Nm = sqrtK_kgUnits * sqrtK_kgUnits;
  const omega2 = sqrtK_kgUnits / Math.sqrt(mA2_kg);

  // 静不つり合い: 4×5 - 3 r₁ - 2 r₂ = 0 → 3 r₁ + 2 r₂ = 20
  const staticSum_gmm = mA1_g * rA_mm;
  // m₁周りのモーメントつり合い: 4×5×d₁ - 2 r₂ × (d₁ + d₂) = 0
  const r2_mm = (staticSum_gmm * d1_mm) / (m2_g * (d1_mm + d2_mm));
  const r1_mm = (staticSum_gmm - m2_g * r2_mm) / m1_g;

  return { sqrtK_kgUnits, k_Nm, omega2, staticSum_gmm, r1_mm, r2_mm };
}
