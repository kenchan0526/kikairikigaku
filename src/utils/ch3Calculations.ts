/**
 * 第3章（1自由度系の強制振動・任意外力・振動伝達）
 * 解析解・数値検算用の純粋関数群
 */

/** 減衰あり調和外力応答の定常振幅 |x_f| */
export function harmonicForceAmplitude(
  P0: number,
  m: number,
  k: number,
  c: number,
  omega: number
): number {
  const realPart = k - m * omega * omega;
  const imagPart = c * omega;
  return P0 / Math.sqrt(realPart * realPart + imagPart * imagPart);
}

/** 振幅倍率 |x_f / x_st| */
export function magnificationFactor(eta: number, zeta: number): number {
  const a = 1 - eta * eta;
  const b = 2 * zeta * eta;
  return 1 / Math.sqrt(a * a + b * b);
}

/** 振動伝達率 T_f */
export function forceTransmissibility(eta: number, zeta: number): number {
  const a = 1 - eta * eta;
  const b = 2 * zeta * eta;
  return Math.sqrt((1 + b * b) / (a * a + b * b));
}

/**
 * 問3-2(3): 天井ダンパ強制変位 |y_f| <= ratio * h を満たす減衰係数 c の上限
 * ※ |y_f| = c*h*ω / sqrt((k - m*ω^2)^2 + (c*ω)^2)
 */
export function q3_2_3MaxDamping(
  m: number,
  k: number,
  omega: number,
  ratio = 4 / 5
): number {
  const factor = ratio / Math.sqrt(1 - ratio * ratio);
  return (factor * Math.abs(k - m * omega * omega)) / omega;
}

/**
 * 問3-4: 減衰調和外力系の各特性値まとめ
 */
export function q3_4Summary(
  m: number,
  k: number,
  c: number,
  P0: number
): {
  omegaN: number;
  zeta: number;
  omegaD: number;
  omegaR: number;
  xSt: number;
  xMax: number;
} {
  const omegaN = Math.sqrt(k / m);
  const zeta = c / (2 * Math.sqrt(m * k));
  const omegaD = omegaN * Math.sqrt(1 - zeta * zeta);
  const omegaR = omegaN * Math.sqrt(1 - 2 * zeta * zeta);
  const xSt = P0 / k;
  const xMax = xSt / (2 * zeta * Math.sqrt(1 - zeta * zeta));
  return { omegaN, zeta, omegaD, omegaR, xSt, xMax };
}

/**
 * 問3-6(2): 図3-6（天井ダンパ c ＋ 床並列ばね k・ダンパ c）の振幅 |x_f|
 */
export function q3_6Amplitude(
  m: number,
  k: number,
  c: number,
  H: number,
  omega: number
): number {
  const realPart = k - m * omega * omega;
  const imagPart = 2 * c * omega;
  return (c * H * omega) / Math.sqrt(realPart * realPart + imagPart * imagPart);
}

/** 問3-6(3): 振幅が最大となる外力角振動数 ω = sqrt(k / m) */
export function q3_6_3ResonanceOmega(m: number, k: number): number {
  return Math.sqrt(k / m);
}

/**
 * 問3-6(4): |x_f| <= (1/3)H となる減衰係数 c の上限
 * 9 c^2 ω^2 <= (k - m ω^2)^2 + 4 c^2 ω^2  =>  5 c^2 ω^2 <= (k - m ω^2)^2
 */
export function q3_6_4MaxDamping(
  m: number,
  k: number,
  omega: number,
  ratio = 1 / 3
): number {
  const inv = 1 / (ratio * ratio) - 4;
  return Math.abs(k - m * omega * omega) / (Math.sqrt(inv) * omega);
}

/**
 * 問3-6(5): 図3-6 の厳密式に基づく振幅比 |x_f| / H
 * ※ 任意の c >= 0 に対して上限は 1/2 = 0.5 < 4/5 = 0.8
 */
export function q3_6_5CheckRatio(
  m: number,
  k: number,
  c: number,
  omega: number
): number {
  return q3_6Amplitude(m, k, c, 1, omega);
}

/**
 * 問3-6(5): 問3-2(3)の式で c を 2c に置換した場合の参考上限値（2c <= 400 => c <= 200）
 */
export function q3_6_5TwoDamperSubstitutionBound(
  m: number,
  k: number,
  omega: number,
  ratio = 4 / 5
): number {
  return q3_2_3MaxDamping(m, k, omega, ratio) / 2;
}

/**
 * 問3-7: 振幅・質量・減衰比・外力振幅・角振動数からばね定数 k と共振角振動数を求める
 */
