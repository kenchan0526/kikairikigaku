/**
 * 第5章（2自由度系の運動方程式・自由振動）固有値・モード・初期値応答および検算用純粋関数群
 * 対象：期末問題集 第4章 問4-1〜問4-6（＋第3章の代表検算ヘルパ）
 */

export type Matrix2x2 = [[number, number], [number, number]];
export type Vector2 = [number, number];

export interface Eigen2DofResult {
  /** 固有角振動数の2乗（昇順） */
  lambdaSq: [number, number];
  /** 固有角振動数 ω₁ ≤ ω₂ [rad/s] */
  omega: [number, number];
  /** 固有モードベクトル [u₁, u₂]（第1成分が 1 になるよう正規化） */
  modes: [Vector2, Vector2];
}

export interface FreeResponseTerm {
  omega: number;
  cosCoeff: Vector2;
  sinCoeff: Vector2;
}

export interface FreeResponse2Dof {
  mode1: FreeResponseTerm;
  mode2: FreeResponseTerm;
}

/**
 * 2自由度不減衰自由振動系 M ẍ + K x = 0 の固有値・固有モードを解析的に求める。
 * M, K がともに実対称かつ M が正定値であることを想定。
 */
export function solve2DofEigen(M: Matrix2x2, K: Matrix2x2): Eigen2DofResult {
  const [[m11, m12], [m21, m22]] = M;
  const [[k11, k12], [k21, k22]] = K;

  // det(K - s M) = a s^2 + b s + c = 0 (s = λ^2)
  const a = m11 * m22 - m12 * m21;
  const b = -(k11 * m22 + k22 * m11 - k12 * m21 - k21 * m12);
  const c = k11 * k22 - k12 * k21;

  const disc = Math.max(0, b * b - 4 * a * c);
  const sqrtDisc = Math.sqrt(disc);
  const s1Raw = (-b - sqrtDisc) / (2 * a);
  const s2Raw = (-b + sqrtDisc) / (2 * a);
  const s1 = Math.max(0, Math.min(s1Raw, s2Raw));
  const s2 = Math.max(0, Math.max(s1Raw, s2Raw));

  const modeFor = (s: number): Vector2 => {
    const a11 = k11 - s * m11;
    const a12 = k12 - s * m12;
    const a21 = k21 - s * m21;
    const a22 = k22 - s * m22;
    if (Math.abs(a12) >= Math.abs(a22) && Math.abs(a12) > 1e-12) {
      return [1, -a11 / a12];
    }
    if (Math.abs(a22) > 1e-12) {
      return [1, -a21 / a22];
    }
    return [0, 1];
  };

  return {
    lambdaSq: [s1, s2],
    omega: [Math.sqrt(s1), Math.sqrt(s2)],
    modes: [modeFor(s1), modeFor(s2)],
  };
}

/**
 * 初期変位 x0・初期速度 v0 から自由振動のモード重ね合わせ解を求める。
 * x(t) = (c₁ cos ω₁t + s₁ sin ω₁t) u₁ + (c₂ cos ω₂t + s₂ sin ω₂t) u₂
 */
export function solve2DofInitialValue(
  M: Matrix2x2,
  K: Matrix2x2,
  x0: Vector2,
  v0: Vector2
): { eigen: Eigen2DofResult; response: FreeResponse2Dof; coeffs: { c1: number; c2: number; s1: number; s2: number } } {
  const eigen = solve2DofEigen(M, K);
  const [u1, u2] = eigen.modes;
  const [w1, w2] = eigen.omega;

  const detU = u1[0] * u2[1] - u2[0] * u1[1];
  const c1 = (x0[0] * u2[1] - u2[0] * x0[1]) / detU;
  const c2 = (u1[0] * x0[1] - x0[0] * u1[1]) / detU;

  const v1 = (v0[0] * u2[1] - u2[0] * v0[1]) / detU;
  const v2 = (u1[0] * v0[1] - v0[0] * u1[1]) / detU;

  const s1 = w1 > 1e-12 ? v1 / w1 : 0;
  const s2 = w2 > 1e-12 ? v2 / w2 : 0;

  return {
    eigen,
    coeffs: { c1, c2, s1, s2 },
    response: {
      mode1: {
        omega: w1,
        cosCoeff: [c1 * u1[0], c1 * u1[1]],
        sinCoeff: [s1 * u1[0], s1 * u1[1]],
      },
      mode2: {
        omega: w2,
        cosCoeff: [c2 * u2[0], c2 * u2[1]],
        sinCoeff: [s2 * u2[0], s2 * u2[1]],
      },
    },
  };
}

/** 自由振動応答の任意時刻 t における変位・速度・加速度を評価する */
export function eval2DofResponse(
  response: FreeResponse2Dof,
  t: number
): { x: Vector2; v: Vector2; a: Vector2 } {
  const evalTerm = (term: FreeResponseTerm) => {
    const w = term.omega;
    const cw = Math.cos(w * t);
    const sw = Math.sin(w * t);
    const x: Vector2 = [
      term.cosCoeff[0] * cw + term.sinCoeff[0] * sw,
      term.cosCoeff[1] * cw + term.sinCoeff[1] * sw,
    ];
    const v: Vector2 = [
      w * (-term.cosCoeff[0] * sw + term.sinCoeff[0] * cw),
      w * (-term.cosCoeff[1] * sw + term.sinCoeff[1] * cw),
    ];
    const a: Vector2 = [-w * w * x[0], -w * w * x[1]];
    return { x, v, a };
  };

  const r1 = evalTerm(response.mode1);
  const r2 = evalTerm(response.mode2);

  return {
    x: [r1.x[0] + r2.x[0], r1.x[1] + r2.x[1]],
    v: [r1.v[0] + r2.v[0], r1.v[1] + r2.v[1]],
    a: [r1.a[0] + r2.a[0], r1.a[1] + r2.a[1]],
  };
}

