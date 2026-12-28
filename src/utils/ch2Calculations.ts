/**
 * 第2章（1自由度系の自由振動）解析解・数値検算用の純粋関数群
 */

/** 減衰比 ζ の基本計算 */
export function dampingRatio(mEq: number, cEq: number, kEq: number): number {
  return cEq / (2 * Math.sqrt(mEq * kEq));
}

/** 不減衰固有角振動数 ωn */
export function naturalAngularFrequency(mEq: number, kEq: number): number {
  return Math.sqrt(kEq / mEq);
}

/** 減衰固有角振動数 ωd（不足減衰 0 ≤ ζ < 1） */
export function dampedAngularFrequency(wn: number, zeta: number): number {
  if (zeta >= 1) return 0;
  return wn * Math.sqrt(1 - zeta * zeta);
}

/** 対数減衰率 δ = ln(x_n / x_{n+1}) から減衰比 ζ を算出（厳密式） */
export function zetaFromLogDecrement(delta: number): number {
  return delta / Math.sqrt(delta * delta + 4 * Math.PI * Math.PI);
}

/** 問2-7：1周期ごとの振幅比から ζ, c, ωd を算出 */
export function q2_7Solve(
  m = 3,
  k = 1000,
  amplitudeRatioPerPeriod = 0.1
): {
  delta: number;
  zeta: number;
  c: number;
  wn: number;
  wd: number;
} {
  const delta = Math.log(1 / amplitudeRatioPerPeriod);
  const zeta = zetaFromLogDecrement(delta);
  const c = 2 * Math.sqrt(m * k) * zeta;
  const wn = naturalAngularFrequency(m, k);
  const wd = dampedAngularFrequency(wn, zeta);
  return { delta, zeta, c, wn, wd };
}

/** 問2-8(a)：並列1自由度系 */
export function q2_8aSolve(m: number, k: number, c: number) {
  const wn = naturalAngularFrequency(m, k);
  const zeta = dampingRatio(m, c, k);
  const wd = dampedAngularFrequency(wn, zeta);
  return { wn, zeta, wd };
}

/** 問2-8(b)：転がり円板＋上方 r/3 ばね＋下方 r/2 ダンパ */
export function q2_8bSolve(m: number, k: number, c: number) {
  const mEq = (3 / 2) * m;
  const cEq = (1 / 4) * c;
  const kEq = (16 / 9) * k;
  const wn = naturalAngularFrequency(mEq, kEq);
  const zeta = dampingRatio(mEq, cEq, kEq);
  const wd = dampedAngularFrequency(wn, zeta);
  return { mEq, cEq, kEq, wn, zeta, wd };
}

/** 問2-10(1)-(3)：棒の先端質量 m、a にダンパ c、2a にばね k */
export function q2_10OriginalSolve(
  m = 2.0,
  k = 1000,
  wdMeasured = 14.78
): { wn: number; zeta: number; c: number } {
  const wn = (2 / 3) * Math.sqrt(k / m);
  const zeta = Math.sqrt(1 - (wdMeasured / wn) ** 2);
  const c = 12 * Math.sqrt(m * k) * zeta;
  return { wn, zeta, c };
}

/**
 * 問2-10(4)-(5)：ばね k（a）とダンパ c（2a）を入れ替えた過減衰系
 * 正確な解: x(t) = A e^{λ₁t} + B e^{λ₂t}, x(0) = x0, ẋ(0) = 0
 * → A = x0 λ₂ / (λ₂ - λ₁), B = -x0 λ₁ / (λ₂ - λ₁)
 */
export function q2_10SwappedSolve(
  m = 2.0,
  k = 1000,
  c = 69.9,
  x0 = 0.1
): {
  zeta: number;
  lambda1: number;
  lambda2: number;
  A: number;
  B: number;
} {
  const mEq = m;
  const cEq = (4 / 9) * c;
  const kEq = (1 / 9) * k;
  const zeta = dampingRatio(mEq, cEq, kEq);
  const disc = Math.sqrt((4 * c) ** 2 - 4 * 9 * m * k);
  const lambda1 = (-4 * c + disc) / (2 * 9 * m);
  const lambda2 = (-4 * c - disc) / (2 * 9 * m);
  const A = (x0 * lambda2) / (lambda2 - lambda1);
  const B = x0 - A;
  return { zeta, lambda1, lambda2, A, B };
}