export function q3_7Check(
  m: number,
  zeta: number,
  P0: number,
  omega: number,
  targetAmp: number
): { k: number; omegaN: number; omegaR: number } {
  // (k - m*ω^2)^2 + 4*ζ^2*m*k*ω^2 = (P0 / targetAmp)^2
  const a = 1;
  const b = (4 * zeta * zeta - 2) * m * omega * omega;
  const rhs = P0 / targetAmp;
  const cCoef = m * m * Math.pow(omega, 4) - rhs * rhs;
  const disc = b * b - 4 * a * cCoef;
  const k = (-b + Math.sqrt(disc)) / (2 * a);
  const omegaN = Math.sqrt(k / m);
  const omegaR = omegaN * Math.sqrt(1 - 2 * zeta * zeta);
  return { k, omegaN, omegaR };
}

/**
 * 問3-8: 不減衰・減衰時の振幅倍率から k, η, ζ, c を逆算
 * （k は配布解答集の η < 1 の解、kAlt/cAlt は数学的に存在する η > 1 の別解）
 */
export function q3_8Check(
  m: number,
  omega: number,
  undampedRatio: number,
  dampedRatio: number
): {
  k: number;
  eta: number;
  zeta: number;
  c: number;
  kAlt: number;
  cAlt: number;
} {
  const etaSq = 1 - 1 / undampedRatio;
  const k = (m * omega * omega) / etaSq;
  const eta = Math.sqrt(etaSq);
  const zetaSq =
    (1 / (dampedRatio * dampedRatio) - Math.pow(1 - etaSq, 2)) / (4 * etaSq);
  const zeta = Math.sqrt(zetaSq);
  const c = 2 * zeta * Math.sqrt(m * k);

  const etaSqAlt = 1 + 1 / undampedRatio;
  const kAlt = (m * omega * omega) / etaSqAlt;
  const zetaSqAlt =
    (1 / (dampedRatio * dampedRatio) - Math.pow(1 - etaSqAlt, 2)) /
    (4 * etaSqAlt);
  const cAlt = 2 * Math.sqrt(zetaSqAlt) * Math.sqrt(m * kAlt);

  return { k, eta, zeta, c, kAlt, cAlt };
}

/**
 * 問4-2(2): 下向き衝撃（力積大きさ impulse、初期速度 -impulse/m）の不足減衰応答パラメータ
 */
export function q4_2_2UnderdampedParams(
  m: number,
  k: number,
  c: number,
  impulse: number
): { zeta: number; sigma: number; omegaD: number; b: number } {
  const omegaN = Math.sqrt(k / m);
  const zeta = c / (2 * Math.sqrt(m * k));
  const sigma = zeta * omegaN;
  const omegaD = omegaN * Math.sqrt(1 - zeta * zeta);
  const b = -impulse / m / omegaD;
  return { zeta, sigma, omegaD, b };
}

/**
 * 問4-2(3): 下向き衝撃（力積大きさ impulse、初期速度 -impulse/m）の過減衰応答パラメータ
 */
export function q4_2_3OverdampedParams(
  m: number,
  k: number,
  c: number,
  impulse: number
): { zeta: number; lambda1: number; lambda2: number; A: number; B: number } {
  const zeta = c / (2 * Math.sqrt(m * k));
  const disc = Math.sqrt(c * c - 4 * m * k);
  const lambda1 = (-c - disc) / (2 * m);
  const lambda2 = (-c + disc) / (2 * m);
  const v0 = -impulse / m;
  // A + B = 0, lambda1*A + lambda2*B = v0 => A = v0 / (lambda1 - lambda2)
  const A = v0 / (lambda1 - lambda2);
  const B = -A;
  return { zeta, lambda1, lambda2, A, B };
}

/**
 * 問4-3: インパルス応答の周期と振幅比（例: 0.95）から δ, ζ, ω_d, ω_n を同定
 */
export function q4_3Identify(
  period: number,
  amplitudeRatio: number
): { delta: number; zeta: number; omegaD: number; omegaN: number } {
  const delta = Math.log(1 / amplitudeRatio);
  const zeta = delta / Math.sqrt(delta * delta + Math.pow(2 * Math.PI, 2));
  const omegaD = (2 * Math.PI) / period;
  const omegaN = omegaD / Math.sqrt(1 - zeta * zeta);
  return { delta, zeta, omegaD, omegaN };
}

/**
 * 問5-2: 右端ばね強制変位 x_0 = h cos ωt により左壁ダッシュポットへ伝わる力 T_s の振幅
 * 正確式: |T_s| = c * k * h * ω / sqrt((k - m*ω^2)^2 + (c*ω)^2)
 */
export function q5_2TransmittedForceAmplitude(
  m: number,
  k: number,
  c: number,
  h: number,
  omega: number
): number {
  const realPart = k - m * omega * omega;
  const imagPart = c * omega;
  return (c * k * h * omega) / Math.sqrt(realPart * realPart + imagPart * imagPart);
}
