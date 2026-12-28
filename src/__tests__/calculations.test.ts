import { describe, expect, it } from 'vitest';
import chapter1Raw from '../data/chapter1.tsx?raw';
import chapter2Raw from '../data/chapter2.tsx?raw';
import chapter3Raw from '../data/chapter3.tsx?raw';
import chapter4Raw from '../data/chapter4.tsx?raw';
import chapter5Raw from '../data/chapter5.tsx?raw';
import chapter6Raw from '../data/chapter6.tsx?raw';
import chapter7Raw from '../data/chapter7.tsx?raw';
import {
  q1_3EquivalentMass,
  q1_4EquivalentMass,
  q1_4EquivalentStiffness,
  q1_5EquivalentMass,
  q1_5EquivalentStiffness,
  q1_6EquivalentMass,
  q1_6EquivalentStiffness,
  q1_7Coefficients,
  q1_8PotentialEnergy,
  q1_8StiffnessMatrix,
} from '../utils/ch1Calculations';
import {
  q2_7Solve,
  q2_8bSolve,
  q2_10OriginalSolve,
  q2_10SwappedSolve,
  q2_11Solve,
  q2_13Solve,
  q2_14Solve,
  q2_15Solve,
  q2_16Solve,
  q2_17Solve,
} from '../utils/ch2Calculations';
import {
  q3_2_3MaxDamping,
  q3_4Summary,
  q3_6_3ResonanceOmega,
  q3_6_4MaxDamping,
  q3_6_5CheckRatio,
  q3_6_5TwoDamperSubstitutionBound,
  q3_7Check,
  q3_8Check,
  q4_2_2UnderdampedParams,
  q4_2_3OverdampedParams,
  q4_3Identify,
  q5_2TransmittedForceAmplitude,
} from '../utils/ch3Calculations';
import {
  q2_3Whirling,
  q2_5Whirling,
  q2_6BallWhirling,
  q2_7TwoPlane,
  q2_8TwoPlane,
  q2_9Balancing,
  q2_10Balancing,
} from '../utils/ch4Calculations';
import {
  eval2DofResponse,
  q4_1Matrices,
  q4_1Solution,
  q4_2Matrices,
  q4_2Solution,
  q4_3Matrices,
  q4_3Solution,
  q4_4Matrices,
  q4_4Solution,
  q4_5Response,
  q4_6NaturalFrequencies,
  verify2DofEquation,
} from '../utils/ch5Calculations';
import {
  checkQ5_7,
  checkQ5_8,
  checkQ5_9,
  checkQ5_10,
  checkQ6_1,
} from '../utils/ch6Calculations';

describe('第1章 計算検算（中間問題集 問1-3〜問1-8）', () => {
  it('問1-3：運動エネルギ直接計算と等価質量式が一致する', () => {
    const M = 2.5;
    const r = 0.2;
    const I = 0.05;
    const m = 1.2;
    const xDot = 3.0;
    const thetaDot = xDot / r;
    const yDot = xDot + r * thetaDot;
    const T = 0.5 * M * xDot ** 2 + 0.5 * I * thetaDot ** 2 + 0.5 * m * yDot ** 2;
    expect(q1_3EquivalentMass(M, I, r, m)).toBeCloseTo((2 * T) / xDot ** 2, 10);
  });

  it('問1-4〜1-7：等価質量・等価剛性・等価減衰の検算', () => {
    expect(q1_4EquivalentMass(4)).toBeCloseTo(6, 10);
    expect(q1_4EquivalentStiffness(120, 0.15, 0.5)).toBeCloseTo(120 * 0.7 ** 2, 10);
    expect(q1_5EquivalentMass(3.2)).toBeCloseTo(9.6, 10);
    expect(q1_5EquivalentStiffness(250)).toBeCloseTo(1250, 10);
    expect(q1_6EquivalentStiffness(90)).toBeCloseTo(210, 10);
    expect(q1_6EquivalentMass(2)).toBeCloseTo(19, 10);
    const c7 = q1_7Coefficients(2, 15, 100, 0.2, 0.1, 0.5);
    expect(c7.mEq).toBeCloseTo(3, 10);
    expect(c7.cEq).toBeCloseTo(9.6, 10);
    expect(c7.kEq).toBeCloseTo(16, 10);
  });

  it('問1-8：剛性行列とポテンシャルエネルギの数値偏微分が一致する', () => {
    const k = 18;
    const x1 = 0.2;
    const x2 = -0.3;
    const x3 = 0.5;
    const h = 1e-6;
    const d1 = (q1_8PotentialEnergy(k, x1 + h, x2, x3) - q1_8PotentialEnergy(k, x1 - h, x2, x3)) / (2 * h);
    const d2 = (q1_8PotentialEnergy(k, x1, x2 + h, x3) - q1_8PotentialEnergy(k, x1, x2 - h, x3)) / (2 * h);
    const d3 = (q1_8PotentialEnergy(k, x1, x2, x3 + h) - q1_8PotentialEnergy(k, x1, x2, x3 - h)) / (2 * h);
    const K = q1_8StiffnessMatrix(k);
    const x = [x1, x2, x3];
    expect(K[0].reduce((s, v, i) => s + v * x[i], 0)).toBeCloseTo(d1, 6);
    expect(K[1].reduce((s, v, i) => s + v * x[i], 0)).toBeCloseTo(d2, 6);
    expect(K[2].reduce((s, v, i) => s + v * x[i], 0)).toBeCloseTo(d3, 6);
  });
});

