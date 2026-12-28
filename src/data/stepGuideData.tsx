import type { ReactNode } from 'react';
import { MathTex } from '../components/common/MathTex';

export interface StepGuideStep {
  stepLabel: string;
  title: string;
  inputsAndRefs: ReactNode;
  formulas?: ReactNode;
  output: ReactNode;
  caution?: ReactNode;
}

export interface StepGuideMiniTable {
  title: string;
  caption?: string;
  headers: ReactNode[];
  rows: ReactNode[][];
}

export interface StepGuideField {
  id: string;
  circleNumber: string;
  shortLabel: string;
  title: string;
  badgeBgClass: string;
  borderClass: string;
  softBgClass: string;
  accentTextClass: string;
  applicableScenes: ReactNode;
  references: string[];
  symbolNote?: ReactNode;
  steps: StepGuideStep[];
  miniTables?: StepGuideMiniTable[];
}

/**
 * 機械力学 再現性ステップ解法まとめ（全6計算分野・完全版）
 * すべての数式は <MathTex /> で描画（生テキスト数式不使用）。
 */
export const STEP_GUIDE_FIELDS: StepGuideField[] = [
  {
    id: 'sg-1',
    circleNumber: '①',
    shortLabel: 'モデル化・立式',
    title: '力学モデル化・ラグランジュ方程式による立式',
    badgeBgClass: 'bg-navy-800',
    borderClass: 'border-navy-800',
    softBgClass: 'bg-slate-50',
    accentTextClass: 'text-navy-900',
    applicableScenes:
      'ばね・ダンパ・剛体（円板・円柱・棒など）が組み合わさった系の等価質量・等価剛性・運動方程式を求める問題。',
    references: ['26中間試験参考資料（事前版）', '講義 第1〜2回', '中間問題集 第1章'],
    symbolNote: (
      <>
        記号整理：一般化座標を <MathTex tex="q" />、運動エネルギを <MathTex tex="T" />、ポテンシャルエネルギを <MathTex tex="U" />、散逸エネルギを <MathTex tex="D" />、非保存一般化力を <MathTex tex="Q_{\mathrm{nc}}" /> とする。
      </>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '一般化座標の設定と拘束条件の整理',
        inputsAndRefs: (
          <>
            変位・回転角の正の向きを決め、転がり条件（<MathTex tex="x = \pm r\theta" />）やてこ比・ひも条件を使って各点の変位・速度を基準座標 <MathTex tex="q, \dot{q}" /> で表す。
          </>
        ),
        output: 'すべての質点・剛体・ばね・ダンパの変位および速度表現。',
        caution:
          '回転角の時計回り正／反時計回り正と並進変位の符号の整合を毎回確認する。微小角では sinθ ≈ θ を用いる。',
      },
      {
        stepLabel: 'STEP 2',
        title: 'T, U, D を構成して等価パラメータまたは運動方程式を得る',
        inputsAndRefs: (
          <>
            STEP 1 を <MathTex tex="T, U, D" /> へ代入し、<MathTex tex="L = T - U" /> をラグランジュ方程式へ入れる。
          </>
        ),
        formulas: (
          <MathTex
            tex="\frac{d}{dt}\left(\frac{\partial L}{\partial \dot{q}}\right) + \frac{\partial D}{\partial \dot{q}} - \frac{\partial L}{\partial q} = Q_{\mathrm{nc}}"
            display
          />
        ),
        output: '等価質量・等価剛性・等価減衰係数、および運動方程式。',
        caution:
          '円板・円柱の並進エネルギと回転エネルギの足し忘れ、および摩擦ダンパ（F₀ sgn ẋ）の向きミスに注意する。',
      },
    ],
    miniTables: [
      {
        title: '早見ミニ表①｜問題集記載の代表的な慣性モーメント',
        headers: ['対象', '回転軸の位置', '慣性モーメント'],
        rows: [
          ['円板・円柱（質量 M, 半径 R）', '重心周り', <MathTex tex="\frac{1}{2}MR^2" />],
          ['棒（質量 m, 長さ L）', '端点周り', <MathTex tex="\frac{1}{3}mL^2" />],
          ['質点（質量 m, 距離 l）', '支点周り', <MathTex tex="ml^2" />],
        ],
      },
    ],
  },
  {
    id: 'sg-2',
    circleNumber: '②',
    shortLabel: '1自由度自由振動',
    title: '1自由度系の自由振動・減衰比・対数減衰率',
    badgeBgClass: 'bg-blue-700',
    borderClass: 'border-blue-700',
    softBgClass: 'bg-blue-50/40',
    accentTextClass: 'text-blue-950',
    applicableScenes:
      '不減衰・減衰1自由度系の固有角振動数、減衰比、対数減衰率、初期値応答を求める問題。',
    references: ['26中間試験参考資料（事前版）', '講義 第5回', '中間問題集 第2章'],
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '固有角振動数と減衰比を算出して振動区分を判定',
        inputsAndRefs: (
          <>
            運動方程式 <MathTex tex="m\ddot{x} + c\dot{x} + kx = 0" /> の係数（等価質量・等価減衰・等価剛性）を読む。
          </>
        ),
        formulas: (
          <MathTex
            tex="\omega_n = \sqrt{\frac{k}{m}},\quad \zeta = \frac{c}{2\sqrt{mk}},\quad \omega_d = \omega_n\sqrt{1-\zeta^2}\;(\zeta<1)"
            display
          />
        ),
        output: (
          <>
            <MathTex tex="\omega_n, \zeta" /> と減衰区分（不減衰・不足減衰・臨界減衰・過減衰）。
          </>
        ),
        caution:
          'ピーク比が与えられた場合は対数減衰率 δ_log = ln(x_i / x_{i+1}) から ζ = δ_log / √(δ_log² + (2π)²) を求める。',
      },
      {
        stepLabel: 'STEP 2',
        title: '区分別の一般解へ初期条件を代入する',
        inputsAndRefs: (
          <>
            <MathTex tex="x(0)" /> および <MathTex tex="\dot{x}(0)" /> を一般解とその1階微分へ代入する。
          </>
        ),
        formulas: (
          <MathTex
            tex="0<\zeta<1:\; x = e^{-\zeta\omega_n t}(a\cos\omega_d t + b\sin\omega_d t)"
            display
          />
        ),
        output: (
          <>
            時刻 <MathTex tex="t" /> に対する変位応答 <MathTex tex="x(t)" />。
          </>
        ),
        caution:
          '臨界減衰 (ζ = 1) は (A + Bt)e^{-ω_n t}、過減衰 (ζ > 1) は Ae^{λ₁t} + Be^{λ₂t} を用いる。',
      },
    ],
  },
  {
    id: 'sg-3',
    circleNumber: '③',
    shortLabel: '1自由度強制・伝達',
    title: '1自由度系の強制振動・任意外力・振動伝達',
    badgeBgClass: 'bg-teal-700',
    borderClass: 'border-teal-700',
    softBgClass: 'bg-teal-50/40',
    accentTextClass: 'text-teal-950',
    applicableScenes:
      '調和外力・強制変位による定常振幅と位相遅れ、共振ピーク、衝撃・任意波形応答、振動力の伝達率を求める問題。',
    references: ['26中間試験参考資料（事前版）', '講義 第6・8回', '中間問題集 第3〜5章'],
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '外力・強制変位を右辺の等価加振力へ変換',
        inputsAndRefs: (
          <>
            ばね経由の強制変位なら <MathTex tex="P_0 = kh" />、ダンパ経由なら <MathTex tex="P_0 = ch\omega" /> として運動方程式を標準形に整える。
          </>
        ),
        formulas: (
          <MathTex
            tex="\frac{|x_f|}{x_{\mathrm{st}}} = \frac{1}{\sqrt{(1-\eta^2)^2 + (2\zeta\eta)^2}},\qquad \tan\phi = \frac{2\zeta\eta}{1-\eta^2}"
            display
          />
        ),
        output: '定常変位振幅・位相遅れ・振幅最大となる角振動数。',
        caution:
          '不減衰・減衰調和外力での最大振幅点は ω = ω_n√(1 − 2ζ²) であり、ω_d = ω_n√(1 − ζ²) とは異なる。',
      },
      {
        stepLabel: 'STEP 2',
        title: '任意外力（力積・波形）と振動伝達率の計算',
        inputsAndRefs: (
          <>
            衝撃力（力積 <MathTex tex="D" />）は初期速度 <MathTex tex="\dot{x}(0) = \pm D/m" /> へ変換。一般の外力 <MathTex tex="R(t)" /> はデュアメル積分へ代入。
          </>
        ),
        formulas: (
          <MathTex
            tex="T_f = \sqrt{\frac{1 + (2\zeta\eta)^2}{(1-\eta^2)^2 + (2\zeta\eta)^2}}"
            display
          />
        ),
        output: (
          <>
            過渡・任意外力応答 <MathTex tex="x(t)" />、または振動伝達力・伝達率 <MathTex tex="T_f" />。
          </>
        ),
        caution:
          '防振（伝達率 T_f < 1）となる条件は η > √2。ダンパの個数が2個の系では合計減衰係数 2c を使う。',
      },
    ],
  },
  {
    id: 'sg-4',
    circleNumber: '④',
    shortLabel: '回転体・2面修正',
    title: '回転軸のふれまわり振動・危険速度・動つり合わせ',
    badgeBgClass: 'bg-amber-700',
    borderClass: 'border-amber-700',
    softBgClass: 'bg-amber-50/40',
    accentTextClass: 'text-amber-950',
    applicableScenes:
      '静たわみ・偏心質量からの危険速度とふれまわり半径の算出、および2面修正による静・偶不つり合い除去問題。',
    references: ['26B期末試験参考資料（事前公開版）', '講義 第9回', '期末問題集 第2章'],
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '軸剛性・重心偏心 r・危険速度を求める',
        inputsAndRefs: (
          <>
            静たわみ <MathTex tex="\delta" /> と質量 <MathTex tex="M" />、偏心質量 <MathTex tex="m" />・距離 <MathTex tex="h" /> から剛性と偏心距離を算出。
          </>
        ),
        formulas: (
          <MathTex
            tex="k = \frac{Mg}{\delta},\qquad \omega_n = \sqrt{\frac{k}{M_{\text{総}}}},\qquad r = \frac{mh}{M+m}"
            display
          />
        ),
        output: '危険速度・軸中心 S と重心 G のふれまわり半径。',
        caution:
          '複数円板ではダンカレー公式 1/Ω² = 1/ω₀² + Σ(1/ω_i²) またはレーリー法 Ω = √(gΣM_i y_i / ΣM_i y_i²) を用いる。',
      },
      {
        stepLabel: 'STEP 2',
        title: '2面修正で静・偶不つり合いを同時に解消する',
        inputsAndRefs: (
          <>
            修正面 A・B それぞれ周りのモーメントのつり合いを <MathTex tex="(x, y)" /> 成分（<MathTex tex="\cos\theta, \sin\theta" />）に分けて立式。
          </>
        ),
        formulas: (
          <MathTex
            tex="\frac{b\mathbf{M}_1 + d\mathbf{M}_2}{l} = -\mathbf{U}_{R_1},\qquad \frac{a\mathbf{M}_1 + c\mathbf{M}_2}{l} = -\mathbf{U}_{R_2}"
            display
          />
        ),
        output: (
          <>
            修正半径 <MathTex tex="r_A, r_B" /> と角度 <MathTex tex="\theta_A, \theta_B" />（負角と 360° 補角の両表記に注意）。
          </>
        ),
        caution:
          '逆正接 atan2 を使って象限（cos, sin の符号）を必ず検算する。',
      },
    ],
  },
  {
    id: 'sg-5',
    circleNumber: '⑤',
    shortLabel: '2自由度自由振動',
    title: '2自由度系の運動方程式・固有値・初期値問題',
    badgeBgClass: 'bg-purple-700',
    borderClass: 'border-purple-700',
    softBgClass: 'bg-purple-50/40',
    accentTextClass: 'text-purple-950',
    applicableScenes:
      '連成2自由度系の行列形式運動方程式、第1次・第2次固有角振動数、固有モードベクトル、初期値応答を求める問題。',
    references: ['26B期末試験参考資料（事前公開版）', '期末問題集 第3〜4章'],
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '行列方程式を立てて振動数方程式を解く',
        inputsAndRefs: (
          <>
            質量行列 <MathTex tex="\mathbf{M}" />・剛性行列 <MathTex tex="\mathbf{K}" /> を整理し、単振動解 <MathTex tex="\mathbf{x} = \mathbf{X}\sin(\lambda t + \phi)" /> を代入。
          </>
        ),
        formulas: (
          <MathTex
            tex="\det\!\left(\mathbf{K} - \lambda^2\mathbf{M}\right) = 0 \implies 0 \le \omega_1 < \omega_2"
            display
          />
        ),
        output: (
          <>
            第1次・第2次固有角振動数 <MathTex tex="\omega_1, \omega_2" />（小さい方から1次・2次）。
          </>
        ),
        caution:
          '行列式を展開した2次方程式の係数は、検算のため必ず元の固有値代入で確認する。',
      },
      {
        stepLabel: 'STEP 2',
        title: '固有モードベクトルと初期値応答を求める',
        inputsAndRefs: (
          <>
            <MathTex tex="\lambda^2 = \omega_1^2, \omega_2^2" /> を <MathTex tex="(\mathbf{K}-\lambda^2\mathbf{M})\mathbf{X}=\mathbf{0}" /> に代入して比を求め、モード重ね合わせ解へ初期条件を適用。
          </>
        ),
        formulas: (
          <MathTex
            tex="\mathbf{x}(t) = \alpha\begin{bmatrix}1\\r_1\end{bmatrix}\sin(\omega_1 t + \phi_1) + \beta\begin{bmatrix}1\\r_2\end{bmatrix}\sin(\omega_2 t + \phi_2)"
            display
          />
        ),
        output: '固有モードベクトルおよび初期条件を満たす変位応答。',
      },
    ],
  },
  {
    id: 'sg-6',
    circleNumber: '⑥',
    shortLabel: '2自由度強制・動吸振',
    title: '2自由度系の強制振動・反共振・動吸振器設計',
    badgeBgClass: 'bg-emerald-700',
    borderClass: 'border-emerald-700',
    softBgClass: 'bg-emerald-50/40',
    accentTextClass: 'text-emerald-950',
    applicableScenes:
      '共振曲線と反共振振動数の算出、2自由度調和外力の定常振幅、定点理論に基づく動吸振器の最適同調・最適減衰設計。',
    references: ['26B期末試験参考資料（事前公開版）', '講義 第14回', '期末問題集 第5〜6章'],
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '調和外力の定常振幅と反共振条件を求める',
        inputsAndRefs: (
          <>
            <MathTex tex="\mathbf{x} = \mathbf{X}\cos\omega t" /> を代入して逆行列（クラメルの公式）で <MathTex tex="X_1(\omega), X_2(\omega)" /> を解く。
          </>
        ),
        formulas: (
          <MathTex
            tex="\mathbf{X} = \left(\mathbf{K} - \omega^2\mathbf{M}\right)^{-1}\mathbf{F}_0"
            display
          />
        ),
        output: '強制振動振幅、および分子 = 0 となる反共振角振動数。',
        caution:
          '外力が複数質点に加わる場合は分子の符号・係数を必ず逆行列展開して確認する。',
      },
      {
        stepLabel: 'STEP 2',
        title: '定点理論で動吸振器の k と c を設計する',
        inputsAndRefs: (
          <>
            主系 <MathTex tex="(m_1, k_1)" /> と付加質量 <MathTex tex="m_2" /> から質量比 <MathTex tex="\mu = m_2/m_1" /> と <MathTex tex="\nu_1 = \sqrt{k_1/m_1}" /> を算出。
          </>
        ),
        formulas: (
          <MathTex
            tex="\nu_2 = \frac{\nu_1}{1+\mu},\quad k_2 = m_2\nu_2^2,\quad c_{\mathrm{opt}} = 2m_2\nu_1\sqrt{\frac{3\mu}{8(1+\mu)^3}}"
            display
          />
        ),
        output: '最適同調ばね定数 k と最適粘性減衰係数 c。',
      },
    ],
  },
];