/** 問2-11：空気抵抗のある単振り子 */
export function q2_11Solve(
  m = 0.5,
  l = 0.2,
  g = 9.8,
  peakRatio = 0.969
): {
  delta: number;
  zetaApprox: number;
  zetaExact: number;
  cApprox: number;
  cExact: number;
  wdFromC: (cVal: number) => number;
} {
  const delta = Math.log(1 / peakRatio);
  const zetaApprox = delta / (2 * Math.PI);
  const zetaExact = zetaFromLogDecrement(delta);
  const cApprox = 2 * m * zetaApprox * Math.sqrt(g / l);
  const cExact = 2 * m * zetaExact * Math.sqrt(g / l);
  const wdFromC = (cVal: number) =>
    Math.sqrt(g / l - (cVal / (2 * m)) ** 2);
  return { delta, zetaApprox, zetaExact, cApprox, cExact, wdFromC };
}

/** 問2-13：過減衰・不足減衰・臨界減衰の自由振動応答パラメータ */
export function q2_13Solve(
  m: number,
  k: number,
  c: number,
  x0: number,
  v0 = 0
) {
  const wn = naturalAngularFrequency(m, k);
  const zeta = dampingRatio(m, c, k);
  if (zeta > 1 + 1e-12) {
    const disc = Math.sqrt(c * c - 4 * m * k);
    const lambda1 = (-c - disc) / (2 * m);
    const lambda2 = (-c + disc) / (2 * m);
    const A = (v0 - lambda2 * x0) / (lambda1 - lambda2);
    const B = x0 - A;
    return {
      regime: 'overdamped' as const,
      zeta,
      wn,
      lambda1,
      lambda2,
      A,
      B,
    };
  }
  if (Math.abs(zeta - 1) <= 1e-12) {
    const A = x0;
    const B = v0 + wn * x0;
    return {
      regime: 'critical' as const,
      zeta,
      wn,
      A,
      B,
    };
  }
  const wd = dampedAngularFrequency(wn, zeta);
  const a = x0;
  const b = (v0 + zeta * wn * x0) / wd;
  return {
    regime: 'underdamped' as const,
    zeta,
    wn,
    wd,
    decay: zeta * wn,
    a,
    b,
  };
}

/** 問2-14：両側並列のばね2本・ダンパ2本 */
export function q2_14Solve(
  m = 0.5,
  kEach = 169,
  cEach = 5,
  x0 = 0,
  v0 = 2.4
) {
  const kEq = 2 * kEach;
  const cEq = 2 * cEach;
  const wn = naturalAngularFrequency(m, kEq);
  const zeta = dampingRatio(m, cEq, kEq);
  const wd = dampedAngularFrequency(wn, zeta);
  const decay = zeta * wn;
  const a = x0;
  const b = (v0 + decay * x0) / wd;
  return { kEq, cEq, wn, zeta, wd, decay, a, b };
}

/** 問2-15：棒と鉛直移動質量 2m の連成系 */
export function q2_15Solve(m: number, k: number, c: number) {
  const mEq = 5 * m;
  const cEq = 4 * c;
  const kEq = k;
  const zeta = dampingRatio(mEq, cEq, kEq);
  return { mEq, cEq, kEq, zeta };
}

/** 問2-16：てこリンク系（支点から左 l に m, c、右 2l に k） */
export function q2_16Solve(m: number, k: number, c: number, l: number) {
  const iEq = m * l * l;
  const cEq = c * l * l;
  const kEq = 4 * k * l * l;
  const wn = naturalAngularFrequency(iEq, kEq);
  const zeta = dampingRatio(iEq, cEq, kEq);
  const wd = dampedAngularFrequency(wn, zeta);
  return { iEq, cEq, kEq, wn, zeta, wd };
}

/** 問2-17（期末問1-1）：倒立振子の安定限界と減衰比 */
export function q2_17Solve(m: number, k: number, c: number, l: number, g = 9.8) {
  const kCritical = (4 * m * g) / l;
  const stable = k > kCritical;
  const kEq = (k * l * l) / 4 - m * g * l;
  const cEq = (c * l * l) / 4;
  const iEq = m * l * l;
  const zeta = stable ? dampingRatio(iEq, cEq, kEq) : null;
  return { kCritical, stable, zeta };
}

/** 問2-18（期末問1-2）：クッション落下応答 z(t) */
export function q2_18Displacement(
  t: number,
  wn: number,
  zeta: number,
  h: number,
  g = 9.8
): number {
  const wd = dampedAngularFrequency(wn, zeta);
  const v0 = Math.sqrt(2 * g * h);
  const staticDefl = g / (wn * wn);
  const decay = Math.exp(-zeta * wn * t);
  const b = v0 / wd - (zeta * g) / (wn * wd);
  return staticDefl * (1 - decay * Math.cos(wd * t)) + b * decay * Math.sin(wd * t);
}