describe('第2章 計算検算（1自由度自由振動・期末問1）', () => {
  it('問2-7・2-8(b)・2-10・2-11・2-13・2-14・2-15・2-16・期末1-1', () => {
    const r7 = q2_7Solve(3, 1000, 0.1);
    expect(r7.zeta).toBeCloseTo(0.344, 3);
    expect(r7.c).toBeCloseTo(37.7, 1);
    expect(r7.wd).toBeCloseTo(17.143, 2);

    const r8b = q2_8bSolve(1, 1, 1);
    expect(r8b.mEq).toBeCloseTo(1.5, 10);
    expect(r8b.cEq).toBeCloseTo(0.25, 10);
    expect(r8b.kEq).toBeCloseTo(16 / 9, 10);

    const r10o = q2_10OriginalSolve(2, 1000, 14.78);
    expect(r10o.zeta).toBeCloseTo(0.130, 2);
    expect(r10o.c).toBeCloseTo(69.9, 0);

    const r10s = q2_10SwappedSolve(2, 1000, 69.9, 0.1);
    expect(r10s.zeta).toBeGreaterThan(1);
    expect(r10s.A + r10s.B).toBeCloseTo(0.1, 10);
    expect(r10s.A * r10s.lambda1 + r10s.B * r10s.lambda2).toBeCloseTo(0, 10);

    const r11 = q2_11Solve(0.5, 0.2, 9.8, 0.969);
    expect(r11.zetaApprox).toBeCloseTo(0.005, 3);
    expect(r11.cApprox).toBeCloseTo(0.035, 3);

    const r13a = q2_13Solve(1, 100, 25, 0.6, 0);
    expect(r13a.regime).toBe('overdamped');
    const r13b = q2_13Solve(1, 25, 6, 0.8, 0);
    expect(r13b.regime).toBe('underdamped');
    if (r13b.regime === 'underdamped') {
      expect(r13b.a).toBeCloseTo(0.8, 10);
      expect(r13b.b).toBeCloseTo(0.6, 10);
    }
    const r13c = q2_13Solve(1, 25, 10, 0.4, 0);
    expect(r13c.regime).toBe('critical');

    const r14 = q2_14Solve(0.5, 169, 5, 0, 2.4);
    expect(r14.zeta).toBeCloseTo(5 / 13, 10);
    expect(r14.wd).toBeCloseTo(24, 10);
    expect(r14.b).toBeCloseTo(0.1, 10);

    expect(q2_15Solve(1, 1, 1).zeta).toBeCloseTo(2 / Math.sqrt(5), 10);
    expect(q2_16Solve(1, 1, 0, 1).wn).toBeCloseTo(2, 10);
    expect(q2_17Solve(2, 40, 1, 2, 9.8).kCritical).toBeCloseTo(39.2, 10);
  });
});