/** M a + K x の残差ベクトルを返す（0 に近ければ厳密解を満たす） */
export function verify2DofEquation(
  M: Matrix2x2,
  K: Matrix2x2,
  x: Vector2,
  a: Vector2
): Vector2 {
  return [
    M[0][0] * a[0] + M[0][1] * a[1] + K[0][0] * x[0] + K[0][1] * x[1],
    M[1][0] * a[0] + M[1][1] * a[1] + K[1][0] * x[0] + K[1][1] * x[1],
  ];
}

/** 問4-1：M=[[1,-1],[-1,3]], K=[[2,0],[0,4]], x0=[3,0], v0=[0,0] */
export function q4_1Matrices(): { M: Matrix2x2; K: Matrix2x2; x0: Vector2; v0: Vector2 } {
  return {
    M: [
      [1, -1],
      [-1, 3],
    ],
    K: [
      [2, 0],
      [0, 4],
    ],
    x0: [3, 0],
    v0: [0, 0],
  };
}

export function q4_1Solution() {
  const { M, K, x0, v0 } = q4_1Matrices();
  return solve2DofInitialValue(M, K, x0, v0);
}

/** 問4-2：M=[[8,5],[5,5]], K=[[72,0],[0,30]], x0=[0,0], v0=[16.0,12.8] */
export function q4_2Matrices(): { M: Matrix2x2; K: Matrix2x2; x0: Vector2; v0: Vector2 } {
  return {
    M: [
      [8, 5],
      [5, 5],
    ],
    K: [
      [72, 0],
      [0, 30],
    ],
    x0: [0, 0],
    v0: [16.0, 12.8],
  };
}

export function q4_2Solution() {
  const { M, K, x0, v0 } = q4_2Matrices();
  return solve2DofInitialValue(M, K, x0, v0);
}

/** 問4-3：M=[[3,-1],[-1,2]], K=[[8,-6],[-6,7]], x0=[0,0], v0=[1.2,0.6] */
export function q4_3Matrices(): { M: Matrix2x2; K: Matrix2x2; x0: Vector2; v0: Vector2 } {
  return {
    M: [
      [3, -1],
      [-1, 2],
    ],
    K: [
      [8, -6],
      [-6, 7],
    ],
    x0: [0, 0],
    v0: [1.2, 0.6],
  };
}

export function q4_3Solution() {
  const { M, K, x0, v0 } = q4_3Matrices();
  return solve2DofInitialValue(M, K, x0, v0);
}

/** 問4-4：M=[[5,-2],[-2,8]], K=[[36,0],[0,36]], x0=[1.3,-0.1], v0=[0,0] */
export function q4_4Matrices(): { M: Matrix2x2; K: Matrix2x2; x0: Vector2; v0: Vector2 } {
  return {
    M: [
      [5, -2],
      [-2, 8],
    ],
    K: [
      [36, 0],
      [0, 36],
    ],
    x0: [1.3, -0.1],
    v0: [0, 0],
  };
}

export function q4_4Solution() {
  const { M, K, x0, v0 } = q4_4Matrices();
  return solve2DofInitialValue(M, K, x0, v0);
}

/** 問4-5：自由水平面上の2質点系（2m と m、自然長 l のばね k）の固有角振動数・時刻応答 */
export function q4_5Params(m: number, k: number): { reducedMass: number; omega: number } {
  const reducedMass = (2 * m) / 3;
  return {
    reducedMass,
    omega: Math.sqrt((3 * k) / (2 * m)),
  };
}

export function q4_5Response(
  m: number,
  k: number,
  l: number,
  V: number,
  t: number
): { X: number; relX: number; x1: number; x2: number; omega: number } {
  const { omega } = q4_5Params(m, k);
  const X = (V / 3) * t + l / 3;
  const relX = (V / omega) * Math.sin(omega * t) + l;
  const x1 = X - relX / 3;
  const x2 = X + (2 * relX) / 3;
  return { X, relX, x1, x2, omega };
}

/** 問4-6：ばねで結ばれた2つの転がり円柱（質量 m₁, m₂、半径 r、ばね k）の行列と固有角振動数 */
export function q4_6Matrices(
  m1: number,
  m2: number,
  k: number
): { M: Matrix2x2; K: Matrix2x2 } {
  return {
    M: [
      [1.5 * m1, 0],
      [0, 1.5 * m2],
    ],
    K: [
      [k, -k],
      [-k, k],
    ],
  };
}

export function q4_6NaturalFrequencies(
  m1: number,
  m2: number,
  k: number
): { omega1: number; omega2: number; f1: number; f2: number } {
  const omega1 = 0;
  const omega2 = Math.sqrt((2 * (m1 + m2) * k) / (3 * m1 * m2));
  return {
    omega1,
    omega2,
    f1: omega1 / (2 * Math.PI),
    f2: omega2 / (2 * Math.PI),
  };
}

/** 問3-11：2つの転がり円板（A: m, r、B: 4m, 2r）の行列検算 */
export function q3_11Matrices(m: number, k: number): { M: Matrix2x2; K: Matrix2x2 } {
  return {
    M: [
      [1.5 * m, 0],
      [0, 6 * m],
    ],
    K: [
      [9 * k, -4 * k],
      [-4 * k, 6 * k],
    ],
  };
}
