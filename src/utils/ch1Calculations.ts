/**
 * 第1章（機械のモデル化）解析解・エネルギ検算用の純粋関数群
 */

export function q1_3EquivalentMass(
  M: number,
  I: number,
  r: number,
  m: number
): number {
  return M + I / (r * r) + 4 * m;
}

export function q1_4EquivalentMass(m: number): number {
  return (3 / 2) * m;
}

export function q1_4EquivalentStiffness(
  k: number,
  a: number,
  r: number
): number {
  const factor = 1 - a / r;
  return factor * factor * k;
}

export function q1_5EquivalentMass(m: number): number {
  return 3 * m;
}

export function q1_5EquivalentStiffness(k: number): number {
  return 5 * k;
}

export function q1_6EquivalentStiffness(k: number): number {
  return (7 / 3) * k;
}

export function q1_6EquivalentMass(m: number): number {
  return (19 / 2) * m;
}

export function q1_7Coefficients(
  m: number,
  c: number,
  k: number,
  a: number,
  b: number,
  r: number
): { mEq: number; cEq: number; kEq: number } {
  return {
    mEq: (3 / 2) * m,
    cEq: Math.pow(1 - b / r, 2) * c,
    kEq: Math.pow(a / r, 2) * k,
  };
}

export function q1_8PotentialEnergy(
  k: number,
  x1: number,
  x2: number,
  x3: number
): number {
  const xD = (2 * x1 + x2) / 3;
  return 0.5 * k * (x1 * x1 + x2 * x2 + Math.pow(x3 - xD, 2));
}

export function q1_8StiffnessMatrix(k: number): number[][] {
  return [
    [(13 / 9) * k, (2 / 9) * k, (-2 / 3) * k],
    [(2 / 9) * k, (10 / 9) * k, (-1 / 3) * k],
    [(-2 / 3) * k, (-1 / 3) * k, k],
  ];
}