describe('第3章 計算検算（強制振動・任意外力・振動伝達）', () => {
  it('問3-2〜問5-2 の代表数値検算', () => {
    expect(q3_2_3MaxDamping(10, 4000, 40, 4 / 5)).toBeCloseTo(400, 8);

    const s4 = q3_4Summary(1, 100, 10, 3);
    expect(s4.omegaN).toBeCloseTo(10, 10);
    expect(s4.zeta).toBeCloseTo(0.5, 10);
    expect(s4.omegaD).toBeCloseTo(5 * Math.sqrt(3), 10);
    expect(s4.omegaR).toBeCloseTo(5 * Math.sqrt(2), 10);
    expect(s4.xMax).toBeCloseTo(Math.sqrt(3) / 50, 10);

    expect(q3_6_3ResonanceOmega(3, 500)).toBeCloseTo(12.91, 1);
    expect(q3_6_4MaxDamping(3, 500, 20, 1 / 3)).toBeCloseTo(15.65, 1);
    expect(q3_6_5CheckRatio(10, 4000, 10000, 40)).toBeLessThan(0.5);
    expect(q3_6_5TwoDamperSubstitutionBound(10, 4000, 40, 4 / 5)).toBeCloseTo(200, 8);

    const s7 = q3_7Check(1, 0.5, 0.1, 1, 1 / (10 * Math.sqrt(7)));
    expect(s7.k).toBeCloseTo(3, 8);
    expect(s7.omegaR).toBeCloseTo(Math.sqrt(1.5), 8);

    const s8 = q3_8Check(1, 6, 4, 2);
    expect(s8.k).toBeCloseTo(48, 8);
    expect(s8.c).toBeCloseTo(2 * Math.sqrt(3), 8);

    const s42u = q4_2_2UnderdampedParams(4, 169, 20, 12);
    expect(s42u.omegaD).toBeCloseTo(6, 10);
    expect(s42u.b).toBeCloseTo(-0.5, 10);

    const s42o = q4_2_3OverdampedParams(2, 72, 26, 12);
    expect(s42o.lambda1).toBeCloseTo(-9, 10);
    expect(s42o.lambda2).toBeCloseTo(-4, 10);
    expect(s42o.A).toBeCloseTo(1.2, 10);

    const s43 = q4_3Identify(2.0, 0.95);
    expect(s43.zeta).toBeCloseTo(0.0082, 3);
    expect(s43.omegaN).toBeCloseTo(Math.PI, 3);

    expect(q5_2TransmittedForceAmplitude(2, 100, 10, 0.1, 5)).toBeCloseTo(
      (10 * 100 * 0.1 * 5) / Math.sqrt((100 - 2 * 25) ** 2 + (10 * 5) ** 2),
      10
    );
  });
});

describe('第4章 計算検算（回転体・2面修正）', () => {
  it('問2-3, 2-5, 2-6(4), 2-7, 2-8, 2-9, 2-10', () => {
    const r3 = q2_3Whirling();
    expect(r3.k).toBeCloseTo(4e4, 6);
    expect(r3.omegaC).toBeCloseTo(140.028, 2);
    expect(r3.radiusS * 1000).toBeCloseTo(5.42, 1);

    const r5 = q2_5Whirling();
    expect(r5.omegaN).toBeCloseTo(275.7, 0);
    expect(r5.stiffnessK).toBeCloseTo(1.53e5, -3);

    const r6 = q2_6BallWhirling();
    expect(r6.kHigh).toBeCloseTo(400, 8);
    expect(r6.r2).toBeCloseTo(0.005, 8);

    const r7 = q2_7TwoPlane();
    expect(r7.rA).toBeCloseTo(0.0335, 3);
    expect(r7.rB).toBeCloseTo(0.0461, 3);
    expect(r7.thetaBDeg).toBeCloseTo(-42.5, 0);

    const r8 = q2_8TwoPlane();
    expect(r8.rA).toBeCloseTo(0.0843, 3);
    expect(r8.rB).toBeCloseTo(0.0625, 4);
    expect(r8.thetaBDeg).toBeCloseTo(-53.1, 1);

    const r9 = q2_9Balancing();
    expect(r9.omega2).toBeCloseTo(3.0, 8);
    expect(r9.m1_g).toBeCloseTo(5.0, 8);
    expect(r9.m2_g).toBeCloseTo(2.5, 8);

    const r10 = q2_10Balancing();
    expect(r10.omega2).toBeCloseTo(20 / 3, 8);
    expect(r10.r1_mm).toBeCloseTo(25 / 6, 8);
    expect(r10.r2_mm).toBeCloseTo(3.75, 8);
  });
});

describe('第5章 計算検算（2自由度自由振動）', () => {
  it('問4-1〜4-4 が M a + K x = 0 および初期条件を厳密に満たす', () => {
    const cases = [
      { m: q4_1Matrices(), s: q4_1Solution(), w: [1, 2] },
      { m: q4_2Matrices(), s: q4_2Solution(), w: [2, 6] },
      { m: q4_3Matrices(), s: q4_3Solution(), w: [1, 2] },
      { m: q4_4Matrices(), s: q4_4Solution(), w: [2, 3] },
    ];
    for (const c of cases) {
      expect(c.s.eigen.omega[0]).toBeCloseTo(c.w[0], 8);
      expect(c.s.eigen.omega[1]).toBeCloseTo(c.w[1], 8);
      const t0 = eval2DofResponse(c.s.response, 0);
      expect(t0.x[0]).toBeCloseTo(c.m.x0[0], 8);
      expect(t0.x[1]).toBeCloseTo(c.m.x0[1], 8);
      expect(t0.v[0]).toBeCloseTo(c.m.v0[0], 8);
      expect(t0.v[1]).toBeCloseTo(c.m.v0[1], 8);
      const t1 = eval2DofResponse(c.s.response, 0.73);
      const res = verify2DofEquation(c.m.M, c.m.K, t1.x, t1.a);
      expect(res[0]).toBeCloseTo(0, 8);
      expect(res[1]).toBeCloseTo(0, 8);
    }
  });

  it('問4-5・4-6 の検算', () => {
    const p5 = q4_5Response(2, 12, 1, 3, 0);
    expect(p5.x1).toBeCloseTo(0, 10);
    expect(p5.x2).toBeCloseTo(1, 10);
    const p6 = q4_6NaturalFrequencies(1, 2, 3);
    expect(p6.omega1).toBe(0);
    expect(p6.omega2).toBeCloseTo(Math.sqrt(3), 10);
  });
});

describe('第6章 計算検算（2自由度強制振動・動吸振器）', () => {
  it('問5-7〜5-10・問6-1 の厳密検算', () => {
    const c7 = checkQ5_7();
    expect(c7.eigen.naturalFrequencies[0]).toBeCloseTo(5, 8);
    expect(c7.eigen.naturalFrequencies[1]).toBeCloseTo(8, 8);
    expect(c7.antiResonance.x1Omega).toBeNull();
    expect(c7.antiResonance.x2Omega).toBeCloseTo(7, 8);

    const c8 = checkQ5_8();
    expect(c8.eigen.naturalFrequencies[0]).toBeCloseTo(3, 8);
    expect(c8.eigen.naturalFrequencies[1]).toBeCloseTo(4, 8);
    expect(c8.forced.amplitude[0]).toBeCloseTo(5, 8);
    expect(c8.forced.amplitude[1]).toBeCloseTo(9, 8);

    const c9 = checkQ5_9();
    expect(c9.eigen.naturalFrequencies[0]).toBeCloseTo(2.86, 2);
    expect(c9.eigen.naturalFrequencies[1]).toBeCloseTo(8.07, 2);
    expect(c9.antiResonance.x1Omega).toBeCloseTo(Math.sqrt(10), 8);
    expect(c9.antiResonance.x2Omega).toBeCloseTo(Math.sqrt(20 / 3), 8);

    const c10 = checkQ5_10();
    expect(c10.eigen.naturalFrequencies[0]).toBeCloseTo(2, 8);
    expect(c10.eigen.naturalFrequencies[1]).toBeCloseTo(5, 8);
    expect(c10.forced.amplitude[0]).toBeCloseTo(3, 8);
    expect(c10.forced.amplitude[1]).toBeCloseTo(1, 8);

    const c61 = checkQ6_1();
    expect(c61.massRatio).toBeCloseTo(0.2, 10);
    expect(c61.optimalStiffness).toBeCloseTo(500, 8);
    expect(c61.optimalDamping).toBeCloseTo(50, 8);
  });
});

describe('全章データ 生テキスト数式混入チェック', () => {
  const chapters = [
    { name: 'chapter1.tsx', raw: chapter1Raw },
    { name: 'chapter2.tsx', raw: chapter2Raw },
    { name: 'chapter3.tsx', raw: chapter3Raw },
    { name: 'chapter4.tsx', raw: chapter4Raw },
    { name: 'chapter5.tsx', raw: chapter5Raw },
    { name: 'chapter6.tsx', raw: chapter6Raw },
    { name: 'chapter7.tsx', raw: chapter7Raw },
  ];

  for (const ch of chapters) {
    it(`${ch.name} に未変換の生テキスト数式（ドル記法）が残っていない`, () => {
      const matches = ch.raw.match(/\$(?!\{)[^$\n]+\$/g) ?? [];
      expect(matches).toEqual([]);
    });
  }
});
