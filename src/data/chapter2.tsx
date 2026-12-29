import type { FlowchartStep, ProblemItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';
import {
  Diagram2_1,
  Diagram2_2,
  Diagram2_2Fbd,
  Diagram2_3,
  Diagram2_4,
  Diagram2_5,
  Diagram2_6,
  Diagram2_7,
  Diagram2_8,
  Diagram2_9,
  Diagram2_10,
  Diagram2_11,
  Diagram2_12,
  Diagram2_13,
  Diagram2_14,
  Diagram2_15,
  Diagram2_16,
  Diagram2_17,
  Diagram2_18,
} from '../components/diagrams/Chapter2Diagrams';

/**
 * 第2章 解法フロー（1自由度系の自由振動）
 * 準拠資料：2026年度 機械力学第5回補足資料、中間問題集 第2章、期末問題集 第1章、中間・期末試験参考資料（事前版）
 */
export const CH2_FLOWCHART_STEPS: FlowchartStep[] = [
  {
    stepNumber: 1,
    title: '運動方程式を標準形に整理する',
    description: (
      <>
        自由体図またはラグランジュ方程式（<MathTex tex="T, U, D" />）から運動方程式を導き、等価質量 <MathTex tex="\hat{m}" />・等価減衰係数 <MathTex tex="\hat{c}" />・等価剛性 <MathTex tex="\hat{k}" /> を読み取る。
      </>
    ),
    formulas: [
      {
        label: '標準形とパラメータ定義（第5回補足資料）',
        tex: '\\hat{m}\\ddot{x} + \\hat{c}\\dot{x} + \\hat{k}x = 0,\\quad \\omega_n = \\sqrt{\\frac{\\hat{k}}{\\hat{m}}},\\quad \\zeta = \\frac{\\hat{c}}{2\\sqrt{\\hat{m}\\hat{k}}}',
      },
    ],
    checkPoints: [
      '重力・定数項がある場合はつり合い位置からの変位へ置き換えて同次式にする。',
      '微小角近似 sinθ ≈ θ、1 - cosθ ≈ θ²/2 を適用するタイミングと安定条件（等価剛性 > 0）を確認する。',
    ],
    accentColor: 'navy',
  },
  {
    stepNumber: 2,
    title: '減衰比 ζ の大きさで振動形態を判定する',
    description: (
      <>
        不減衰（<MathTex tex="\zeta = 0" />）、不足減衰（<MathTex tex="0 < \zeta < 1" />）、臨界減衰（<MathTex tex="\zeta = 1" />）、過減衰（<MathTex tex="\zeta > 1" />）を判定し、事前配布資料の一般解を選ぶ。
      </>
    ),
    formulas: [
      {
        label: '不足減衰（0 < ζ < 1）',
        tex: 'x = e^{-\\zeta\\omega_n t}\\left(a\\cos\\omega_d t + b\\sin\\omega_d t\\right),\\quad \\omega_d = \\omega_n\\sqrt{1-\\zeta^2}',
      },
      {
        label: '臨界減衰（ζ = 1）と過減衰（ζ > 1）',
        tex: 'x = (A + Bt)e^{-\\omega_n t},\\qquad x = Ae^{\\lambda_1 t} + Be^{\\lambda_2 t}',
      },
    ],
    checkPoints: [
      '過減衰の特性根は λ₁, λ₂ = (-ĉ ± √(ĉ² - 4m̂k̂)) / (2m̂) でいずれも負の実数。',
      '第5回補足資料では ω_d の単位は rad/s（Hz と混同しない）。',
    ],
    accentColor: 'blue',
  },
  {
    stepNumber: 3,
    title: '対数減衰率から減衰比・減衰係数を逆算する',
    description: (
      <>
        自由振動波形の1周期ごとの振幅比が与えられた場合、対数減衰率 <MathTex tex="\delta" /> を計算して減衰比 <MathTex tex="\zeta" /> と減衰係数 <MathTex tex="c" /> を求める。
      </>
    ),
    formulas: [
      {
        label: '対数減衰率と減衰比（厳密式・微小減衰近似）',
        tex: '\\delta = \\ln\\frac{x_n}{x_{n+1}},\\quad \\zeta = \\frac{\\delta}{\\sqrt{\\delta^2 + (2\\pi)^2}} \\approx \\frac{\\delta}{2\\pi}',
      },
    ],
    checkPoints: [
      '振幅が大きく減衰する問題（問2-7など）は厳密式を使い、減衰が十分小さい問題（問2-11など）は近似式も使える。',
      '途中丸めによる誤差を避け、c や ω_d はなるべく未丸めの ζ で計算して最後に丸める。',
    ],
    accentColor: 'purple',
  },
  {
    stepNumber: 4,
    title: '初期条件を代入し、積分定数と物理的妥当性を確認する',
    description: (
      <>
        初期変位 <MathTex tex="x(0)" />・初期速度 <MathTex tex="\dot{x}(0)" /> を一般解とその時間微分に代入して連立方程式を解き、未定定数を決定する。
      </>
    ),
    checkPoints: [
      '積の微分（指数関数 × 三角関数、または (A+Bt) × 指数関数）の符号ミスを必ず確認する。',
      '得られた応答式に t = 0 を代入して x(0) と ẋ(0) の両方が初期条件に一致するか必ず検算する。',
    ],
    accentColor: 'emerald',
  },
];

/**
 * 第2章 演習問題全18問
 * ・q2-1〜q2-16：中間問題集 問2-1〜問2-16
 * ・q2-17：期末問題集 問1-1（倒立振子）
 * ・q2-18：期末問題集 問1-2（クッション落下）
 */
export const CH2_PROBLEMS: ProblemItem[] = [
  {
    id: 'q2-1',
    numberBadge: '中間 問2-1',
    title: '逆回転ローラ上の板の摩擦による単振動',
    typeTags: ['運動方程式', '動摩擦', '固有角振動数'],
    sourceNote: '中間問題集 問2-1（図2-1）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-1 に示すように、一定の角速度 <MathTex tex="\omega" /> で互いに逆向きに回転するローラを、軸間距離 <MathTex tex="2a" /> となるように水平かつ平行に配置し、その上に長さ <MathTex tex="L (>2a)" />、質量 <MathTex tex="M" /> の一様な幅の均質な板を置いた。ローラの角速度 <MathTex tex="\omega" /> は十分に高く、板とローラの間は常に滑っているものとして、以下の問いに答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            板の重心が2つローラの中心から右側に距離 <MathTex tex="x" /> だけずれているとき、板が左右のローラから受ける垂直抗力 <MathTex tex="F_1, F_2" /> を、<MathTex tex="M, g, a, x" /> を用いて表せ。
          </li>
          <li>
            板の重心に関する水平方向の運動方程式を求めよ。なお、板にはローラから受ける垂直抗力に比例した動摩擦力が働くものとし、板とローラの間の動摩擦係数を <MathTex tex="\mu" /> とする。
          </li>
          <li>この系の固有角振動数を求めよ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_1 />,
    diagramCaption: '図2-1：軸間距離 2a で互いに逆回転する2本のローラと均質な板 M',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 鉛直方向の力とモーメントのつり合いから垂直抗力を求める',
        color: 'navy',
        content: (
          <>
            <p>
              左ローラからの垂直抗力を <MathTex tex="F_1" />、右ローラからの垂直抗力を <MathTex tex="F_2" /> とすると、鉛直方向の力のつり合いと重心 G 周りのモーメントのつり合いは次式となる。
            </p>
            <MathTex
              tex="F_1 + F_2 = Mg,\qquad (a + x)F_1 = (a - x)F_2"
              display
            />
            <p>
              連立して解くと、<MathTex tex="F_1, F_2" /> が求まる。
            </p>
            <MathTex
              tex="F_1 = \frac{a - x}{2a}Mg,\qquad F_2 = \frac{a + x}{2a}Mg"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 水平方向の運動方程式を立てる',
        color: 'blue',
        content: (
          <>
            <p>
              左ローラは板を右向き（<MathTex tex="+\mu F_1" />）、右ローラは板を左向き（<MathTex tex="-\mu F_2" />）に押す。したがって運動方程式は、
            </p>
            <MathTex
              tex="M\ddot{x} = \mu F_1 - \mu F_2 = \mu\left(\frac{a - x}{2a} - \frac{a + x}{2a}\right)Mg = -\frac{\mu Mg}{a}x"
              display
            />
            <MathTex tex="\ddot{x} + \frac{\mu g}{a}x = 0" display />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 固有角振動数 ω_n を読み取る',
        color: 'emerald',
        content: (
          <p>
            標準形 <MathTex tex="\ddot{x} + \omega_n^2 x = 0" />（等価質量 <MathTex tex="1" />、等価剛性 <MathTex tex="\mu g/a" />）と比較すると、<MathTex tex="\omega_n = \sqrt{\mu g/a}" /> が得られる。
          </p>
        ),
        warningBox: {
          title: '配布解答集 p.4 の軽微な表記揺れ',
          content: (
            <>
              配布解答集では「(3)(3)1自由度振動系であるので〜固有振動数 <MathTex tex="\omega_n" />」と番号重複および「固有振動数」表記になっていますが、物理的には<strong>固有角振動数</strong> <MathTex tex="\omega_n" />（単位：rad/s）です。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="F_1 = \dfrac{a - x}{2a}Mg,\quad F_2 = \dfrac{a + x}{2a}Mg" />
        </div>
        <div>
          (2) <MathTex tex="\ddot{x} + \dfrac{\mu g}{a}x = 0" />
        </div>
        <div>
          (3) <MathTex tex="\omega_n = \sqrt{\dfrac{\mu g}{a}}" />
        </div>
      </div>
    ),
  },
  {
    id: 'q2-2',
    numberBadge: '中間 問2-2',
    title: '滑車経由の鉛直ばねと縁ばねを持つ転がり円板',
    typeTags: ['FBD', '等価質量', '等価剛性', 'ラグランジュ'],
    sourceNote: '中間問題集 問2-2（図2-2）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-2 のように、半径 <MathTex tex="r" />、質量 <MathTex tex="m" /> の円板の中心を滑車を介してばね定数 <MathTex tex="k" /> のばねで床と接続し、また、円板の縁と壁をばね定数 <MathTex tex="2k" /> のばねで接続した。円板の慣性モーメントは <MathTex tex="mr^2/2" /> とし、以下の問に答えよ。なお、円板は床に対して滑ることなく転がるものとする。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            床から円板に働く摩擦力を <MathTex tex="F" /> とし、円板に働くすべての力やモーメントをフリーボディ・ダイヤグラムにより図示せよ。
          </li>
          <li>
            この系の <MathTex tex="x" /> 方向に関する等価質量を求めよ。
          </li>
          <li>
            この系の <MathTex tex="x" /> 方向に関する等価剛性を求めよ。
          </li>
          <li>
            この系のラグランジアンを <MathTex tex="m, k, x" /> を用いて示せ。
          </li>
          <li>
            この系の <MathTex tex="x" /> 方向に関する運動方程式を求めよ。
          </li>
          <li>この系の固有角振動数はいくらか。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_2 />,
    diagramCaption: '図2-2：縁ばね 2k と滑車経由ばね k に接続された転がり円板',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) フリーボディ・ダイヤグラムの作図',
        color: 'navy',
        content: (
          <p>
            円板が右向きに <MathTex tex="x" />、時計回りに <MathTex tex="\theta" /> 変位した瞬間を考える。上端には左向き復元力 <MathTex tex="2k(x + r\theta)" />、中心には右向き復元力 <MathTex tex="kx" />（※図2-2のように滑車側が縮む／伸びる配置）、接地点に摩擦力 <MathTex tex="F" />、ダランベールの原理による慣性力 <MathTex tex="m\ddot{x}" />（左向き）および慣性モーメント <MathTex tex="I\ddot{\theta}" />（反時計回り）を図示する。
          </p>
        ),
        warningBox: {
          title: 'FBD の力の向きについて（配布解答集 p.4 準拠）',
          content: (
            <>
              中心のばね力 <MathTex tex="kx" /> は、物理的には変位 <MathTex tex="x" /> と逆向き（左向き復元力）ですが、配布解答集 p.4 の図では右向き矢印として表記されています。試験で厳密に問われる場合は、ばねが縮む／伸びる向きを確認して復元力が変位と逆向きに働くよう注意してください。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 等価質量と (3) 等価剛性をエネルギ法で求める',
        color: 'blue',
        content: (
          <>
            <p>
              滑らずに転がる条件は <MathTex tex="x = r\theta" />。運動エネルギ <MathTex tex="T" /> とポテンシャルエネルギ <MathTex tex="U" /> は次式となる。
            </p>
            <MathTex
              tex="T = \frac{1}{2}m\dot{x}^2 + \frac{1}{2}\left(\frac{mr^2}{2}\right)\dot{\theta}^2 = \frac{1}{2}\left(\frac{3m}{2}\right)\dot{x}^2"
              display
            />
            <MathTex
              tex="U = \frac{1}{2}(2k)(x + r\theta)^2 + \frac{1}{2}kx^2 = \frac{1}{2}(2k)(2x)^2 + \frac{1}{2}kx^2 = \frac{1}{2}(9k)x^2"
              display
            />
          </>
        ),
        warningBox: {
          title: '配布解答集 p.4 (3) の誤記',
          content: (
            <>
              配布解答集 (3) の冒頭文に「この系の<strong>運動エネルギ <MathTex tex="T" /></strong> を考えると」とありますが、直後の式は <MathTex tex="U" /> であり、正しくは「<strong>ポテンシャルエネルギ <MathTex tex="U" /></strong>」の誤記です。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 3',
        title: '(4) ラグランジアン・(5) 運動方程式・(6) 固有角振動数',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="L = T - U = \frac{1}{2}\left(\frac{3m}{2}\right)\dot{x}^2 - \frac{1}{2}(9k)x^2"
              display
            />
            <p>
              ラグランジュ方程式より運動方程式は <MathTex tex="\dfrac{3m}{2}\ddot{x} + 9kx = 0" />。したがって固有角振動数は、
            </p>
            <MathTex
              tex="\omega_n = \sqrt{\frac{9k}{\frac{3m}{2}}} = \sqrt{\frac{6k}{m}}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-3 text-sm sm:text-base">
        <div>
          <p className="font-semibold text-navy-900 mb-1.5">(1) フリーボディ・ダイヤグラム：</p>
          <div className="bg-white rounded-xl p-2 border border-emerald-200">
            <Diagram2_2Fbd />
          </div>
        </div>
        <div>
          (2) 等価質量：<MathTex tex="\dfrac{3m}{2}" />
        </div>
        <div>
          (3) 等価剛性：<MathTex tex="9k" />
        </div>
        <div>
          (4) ラグランジアン：<MathTex tex="L = \dfrac{1}{2}\left(\dfrac{3m}{2}\right)\dot{x}^2 - \dfrac{1}{2}(9k)x^2" />
        </div>
        <div>
          (5) 運動方程式：<MathTex tex="\dfrac{3m}{2}\ddot{x} + 9kx = 0" />
        </div>
        <div>
          (6) 固有角振動数：<MathTex tex="\omega_n = \sqrt{\dfrac{6k}{m}}" />
        </div>
      </div>
    ),
  },
  {
    id: 'q2-3',
    numberBadge: '中間 問2-3',
    title: 'ばねで支えた半球容器付き鉛直棒の安定条件と固有角振動数',
    typeTags: ['安定条件', 'ラグランジュ', '微小近似'],
    sourceNote: '中間問題集 問2-3（図2-3）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-3 のように、半径 <MathTex tex="r" /> の半球状の容器に鉛直に長さ <MathTex tex="2l" /> の棒が取り付けられた物体が水平な床に置かれている。物体の質量は <MathTex tex="m" />、慣性モーメントは <MathTex tex="I" /> であり、物体の重心は床から高さ <MathTex tex="l" /> の位置に存在する。棒の上端はばね定数 <MathTex tex="k" /> のばねで壁と接続されている。物体の回転角を <MathTex tex="\theta" /> として以下の問に答えよ。なお、半球状の容器は床に対して滑ることなく転がるものとし、物体の回転角 <MathTex tex="\theta" /> は微小であると考えて構わない。また、重力加速度は <MathTex tex="g" /> とせよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の運動エネルギを示せ。</li>
          <li>この系のポテンシャルエネルギを示せ。</li>
          <li>この系の運動方程式を導出せよ。</li>
          <li>
            棒が倒れずに安定に存在するための半径 <MathTex tex="r" /> の条件を求めよ。
          </li>
          <li>(4) の条件を満たすとき、この系の固有角振動数はいくらか。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_3 />,
    diagramCaption: '図2-3：半球容器（半径 r）＋鉛直棒（長さ 2l）＋上端ばね k',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 重心変位と運動エネルギ T',
        color: 'navy',
        content: (
          <>
            <p>
              反時計回り回転を正として <MathTex tex="\theta" /> とすると、曲率中心は左へ <MathTex tex="r\theta" /> 移動する。重心は曲率中心から高さ <MathTex tex="l - r" /> にあるため、重心の水平右向き変位 <MathTex tex="x" /> は微小角近似のもとで、
            </p>
            <MathTex
              tex="x = -r\theta - (l - r)\sin\theta \approx -l\theta"
              display
            />
            <MathTex
              tex="T = \frac{1}{2}m\dot{x}^2 + \frac{1}{2}I\dot{\theta}^2 = \frac{1}{2}(ml^2 + I)\dot{\theta}^2"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 棒先端の変位とポテンシャルエネルギ U',
        color: 'blue',
        content: (
          <>
            <p>
              棒の上端は曲率中心から高さ <MathTex tex="2l - r" /> にあるため、その水平右向き変位 <MathTex tex="x_t" /> は次式となる。
            </p>
            <MathTex
              tex="x_t = -r\theta - (2l - r)\sin\theta \approx -2l\theta"
              display
            />
            <p>
              重心の鉛直低下量は <MathTex tex="(l - r)(1 - \cos\theta)" /> であるから、ポテンシャルエネルギ <MathTex tex="U" /> は、
            </p>
            <MathTex
              tex="U = \frac{1}{2}k(2l\theta)^2 - mg(l - r)(1 - \cos\theta)"
              display
            />
          </>
        ),
        warningBox: {
          title: '配布解答集 p.5 (2) の符号誤記',
          content: (
            <>
              配布解答集 p.5 の途中式には <MathTex tex="x_t = -r\theta + (2l-r)\sin\theta \approx -2l\theta" /> とありますが、第2項の符号は正しくはマイナス（<MathTex tex="-r\theta - (2l-r)\sin\theta \approx -2l\theta" />）です。最終的な <MathTex tex="U" /> の式は正確です。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 運動方程式・(4) 安定条件・(5) 固有角振動数',
        color: 'emerald',
        content: (
          <>
            <p>ラグランジュ方程式より運動方程式を立て、<MathTex tex="\sin\theta \approx \theta" /> を適用する。</p>
            <MathTex
              tex="(ml^2 + I)\ddot{\theta} + 4l^2 k\theta - mg(l - r)\sin\theta = 0 \implies (ml^2 + I)\ddot{\theta} + \{4l^2 k - mg(l - r)\}\theta = 0"
              display
            />
            <p>
              倒れずに安定に振動する条件は、等価剛性が正（<MathTex tex="4l^2 k - mg(l - r) > 0" />）であることなので、
            </p>
            <MathTex tex="r > l - \frac{4l^2 k}{mg}" display />
            <p>
              ※配布解答集 p.5 (4) の「等価剛性が<strong>静</strong>であれば」は「<strong>正</strong>であれば」の誤字。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="T = \dfrac{1}{2}(ml^2 + I)\dot{\theta}^2" />
        </div>
        <div>
          (2) <MathTex tex="U = \dfrac{1}{2}k(2l\theta)^2 - mg(l - r)(1 - \cos\theta)" />
        </div>
        <div>
          (3) <MathTex tex="(ml^2 + I)\ddot{\theta} + \{4l^2 k - mg(l - r)\}\theta = 0" />
        </div>
        <div>
          (4) <MathTex tex="r > l - \dfrac{4l^2 k}{mg}" />
        </div>
        <div>
          (5) <MathTex tex="\omega_n = \sqrt{\dfrac{4l^2 k - mg(l - r)}{ml^2 + I}}" />
        </div>
      </div>
    ),
  },
  {
    id: 'q2-4',
    numberBadge: '中間 問2-4',
    title: '斜面上を滑らずに転がるばね付き円柱の振動',
    typeTags: ['斜面転がり', 'ラグランジュ', '等価剛性'],
    sourceNote: '中間問題集 問2-4（図2-4）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-4 のように、水平に対して角 <MathTex tex="\alpha" /> の傾斜を持つ斜面に半径 <MathTex tex="r" />、質量 <MathTex tex="m" /> の円柱を置き、円柱の周上の点と壁を糸とばねを介してつないだ。ばねが自然長である状態に対する円柱の回転角を <MathTex tex="\theta" /> とし、以下の問に答えよ。ただし、円柱と斜面の間にすべりは生じないものとし、糸はたるむことがないものとする。また、円柱の慣性モーメントは <MathTex tex="mr^2/2" /> で与えられる。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の運動エネルギを示せ。</li>
          <li>この系のポテンシャルエネルギを示せ。</li>
          <li>
            この系の <MathTex tex="\theta" /> に関する等価剛性を求めよ。
          </li>
          <li>この系の運動方程式を導出せよ。</li>
          <li>この系の固有角振動数はいくらか。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_4 />,
    diagramCaption: '図2-4：傾斜角 α の斜面上を滑らずに転がる円柱と糸・ばね k',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 拘束条件と運動エネルギ T',
        color: 'navy',
        content: (
          <>
            <p>
              円柱中心の斜面に平行な変位 <MathTex tex="x" /> を斜面下向き正、回転角 <MathTex tex="\theta" /> を反時計回り正とすると、滑らずに転がる条件より <MathTex tex="x = -r\theta" />。したがって運動エネルギ <MathTex tex="T" /> は、
            </p>
            <MathTex
              tex="T = \frac{1}{2}m\dot{x}^2 + \frac{1}{2}\left(\frac{1}{2}mr^2\right)\dot{\theta}^2 = \frac{1}{2}\left(\frac{3}{2}mr^2\right)\dot{\theta}^2"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) ポテンシャルエネルギ U と (3) 等価剛性',
        color: 'blue',
        content: (
          <>
            <p>
              円柱上端の斜面下向き変位は <MathTex tex="x - r\theta = -2r\theta" /> なので、弾性エネルギは <MathTex tex="\frac{1}{2}k(x - r\theta)^2 = \frac{1}{2}(4kr^2)\theta^2" />。また重力の位置エネルギは <MathTex tex="-mgx\sin\alpha = mgr\theta\sin\alpha" /> となる。
            </p>
            <MathTex
              tex="U = \frac{1}{2}(4kr^2)\theta^2 + mgr\theta\sin\alpha"
              display
            />
            <p>
              弾性エネルギの2次係数より、<MathTex tex="\theta" /> に関する等価剛性は <MathTex tex="4kr^2" />。
            </p>
          </>
        ),
        warningBox: {
          title: '配布解答集 p.5 (2) の指数脱字',
          content: (
            <>
              配布解答集 p.5 の (2) 右辺は <MathTex tex="\frac{1}{2}4kr^2\theta + mgr\theta\sin\alpha" /> と <MathTex tex="\theta" /> の2乗が抜けていますが、正しくは <MathTex tex="\frac{1}{2}4kr^2\theta^2 + mgr\theta\sin\alpha" /> です（(3)(4) では2乗として正しく計算されています）。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 3',
        title: '(4) 運動方程式と (5) 固有角振動数',
        color: 'emerald',
        content: (
          <>
            <p>ラグランジュ方程式より運動方程式が得られる（定数項は静的つり合い位置をずらすだけで固有角振動数には影響しない）。</p>
            <MathTex
              tex="\frac{3}{2}mr^2\ddot{\theta} + 4kr^2\theta = -mgr\sin\alpha"
              display
            />
            <MathTex
              tex="\omega_n = \sqrt{\frac{4kr^2}{\frac{3}{2}mr^2}} = \sqrt{\frac{8k}{3m}}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="T = \dfrac{1}{2}\left(\dfrac{3}{2}mr^2\right)\dot{\theta}^2" />
        </div>
        <div>
          (2) <MathTex tex="U = \dfrac{1}{2}(4kr^2)\theta^2 + mgr\theta\sin\alpha" />
        </div>
        <div>
          (3) 等価剛性：<MathTex tex="4kr^2" />
        </div>
        <div>
          (4) <MathTex tex="\dfrac{3}{2}mr^2\ddot{\theta} + 4kr^2\theta = -mgr\sin\alpha" />
        </div>
        <div>
          (5) <MathTex tex="\omega_n = \sqrt{\dfrac{8k}{3m}}" />
        </div>
      </div>
    ),
  },
  {
    id: 'q2-5',
    numberBadge: '中間 問2-5',
    title: '転がり円板 A と滑車吊り下げおもり B の固有角振動数',
    typeTags: ['等価剛性', '等価質量', '固有角振動数'],
    sourceNote: '中間問題集 問2-5（図2-5）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-5 のように、半径 <MathTex tex="r" />、質量 <MathTex tex="m" /> の円板 A の中心と質量 <MathTex tex="2m" /> の物体 B を糸で滑車を介して接続し、また、円板の縁と壁をばね定数 <MathTex tex="k" /> のばねで接続した。物体 B の鉛直方向の変位を下向きを正として <MathTex tex="x" /> とし、以下の問に答えよ。なお、円板の慣性モーメントは <MathTex tex="mr^2/2" />、重力加速度は <MathTex tex="g" /> とし、糸の質量は無視できるものとする。また、糸はたるむことがないものとし、円板は床に対して滑ることなく転がるものとする。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            この系の <MathTex tex="x" /> に関する等価剛性を求めよ。
          </li>
          <li>
            この系の <MathTex tex="x" /> に関する等価質量を求めよ。
          </li>
          <li>この系の固有角振動数を求めよ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_5 />,
    diagramCaption: '図2-5：縁ばね k・転がり円板（m, r）・おもり 2m の連成系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 拘束条件と等価剛性 k̂',
        color: 'navy',
        content: (
          <>
            <p>
              おもり B が下向きに <MathTex tex="x" /> 動くと、円板中心も右へ <MathTex tex="x" /> 動く。滑らずに転がる条件（時計回り正）より <MathTex tex="x = r\theta" /> であるから、ばね接続点（円板上端）の伸びは <MathTex tex="x + r\theta = 2x" />。
            </p>
            <MathTex
              tex="U = \frac{1}{2}k(2x)^2 = \frac{1}{2}(4k)x^2 \implies \hat{k} = 4k"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 運動エネルギと等価質量 m̂',
        color: 'blue',
        content: (
          <>
            <p>
              円板の並進・回転エネルギとおもり B（質量 <MathTex tex="2m" />）の並進エネルギを合計する。
            </p>
            <MathTex
              tex="T = \frac{1}{2}m\dot{x}^2 + \frac{1}{2}\left(\frac{1}{2}mr^2\right)\dot{\theta}^2 + \frac{1}{2}(2m)\dot{x}^2 = \frac{1}{2}\left(\frac{7}{2}m\right)\dot{x}^2 \implies \hat{m} = \frac{7}{2}m"
              display
            />
          </>
        ),
        warningBox: {
          title: '配布解答集 p.6 (2) の誤記2点',
          content: (
            <>
              配布解答集 p.6 (2) では、文中に「等価<strong>剛性</strong> <MathTex tex="\hat{m}" /> は」と誤記されています（正しくは「等価<strong>質量</strong> <MathTex tex="\hat{m}" />」）。また <MathTex tex="T" /> の式中で速度のドットが抜け <MathTex tex="x^2, \theta^2" /> 表記になっていますが、正しくは <MathTex tex="\dot{x}^2, \dot{\theta}^2" /> です。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 固有角振動数 ω_n',
        color: 'emerald',
        content: (
          <MathTex
            tex="\omega_n = \sqrt{\frac{\hat{k}}{\hat{m}}} = \sqrt{\frac{4k}{\frac{7}{2}m}} = 2\sqrt{\frac{2k}{7m}}"
            display
          />
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="\hat{k} = 4k" />
        </div>
        <div>
          (2) <MathTex tex="\hat{m} = \dfrac{7}{2}m" />
        </div>
        <div>
          (3) <MathTex tex="\omega_n = 2\sqrt{\dfrac{2k}{7m}}\;\left(= \sqrt{\dfrac{8k}{7m}}\right)" />
        </div>
      </div>
    ),
  },
  {
    id: 'q2-6',
    numberBadge: '中間 問2-6',
    title: 'L字型アーム先端の2質量とばね系の固有角振動数',
    typeTags: ['等価剛性', '等価質量', '微小回転'],
    sourceNote: '中間問題集 問2-6（図2-6）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-6 のように、回転ジョイントによって壁に取り付けられた L字型のアームの先端（回転ジョイントからの距離 <MathTex tex="a" /> および <MathTex tex="b" />）に質量 <MathTex tex="m" /> のおもりがそれぞれ取り付けられている。アームは回転ジョイントから <MathTex tex="r" /> の位置でばね（ばね定数 <MathTex tex="k" />）により床と接続されている。アームの質量は無視でき、回転角は微小であるものとして以下の問いに答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            この系の <MathTex tex="x" /> に関する等価剛性を求めよ。
          </li>
          <li>
            この系の <MathTex tex="x" /> に関する等価質量を求めよ。
          </li>
          <li>この系の固有角振動数を求めよ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_6 />,
    diagramCaption: '図2-6：L字型アーム（距離 a, b）に質量 m×2、距離 r にばね k',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 拘束条件と等価剛性 k̂',
        color: 'navy',
        content: (
          <>
            <p>
              アームの回転角を時計回り正として <MathTex tex="\theta" /> とすると、微小角近似より <MathTex tex="x = a\theta" />（<MathTex tex="\theta = x/a" />）。ばね接続点の変位は <MathTex tex="r\theta = \frac{r}{a}x" /> であるから、
            </p>
            <MathTex
              tex="U = \frac{1}{2}k\left(\frac{r}{a}x\right)^2 = \frac{1}{2}\left(\frac{r}{a}\right)^2 kx^2 \implies \hat{k} = \left(\frac{r}{a}\right)^2 k"
              display
            />
          </>
        ),
        warningBox: {
          title: '配布解答集 p.6 の軽微な誤記',
          content: (
            <>
              (1) の文中に「<strong>円板</strong>の回転角を時計回りを正として」とありますが、図2-6 より<strong>L字型アーム</strong>の誤記です。また (2) の <MathTex tex="T" /> の式で速度ドットが抜け <MathTex tex="x^2, \theta^2" /> となっていますが、正しくは <MathTex tex="\dot{x}^2, \dot{\theta}^2" /> です。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 等価質量 m̂ と (3) 固有角振動数 ω_n',
        color: 'emerald',
        content: (
          <>
            <p>
              左のおもりは鉛直方向に速度 <MathTex tex="\dot{x}" />、上のおもりは水平方向に速度 <MathTex tex="b\dot{\theta} = \frac{b}{a}\dot{x}" /> で運動する。
            </p>
            <MathTex
              tex="T = \frac{1}{2}m\dot{x}^2 + \frac{1}{2}m(b\dot{\theta})^2 = \frac{1}{2}\left(1 + \frac{b^2}{a^2}\right)m\dot{x}^2 \implies \hat{m} = \left(1 + \frac{b^2}{a^2}\right)m"
              display
            />
            <MathTex
              tex="\omega_n = \sqrt{\frac{\hat{k}}{\hat{m}}} = \sqrt{\frac{\left(\frac{r}{a}\right)^2 k}{\left(1 + \frac{b^2}{a^2}\right)m}} = \sqrt{\frac{r^2 k}{(a^2 + b^2)m}}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="\hat{k} = \left(\dfrac{r}{a}\right)^2 k" />
        </div>
        <div>
          (2) <MathTex tex="\hat{m} = \left(1 + \dfrac{b^2}{a^2}\right)m" />
        </div>
        <div>
          (3) <MathTex tex="\omega_n = \sqrt{\dfrac{r^2 k}{(a^2 + b^2)m}}" />
        </div>
      </div>
    ),
  },
  {
    id: 'q2-7',
    numberBadge: '中間 問2-7',
    title: '振幅比 1/10 から減衰比・減衰係数・減衰固有角振動数を算出',
    typeTags: ['数値計算', '対数減衰率', '単位注意'],
    sourceNote: '中間問題集 問2-7（図2-7）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-7 のように、質量 <MathTex tex="3\,\mathrm{kg}" /> の物体を、ばね定数 <MathTex tex="1000\,\mathrm{N/m}" /> のばねと減衰係数不明の粘性減衰器を介して床に接続した。この物体に初期変位を与えて自由振動させたところ、1 周期ごとに振幅が <MathTex tex="1/10" /> 倍になっていった。このとき、以下の問に答えよ。なお、解答の数値は小数点以下3桁までとせよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の減衰比はいくらか。</li>
          <li>この粘性減衰器の減衰係数はいくらであると考えられるか。</li>
          <li>この系の減衰固有角振動数はいくらか。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_7 />,
    diagramCaption: '図2-7：質量 3 kg、ばね定数 1000 N/m、減衰係数 c 不明',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 対数減衰率 δ から減衰比 ζ を求める',
        color: 'navy',
        content: (
          <>
            <p>
              減衰が小さくない（1周期で <MathTex tex="1/10" /> に急減する）ため、近似式ではなく厳密式を使う。
            </p>
            <MathTex
              tex="\delta = \ln\frac{1}{1/10} = \ln 10 \approx 2.3026 \approx 2.303"
              display
            />
            <MathTex
              tex="\zeta = \frac{\delta}{\sqrt{\delta^2 + (2\pi)^2}} = \frac{2.3026}{\sqrt{2.3026^2 + 39.4784}} \approx 0.34409 \approx 0.344"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 減衰係数 c を求める',
        color: 'blue',
        content: (
          <>
            <MathTex
              tex="c = 2\sqrt{mk}\,\zeta = 2\sqrt{3 \times 1000} \times 0.34409 \approx 37.693\,\mathrm{Ns/m}"
              display
            />
            <p className="text-xs text-slate-600">
              ※丸め済みの <MathTex tex="\zeta = 0.344" /> を代入すると <MathTex tex="37.683\,\mathrm{Ns/m}" /> になるため、配布解答集の <MathTex tex="37.693" /> は未丸めの <MathTex tex="\zeta" /> で算出した値と一致する。
            </p>
          </>
        ),
        warningBox: {
          title: '配布解答集 p.6 (2) の単位誤記',
          content: (
            <>
              配布解答集 p.6 では単位が <code>N/m/s</code> と記載されていますが、減衰力 <MathTex tex="c\dot{x}\,[\mathrm{N}]" /> から物理的に正しい単位は <strong><MathTex tex="\mathrm{Ns/m}" /></strong>（<MathTex tex="\mathrm{N\cdot s/m}" />）です。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 減衰固有角振動数 ω_d を求める',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="\omega_d = \omega_n\sqrt{1 - \zeta^2} = \sqrt{\frac{1000}{3}}\sqrt{1 - 0.344^2} \approx 17.143\,\mathrm{rad/s}"
              display
            />
            <p className="text-xs text-slate-600">
              ※未丸めの <MathTex tex="\zeta \approx 0.34409" /> を用いると <MathTex tex="17.1426 \approx 17.143\,\mathrm{rad/s}" /> で一致する。
            </p>
          </>
        ),
        warningBox: {
          title: '重要：配布解答集 p.7 (3) の単位誤記',
          content: (
            <>
              配布解答集 p.7 では <code>17.143Hz</code> と記載されていますが、求めているのは<strong>減衰固有角振動数 <MathTex tex="\omega_d" /></strong> であるため、正しくは <strong><MathTex tex="17.143\,\mathrm{rad/s}" /></strong> です（振動数 <MathTex tex="f_d = \omega_d/(2\pi) \approx 2.728\,\mathrm{Hz}" /> ではない）。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="\zeta \approx 0.344" />
        </div>
        <div>
          (2) <MathTex tex="c \approx 37.693\,\mathrm{Ns/m}" />
          <span className="text-xs sm:text-sm text-amber-800 ml-2">（原本表記：37.693 N/m/s）</span>
        </div>
        <div>
          (3) <MathTex tex="\omega_d \approx 17.143\,\mathrm{rad/s}" />
          <span className="text-xs sm:text-sm text-amber-800 ml-2">（原本表記：17.143 Hz）</span>
        </div>
      </div>
    ),
    answerNote: '減衰係数 c の単位（Ns/m）および減衰固有角振動数 ω_d の単位（rad/s）に要注意。',
  },
  {
    id: 'q2-8',
    numberBadge: '中間 問2-8',
    title: '並列減衰系とオフセット接続の転がり円板の減衰振動',
    typeTags: ['運動方程式', '減衰比', '減衰固有角振動数'],
    sourceNote: '中間問題集 問2-8（図2-8）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          質量 <MathTex tex="m" /> の物体を、ばね定数 <MathTex tex="k" /> のばねと減衰係数 <MathTex tex="c" /> のダッシュポットを介して図2-8(a) のように壁と接続した。このとき、以下の問に答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-0.5 text-sm">
          <li>この系の不減衰固有角振動数を示せ。</li>
          <li>この系の減衰比を示せ。</li>
          <li>
            この系の減衰固有角振動数を示せ。ただし、不減衰固有角振動数を <MathTex tex="\omega_n" />、減衰比を <MathTex tex="\zeta" /> としてよい。
          </li>
        </ol>
        <p className="pt-1">
          次に、質量 <MathTex tex="m" /> の円板を、ばね定数 <MathTex tex="k" /> のばねと減衰係数 <MathTex tex="c" /> のダッシュポットを介して図2-8(b) のように壁と接続した。円板の回転角が微小であるものとして、以下の問に答えよ。なお、円板と床は滑らずに転がるものとする。また、円板の慣性モーメントは <MathTex tex="mr^2/2" /> であることを用いてよい。
        </p>
        <ol start={4} className="list-decimal pl-5 space-y-0.5 text-sm">
          <li>
            円板中心の水平方向の変位 <MathTex tex="x" /> に対するばねの伸びを求めよ。
          </li>
          <li>
            円板中心の水平方向の変位 <MathTex tex="x" /> に対するダッシュポットのストローク速度（伸びる速度）を求めよ。
          </li>
          <li>
            この系の <MathTex tex="x" /> に関する運動方程式を求めよ。
          </li>
          <li>
            この系の減衰比と減衰固有角振動数を <MathTex tex="m, k, c" /> を用いて表せ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_8 />,
    diagramCaption: '図2-8：(a) 基本並列系、(b) ばね(上方 r/3)・ダンパ(下方 r/2)付き転がり円板',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1)〜(3) 図2-8(a) の基本公式を確認する',
        color: 'navy',
        content: (
          <MathTex
            tex="\omega_n = \sqrt{\frac{k}{m}},\qquad \zeta = \frac{c}{2\sqrt{mk}},\qquad \omega_d = \omega_n\sqrt{1 - \zeta^2}"
            display
          />
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(4) ばねの伸びと (5) ダンパのストローク速度',
        color: 'blue',
        content: (
          <>
            <p>
              円板の時計回り回転角を <MathTex tex="\theta" /> とすると、滑らずに転がる条件は <MathTex tex="x = r\theta" />。中心上方 <MathTex tex="r/3" /> の点（ばね接続点）は右へ <MathTex tex="x + \frac{1}{3}r\theta" />、下方 <MathTex tex="r/2" /> の点（ダンパ接続点）は右へ <MathTex tex="x - \frac{1}{2}r\theta" /> 動く。
            </p>
            <MathTex
              tex="x_k = x + \frac{1}{3}r\left(\frac{x}{r}\right) = \frac{4}{3}x,\qquad \dot{x}_c = \frac{d}{dt}\left\{x - \frac{1}{2}r\left(\frac{x}{r}\right)\right\} = \frac{1}{2}\dot{x}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(6) 運動方程式を導出する（FBD またはラグランジュ法）',
        color: 'purple',
        content: (
          <>
            <p>
              床からの摩擦力を <MathTex tex="T" />（左向き正）として、並進運動方程式と中心周りの回転運動方程式を立てる。
            </p>
            <MathTex
              tex="m\ddot{x} + \frac{1}{2}c\dot{x} + \frac{4}{3}kx + T = 0,\qquad \left(\frac{1}{2}mr^2\right)\ddot{\theta} - \frac{1}{2}c\dot{x}\left(\frac{1}{2}r\right) + \frac{4}{3}kx\left(\frac{1}{3}r\right) - Tr = 0"
              display
            />
            <p>
              <MathTex tex="T" /> を消去して <MathTex tex="\theta = x/r" /> を代入すると次式を得る（<MathTex tex="T, U, D" /> からのラグランジュ法でも同値）。
            </p>
            <MathTex
              tex="\frac{3}{2}m\ddot{x} + \frac{1}{4}c\dot{x} + \frac{16}{9}kx = 0"
              display
            />
          </>
        ),
        warningBox: {
          title: '配布解答集 p.7 (6) の途中式誤記',
          content: (
            <>
              配布解答集 p.7 の途中式には、並進式に <MathTex tex="\frac{3}{2}m\ddot{x}" />（正しくは <MathTex tex="m\ddot{x}" />）、回転式に <MathTex tex="\dot{\theta}^2" />（正しくは <MathTex tex="\ddot{\theta}" />）、FBD の慣性モーメントに <MathTex tex="x/r^2" />（正しくは <MathTex tex="\ddot{x}/r" />）と誤記があります。最終の運動方程式 <MathTex tex="\frac{3}{2}m\ddot{x} + \frac{1}{4}c\dot{x} + \frac{16}{9}kx = 0" /> は正確です。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 4',
        title: '(7) 減衰比 ζ と減衰固有角振動数 ω_d',
        color: 'emerald',
        content: (
          <>
            <p>
              <MathTex tex="\hat{m} = \frac{3}{2}m,\; \hat{c} = \frac{1}{4}c,\; \hat{k} = \frac{16}{9}k" /> より、
            </p>
            <MathTex
              tex="\zeta = \frac{\frac{1}{4}c}{2\sqrt{\frac{3}{2}m\cdot\frac{16}{9}k}} = \frac{\sqrt{3}\,c}{16\sqrt{2mk}}"
              display
            />
            <MathTex
              tex="\omega_n = \sqrt{\frac{\frac{16}{9}k}{\frac{3}{2}m}} = \frac{4}{3}\sqrt{\frac{2k}{3m}},\qquad \omega_d = \omega_n\sqrt{1 - \zeta^2} = \frac{1}{3}\sqrt{\frac{32k}{3m} - \frac{c^2}{16m^2}}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <span>(1) <MathTex tex="\omega_n = \sqrt{\dfrac{k}{m}}" /></span>
          <span>(2) <MathTex tex="\zeta = \dfrac{c}{2\sqrt{mk}}" /></span>
          <span>(3) <MathTex tex="\omega_d = \omega_n\sqrt{1 - \zeta^2}" /></span>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <span>(4) <MathTex tex="\dfrac{4}{3}x" /></span>
          <span>(5) <MathTex tex="\dfrac{1}{2}\dot{x}" /></span>
        </div>
        <div>
          (6) <MathTex tex="\dfrac{3}{2}m\ddot{x} + \dfrac{1}{4}c\dot{x} + \dfrac{16}{9}kx = 0" />
        </div>
        <div>
          (7) <MathTex tex="\zeta = \dfrac{\sqrt{3}\,c}{16\sqrt{2mk}},\qquad \omega_d = \dfrac{1}{3}\sqrt{\dfrac{32k}{3m} - \dfrac{c^2}{16m^2}}" />
        </div>
      </div>
    ),
  },
  {
    id: 'q2-9',
    numberBadge: '中間 問2-9',
    title: '水槽内で粘性抵抗を受ける単振り子の減衰固有角振動数',
    typeTags: ['単振り子', '減衰固有角振動数', '微小振動'],
    sourceNote: '中間問題集 問2-9（図2-9）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        図2-9 のように、質量 <MathTex tex="m" /> のおもりを長さ <MathTex tex="l" /> の糸で天井と接続し、おもりを水槽に沈めた。この振り子の減衰固有角振動数を求めよ。なお、水中で物体にはたらく抵抗力は、物体の速度に比例するものとし、その比例定数を <MathTex tex="c" /> とせよ。また、振り子の振幅は微小であるものとし、おもりが水中から出ることはない。
      </p>
    ),
    diagram: <Diagram2_9 />,
    diagramCaption: '図2-9：水槽に沈められた単振り子（質量 m、長さ l、抵抗比例定数 c）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '接線方向の運動方程式を立てる',
        color: 'navy',
        content: (
          <>
            <p>
              おもりの接線方向変位は <MathTex tex="l\theta" />、速度は <MathTex tex="l\dot{\theta}" />。微小角近似 <MathTex tex="\sin\theta \approx \theta" /> のもとで接線方向の運動方程式は次のようになる。
            </p>
            <MathTex
              tex="ml\ddot{\theta} + cl\dot{\theta} + mg\theta = 0"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: 'ω_n と ζ を求めて ω_d を算出する',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="\omega_n = \sqrt{\frac{mg}{ml}} = \sqrt{\frac{g}{l}},\qquad \zeta = \frac{cl}{2\sqrt{ml\cdot mg}} = \frac{c}{2m}\sqrt{\frac{l}{g}}"
              display
            />
            <MathTex
              tex="\omega_d = \omega_n\sqrt{1 - \zeta^2} = \sqrt{\frac{g}{l}}\sqrt{1 - \frac{c^2 l}{4m^2 g}} = \sqrt{\frac{4m^2 g - c^2 l}{4m^2 l}}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <MathTex
        tex="\omega_d = \sqrt{\frac{4m^2 g - c^2 l}{4m^2 l}}\;\left(= \sqrt{\frac{g}{l} - \frac{c^2}{4m^2}}\right)"
        display
      />
    ),
  },
  {
    id: 'q2-10',
    numberBadge: '中間 問2-10',
    title: '回転棒のばね・ダンパ配置と入れ替え時の過減衰応答',
    typeTags: ['数値計算', '過減衰', '符号誤記注記'],
    sourceNote: '中間問題集 問2-10（図2-10）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-10 のように、先端に質量 <MathTex tex="m" /> のおもりが取り付けられた長さ <MathTex tex="3a" /> の棒が回転ジョイントにより壁に取り付けられている。棒には、壁から <MathTex tex="2a" /> の位置にばね定数 <MathTex tex="k" /> のばねが、壁から <MathTex tex="a" /> の位置に粘性減衰器が取り付けられており、それらの他端は床に接続されている。棒が水平である状態が系の平衡状態であるとし、重力は無視できるものとして、以下の問いに答えよ。なお、棒の回転角は微小であるものとし、有効数字は3桁とせよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            粘性減衰器の減衰係数を <MathTex tex="c" />、おもりの変位を鉛直上向きに <MathTex tex="x" /> として、この系の運動方程式を示せ。
          </li>
        </ol>
        <p className="text-sm">
          次に、<MathTex tex="m = 2.00\,\mathrm{kg},\; k = 1.00 \times 10^3\,\mathrm{N/m},\; a = 0.1\,\mathrm{m}" /> として、この系に初期変位を与えて自由振動させたところ、その振動数は <MathTex tex="14.78\,\mathrm{rad/s}" /> であった。このとき、以下の問いに答えよ。
        </p>
        <ol start={2} className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の減衰比はいくらか。</li>
          <li>粘性減衰器の減衰係数はいくらか。</li>
        </ol>
        <p className="text-sm">次に、ばねと粘性減衰器の取り付け位置を入れ替えた場合を考える。</p>
        <ol start={4} className="list-decimal pl-5 space-y-1 text-sm">
          <li>系の減衰比はいくらになるか。</li>
          <li>
            おもりを <MathTex tex="0.1\,\mathrm{m}" /> 持ち上げて静かに手を離したときの、時間 <MathTex tex="t" /> に対するおもりの変位応答を求めよ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_10 />,
    diagramCaption: '図2-10：長さ 3a の棒、壁から a にダンパ c、2a にばね k、先端に質量 m',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 回転角 θ と先端変位 x の運動方程式',
        color: 'navy',
        content: (
          <>
            <p>
              回転角を <MathTex tex="\theta" />（反時計回り正）とおくと <MathTex tex="x = 3a\theta" />。各要素の腕の長さは <MathTex tex="m:3a,\; k:2a,\; c:a" /> であるから、
            </p>
            <MathTex
              tex="9a^2 m\ddot{\theta} + a^2 c\dot{\theta} + 4a^2 k\theta = 0 \implies m\ddot{x} + \frac{1}{9}c\dot{x} + \frac{4}{9}kx = 0"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 減衰比 ζ と (3) 減衰係数 c（入れ替え前）',
        color: 'blue',
        content: (
          <>
            <p>
              不減衰固有角振動数は <MathTex tex="\omega_n = \frac{2}{3}\sqrt{\frac{k}{m}}" />。問題文の「振動数 <MathTex tex="14.78\,\mathrm{rad/s}" />」は減衰固有角振動数 <MathTex tex="\omega_d" /> を指す。
            </p>
            <MathTex
              tex="\zeta = \sqrt{1 - \frac{\omega_d^2}{\omega_n^2}} = \sqrt{1 - \frac{9m}{4k}\omega_d^2} = \sqrt{1 - \frac{18}{4000}\times 14.78^2} \approx 0.1303 \approx 0.130"
              display
            />
            <MathTex
              tex="\zeta = \frac{\frac{1}{9}c}{2\sqrt{\frac{4}{9}mk}} = \frac{c}{12\sqrt{mk}} \implies c = 12\sqrt{mk}\,\zeta = 12\sqrt{2000}\times 0.1303 \approx 69.9\,\mathrm{Ns/m}"
              display
            />
          </>
        ),
        warningBox: {
          title: '配布解答集 p.8 (3) の単位誤記',
          content: (
            <>
              配布解答集 p.8 では単位が <code>[N/m/s]</code> となっていますが、物理的に正しい単位は <strong><MathTex tex="[\mathrm{Ns/m}]" /></strong> です。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 3',
        title: '(4) 位置入れ替え後の減衰比 ζ',
        color: 'purple',
        content: (
          <>
            <p>
              ばねを <MathTex tex="a" />、ダンパを <MathTex tex="2a" /> に配置すると係数が入れ替わり、運動方程式は <MathTex tex="m\ddot{x} + \frac{4}{9}c\dot{x} + \frac{1}{9}kx = 0" /> となる。
            </p>
            <MathTex
              tex="\zeta = \frac{\frac{4}{9}c}{2\sqrt{\frac{1}{9}mk}} = \frac{2c}{3\sqrt{mk}} = \frac{2 \times 69.9}{3\sqrt{2000}} \approx 1.042 \approx 1.04"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 4',
        title: '(5) 過減衰の一般解と初期条件の代入',
        color: 'emerald',
        content: (
          <>
            <p>
              <MathTex tex="\zeta > 1" /> なので過減衰。特性根は（配布解答集では丸め <MathTex tex="\lambda_1 = -5.57,\; \lambda_2 = -9.97" /> を使用；未丸め <MathTex tex="c=69.9" /> では <MathTex tex="-5.58,\; -9.95" />）、
            </p>
            <MathTex
              tex="\lambda_1, \lambda_2 = \frac{-4c \pm \sqrt{(4c)^2 - 4\cdot 9mk}}{18m} \approx -5.57,\; -9.97"
              display
            />
            <p>
              一般解 <MathTex tex="x = Ae^{\lambda_1 t} + Be^{\lambda_2 t}" /> に初期条件 <MathTex tex="x(0) = 0.1,\; \dot{x}(0) = 0" /> を代入する。
            </p>
            <MathTex
              tex="A + B = 0.1,\qquad -5.57A - 9.97B = 0 \implies A = \frac{0.1 \times (-9.97)}{-9.97 - (-5.57)} \approx +0.227,\quad B \approx -0.127"
              display
            />
            <p className="text-xs text-slate-600">
              ※3桁目で切り捨てた係数を用いれば <MathTex tex="A \approx 0.226,\; B \approx -0.126" /> となり、<MathTex tex="x(t) = 0.226e^{-5.57t} - 0.126e^{-9.97t}" />（<MathTex tex="t=0" /> で <MathTex tex="x=0.1,\; \dot{x} \approx -0.003 \approx 0" />）。
            </p>
          </>
        ),
        warningBox: {
          title: '重要：配布解答集 p.9 (5) の符号逆転誤記',
          content: (
            <div className="space-y-1">
              <p>
                配布解答集 p.9 は連立方程式の係数 <MathTex tex="A, B" /> を取り違えており、符号と係数が逆になっています：
              </p>
              <MathTex
                tex="x = -0.126e^{-5.57t} + 0.226e^{-9.97t} \quad\text{（配布解答集の誤記：}\dot{x}(0) \approx -1.55 \neq 0\text{）}"
                display
              />
              <p>
                検算として <MathTex tex="t = 0" /> の速度を代入すると、<MathTex tex="\dot{x}(0) = -5.57A - 9.97B = 0" /> を満たすのは <strong><MathTex tex="x = 0.226e^{-5.57t} - 0.126e^{-9.97t}" /></strong>（四捨五入なら <MathTex tex="0.227e^{-5.57t} - 0.127e^{-9.97t}" />）側です。
              </p>
            </div>
          ),
        },
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="m\ddot{x} + \dfrac{1}{9}c\dot{x} + \dfrac{4}{9}kx = 0" />
        </div>
        <div>
          (2) <MathTex tex="\zeta \approx 0.130" />
        </div>
        <div>
          (3) <MathTex tex="c \approx 69.9\,\mathrm{Ns/m}" />
          <span className="text-xs sm:text-sm text-amber-800 ml-2">（原本表記：69.9 [N/m/s]）</span>
        </div>
        <div>
          (4) <MathTex tex="\zeta \approx 1.04" />
        </div>
        <div>
          (5) 正確な解：<MathTex tex="x = 0.226e^{-5.57t} - 0.126e^{-9.97t}" />
          <span className="text-xs sm:text-sm text-slate-600 ml-1">（四捨五入：<MathTex tex="0.227e^{-5.57t} - 0.127e^{-9.97t}" />）</span>
        </div>
        <div className="text-xs sm:text-sm text-amber-900">
          （原本記載・誤記：<MathTex tex="x = -0.126e^{-5.57t} + 0.226e^{-9.97t}" />）
        </div>
      </div>
    ),
    answerNote: 'c = 69.9 のまま厳密に根を求めると λ₁ ≈ -5.58, λ₂ ≈ -9.95 となり x ≈ 0.228e^(-5.58t) - 0.128e^(-9.95t)。',
  },
  {
    id: 'q2-11',
    numberBadge: '中間 問2-11',
    title: '空気抵抗を受ける単振り子の減衰比と抵抗比例定数',
    typeTags: ['単振り子', '数値計算', '対数減衰率'],
    sourceNote: '中間問題集 問2-11（図2-11）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-11 のように、質量の無視できる長さ <MathTex tex="l" /> の棒の先端に質量 <MathTex tex="m" /> のおもりを取り付けた振り子がある。おもりにはその速度に比例した空気抵抗がはたらくものとし、その比例定数を <MathTex tex="c" /> とする。鉛直に対する棒の角度 <MathTex tex="\theta" /> とし、以下の問に答えよ。なお、棒の回転角は微小であるものとし、重力加速度の大きさを <MathTex tex="g" /> とせよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            この振り子の運動方程式を <MathTex tex="\theta, m, l, c, g" /> を用いて表せ。
          </li>
          <li>
            この振り子の減衰固有角振動数を <MathTex tex="m, l, c, g" /> を用いて表せ。
          </li>
        </ol>
        <p className="text-sm">
          この振り子を自由振動させて棒の回転角を測定したところ、その波形のあるピークに対して次のピークの大きさはいずれも <MathTex tex="0.969" /> 倍であった。以下では重力加速度の大きさを <MathTex tex="9.8\,\mathrm{m/s^2}" /> として問いに答えよ。
        </p>
        <ol start={3} className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の減衰比の値を求めよ。なお、有効数字は2桁とせよ。</li>
          <li>
            <MathTex tex="m = 0.5\,\mathrm{kg},\; l = 0.2\,\mathrm{m}" /> であった場合、空気抵抗の比例定数 <MathTex tex="c" /> の値を求めよ。なお、有効数字は2桁とせよ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_11 />,
    diagramCaption: '図2-11：長さ l、先端質量 m の空気抵抗を受ける振り子',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) ラグランジュ方程式から運動方程式を導出する',
        color: 'navy',
        content: (
          <>
            <MathTex
              tex="T = \frac{1}{2}m(l\dot{\theta})^2,\qquad U = mgl(1 - \cos\theta),\qquad D = \frac{1}{2}c(l\dot{\theta})^2"
              display
            />
            <p>
              ラグランジュ方程式に代入し、<MathTex tex="\sin\theta \approx \theta" /> を適用する。
            </p>
            <MathTex
              tex="ml^2\ddot{\theta} + cl^2\dot{\theta} + mgl\theta = 0 \qquad (\text{両辺を } l \text{ で割ると } ml\ddot{\theta} + cl\dot{\theta} + mg\theta = 0)"
              display
            />
          </>
        ),
        warningBox: {
          title: '配布解答集 p.9 (1) 最終行の l の脱字',
          content: (
            <>
              配布解答集 p.9 の (1) 最終行は <MathTex tex="ml\ddot{\theta} + cl^2\dot{\theta} + mg\theta = 0" /> と第1項・第3項の <MathTex tex="l" /> が抜けています（直前の行の <MathTex tex="ml^2\ddot{\theta} + cl^2\dot{\theta} + mgl\sin\theta = 0" /> が正確）。次元を揃えるため <MathTex tex="ml^2\ddot{\theta} + cl^2\dot{\theta} + mgl\theta = 0" /> と覚えてください。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 減衰固有角振動数 ω_d',
        color: 'blue',
        content: (
          <MathTex
            tex="\zeta = \frac{cl^2}{2\sqrt{ml^2 \cdot mgl}} = \frac{c}{2m}\sqrt{\frac{l}{g}},\qquad \omega_d = \sqrt{\frac{g}{l}}\sqrt{1 - \frac{c^2 l}{4m^2 g}} = \sqrt{\frac{g}{l} - \frac{c^2}{4m^2}}"
            display
          />
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 減衰比 ζ と (4) 空気抵抗比例定数 c',
        color: 'emerald',
        content: (
          <>
            <p>ピーク比 <MathTex tex="0.969" /> と減衰が十分小さいことから、近似式を適用する（厳密式でも有効2桁は同じ）。</p>
            <MathTex
              tex="\zeta \approx \frac{1}{2\pi}\ln\frac{1}{0.969} \approx 0.00501 \approx 0.0050"
              display
            />
            <MathTex
              tex="c = 2m\zeta\sqrt{\frac{g}{l}} = 2 \times 0.5 \times 0.0050 \times \sqrt{\frac{9.8}{0.2}} = 0.0050 \times 7 = 0.035\,\mathrm{Ns/m}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="ml^2\ddot{\theta} + cl^2\dot{\theta} + mgl\theta = 0" />
        </div>
        <div>
          (2) <MathTex tex="\omega_d = \sqrt{\dfrac{g}{l} - \dfrac{c^2}{4m^2}}" />
        </div>
        <div>
          (3) <MathTex tex="\zeta \approx 0.0050" />
        </div>
        <div>
          (4) <MathTex tex="c \approx 0.035\,\mathrm{Ns/m}" />
        </div>
      </div>
    ),
  },
  {
    id: 'q2-12',
    numberBadge: '中間 問2-12',
    title: '観測された減衰自由振動波形から ω_n と減衰係数 c を逆算',
    typeTags: ['係数比較', '逆問題', '不減衰固有角振動数'],
    sourceNote: '中間問題集 問2-12（図2-12）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-12 のような1自由度振動系において、式(A) で表されるような自由振動応答が観測された場合、以下の問いに答えよ。なお、<MathTex tex="\alpha, \beta" /> は実数、<MathTex tex="\gamma, \delta" /> は正の実数である。
        </p>
        <MathTex
          tex="x(t) = e^{-\gamma t}\left(\alpha\cos\delta t + \beta\sin\delta t\right) \qquad \text{(A)}"
          display
        />
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            <MathTex tex="t = 0" /> における物体の速度を求めよ。
          </li>
          <li>この系の不減衰固有角振動数はいくらか。</li>
          <li>
            物体の質量を <MathTex tex="\mu" /> とした場合、粘性減衰器の減衰係数はいくらか。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_12 />,
    diagramCaption: '図2-12：1自由度減衰振動系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 積の微分で速度を求め t = 0 を代入する',
        color: 'navy',
        content: (
          <>
            <MathTex
              tex="\dot{x}(t) = -\gamma e^{-\gamma t}(\alpha\cos\delta t + \beta\sin\delta t) + e^{-\gamma t}(-\alpha\delta\sin\delta t + \beta\delta\cos\delta t)"
              display
            />
            <p><MathTex tex="t = 0" /> を代入すると、<MathTex tex="\dot{x}(0) = -\gamma\alpha + \beta\delta" />。</p>
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 一般解との係数比較から ω_n を求める',
        color: 'blue',
        content: (
          <>
            <p>
              不足減衰の一般解 <MathTex tex="e^{-\zeta\omega_n t}(a\cos\omega_d t + b\sin\omega_d t)" /> と比較すると <MathTex tex="\gamma = \zeta\omega_n" />、<MathTex tex="\delta = \omega_d = \omega_n\sqrt{1 - \zeta^2}" />。したがって、
            </p>
            <MathTex
              tex="\delta^2 = \omega_n^2 - (\zeta\omega_n)^2 = \omega_n^2 - \gamma^2 \implies \omega_n = \sqrt{\gamma^2 + \delta^2}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 減衰係数 c を求める',
        color: 'emerald',
        content: (
          <MathTex
            tex="\gamma = \zeta\omega_n = \frac{c}{2\sqrt{\mu k}}\sqrt{\frac{k}{\mu}} = \frac{c}{2\mu} \implies c = 2\mu\gamma"
            display
          />
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="\dot{x}(0) = -\gamma\alpha + \beta\delta" />
        </div>
        <div>
          (2) <MathTex tex="\omega_n = \sqrt{\gamma^2 + \delta^2}" />
        </div>
        <div>
          (3) <MathTex tex="c = 2\mu\gamma" />
        </div>
      </div>
    ),
  },
  {
    id: 'q2-13',
    numberBadge: '中間 問2-13',
    title: '過減衰・不足減衰・臨界減衰の3パターンの自由振動応答',
    typeTags: ['過減衰', '不足減衰', '臨界減衰', '数値計算'],
    sourceNote: '中間問題集 問2-13（図2-13）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>図2-13 のような1自由度振動系において、以下の問いに答えよ。</p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            <MathTex tex="m = 1.0\,\mathrm{kg},\; k = 100\,\mathrm{N/m},\; c = 25\,\mathrm{Ns/m}" /> で初期変位を <MathTex tex="x(0) = 0.60\,\mathrm{m}" />、初期速度を <MathTex tex="\dot{x}(0) = 0.0\,\mathrm{m/s}" /> とした場合の物体の自由振動応答を求めよ。
          </li>
          <li>
            <MathTex tex="m = 1.0\,\mathrm{kg},\; k = 25\,\mathrm{N/m},\; c = 6.0\,\mathrm{Ns/m}" /> で初期変位を <MathTex tex="x(0) = 0.80\,\mathrm{m}" />、初期速度を <MathTex tex="\dot{x}(0) = 0.0\,\mathrm{m/s}" /> とした場合の物体の自由振動応答を求めよ。
          </li>
          <li>
            <MathTex tex="m = 1.0\,\mathrm{kg},\; k = 25\,\mathrm{N/m},\; c = 10\,\mathrm{Ns/m}" /> で初期変位を <MathTex tex="x(0) = 0.40\,\mathrm{m}" />、初期速度を <MathTex tex="\dot{x}(0) = 0.0\,\mathrm{m/s}" /> とした場合の物体の自由振動応答を求めよ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_13 />,
    diagramCaption: '図2-13：質量 m・ばね k・ダンパ c の鉛直1自由度振動系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 過減衰（ζ = 1.25 > 1）の応答',
        color: 'navy',
        content: (
          <>
            <MathTex
              tex="\zeta = \frac{25}{2\sqrt{1.0 \times 100}} = 1.25 > 1,\qquad \lambda_1, \lambda_2 = \frac{-25 \mp \sqrt{25^2 - 400}}{2} = -20,\; -5.0"
              display
            />
            <p>
              <MathTex tex="x = Ae^{-20t} + Be^{-5.0t}" /> に <MathTex tex="A + B = 0.60,\; -20A - 5.0B = 0" /> を適用すると <MathTex tex="A = -0.20,\; B = 0.80" />。
            </p>
            <MathTex tex="x = -0.20e^{-20t} + 0.80e^{-5.0t}" display />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 不足減衰（ζ = 0.60 < 1）の応答',
        color: 'blue',
        content: (
          <>
            <MathTex
              tex="\zeta = \frac{6.0}{2\sqrt{1.0 \times 25}} = 0.60 < 1,\qquad \zeta\omega_n = 0.60 \times 5 = 3.0,\qquad \omega_d = 5\sqrt{1 - 0.36} = 4.0"
              display
            />
            <p>
              <MathTex tex="x = e^{-3.0t}(a\cos 4.0t + b\sin 4.0t)" /> に初期条件を代入すると、<MathTex tex="a = 0.8,\; -3.0a + 4.0b = 0 \implies b = 0.6" />。
            </p>
            <MathTex tex="x = e^{-3.0t}(0.8\cos 4.0t + 0.6\sin 4.0t)" display />
          </>
        ),
        warningBox: {
          title: '配布解答集 p.10 (2) の途中テキスト誤記',
          content: (
            <>
              配布解答集 p.10 の途中テキストに「<code>-3.0a - 4.0b = 0</code>」「となり、<code>a = -0.8, B = 0.6</code> と定まる。」と誤記がありますが、正しくは <strong><MathTex tex="-3.0a + 4.0b = 0 \implies a = 0.8,\; b = 0.6" /></strong> です（最終の応答式は正確）。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 臨界減衰（ζ = 1.0）の応答',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="\zeta = \frac{10}{2\sqrt{1.0 \times 25}} = 1.0,\qquad \zeta\omega_n = 5.0"
              display
            />
            <p>
              <MathTex tex="x = (A + Bt)e^{-5.0t}" /> に <MathTex tex="A = 0.40,\; -5.0A + B = 0" /> を適用すると <MathTex tex="B = 2.0" />。
            </p>
            <MathTex tex="x = (0.4 + 2.0t)e^{-5.0t}" display />
            <p className="text-xs text-slate-600">
              ※配布解答集 p.11 (3) の分子には <code>1.0</code> と誤記がありますが、正しくは <MathTex tex="c = 10" /> です（結果の <MathTex tex="\zeta = 1.0" /> と最終式は正確）。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="x = -0.20e^{-20t} + 0.80e^{-5.0t}" />
        </div>
        <div>
          (2) <MathTex tex="x = e^{-3.0t}(0.8\cos 4.0t + 0.6\sin 4.0t)" />
        </div>
        <div>
          (3) <MathTex tex="x = (0.4 + 2.0t)e^{-5.0t}" />
        </div>
      </div>
    ),
  },
  {
    id: 'q2-14',
    numberBadge: '中間 問2-14',
    title: '両壁並列のばね・ダンパ系の減衰自由振動応答',
    typeTags: ['並列合成', '数値計算', '不足減衰'],
    sourceNote: '中間問題集 問2-14（図2-14）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-14 のように、質量 <MathTex tex="0.5\,\mathrm{kg}" /> の物体を、ばね定数 <MathTex tex="169\,\mathrm{N/m}" /> の2つのばねと粘性減衰係数 <MathTex tex="5\,\mathrm{Ns/m}" /> の2つの粘性減衰器を介して両側の壁と接続した。このとき、以下の問に答えよ。なお、解答の数値は小数点以下3桁までとせよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の減衰比はいくらか。</li>
          <li>この系の減衰固有角振動数はいくらか。</li>
          <li>
            初期変位を <MathTex tex="x(0) = 0\,\mathrm{m}" />、初期速度を <MathTex tex="\dot{x}(0) = 2.4\,\mathrm{m/s}" /> とした場合の物体の変位応答を求めよ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_14 />,
    diagramCaption: '図2-14：両壁から 169 N/m のばねと 5 Ns/m のダンパで挟まれた 0.5 kg の物体',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '両側接続を並列合成する',
        color: 'navy',
        content: (
          <MathTex
            tex="\hat{k} = 169 \times 2 = 338\,\mathrm{N/m},\qquad \hat{c} = 5 \times 2 = 10\,\mathrm{Ns/m},\qquad m = 0.5\,\mathrm{kg}"
            display
          />
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(1) 減衰比 ζ と (2) 減衰固有角振動数 ω_d',
        color: 'blue',
        content: (
          <>
            <MathTex
              tex="\zeta = \frac{10}{2\sqrt{0.5 \times 338}} = \frac{5}{13} \approx 0.385"
              display
            />
            <MathTex
              tex="\omega_n = \sqrt{\frac{338}{0.5}} = 26\,\mathrm{rad/s},\qquad \omega_d = 26\sqrt{1 - \left(\frac{5}{13}\right)^2} = 26 \times \frac{12}{13} = 24\,\mathrm{rad/s}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 初期条件を代入して変位応答を求める',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="\zeta\omega_n = \frac{5}{13} \times 26 = 10 \implies x = e^{-10t}(a\cos 24t + b\sin 24t)"
              display
            />
            <p>
              <MathTex tex="x(0) = 0 \implies a = 0" />、<MathTex tex="\dot{x}(0) = 24b = 2.4 \implies b = 0.1" />（※配布解答集は大文字 <code>B = 0.1</code> と表記）。
            </p>
            <MathTex tex="x = 0.1e^{-10t}\sin 24t" display />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="\zeta = \dfrac{5}{13} \approx 0.385" />
        </div>
        <div>
          (2) <MathTex tex="\omega_d = 24\,\mathrm{rad/s}" />
        </div>
        <div>
          (3) <MathTex tex="x = 0.1e^{-10t}\sin 24t" />
        </div>
      </div>
    ),
  },
  {
    id: 'q2-15',
    numberBadge: '中間 問2-15',
    title: '回転棒と鉛直案内質量 2m の連成振動系の運動方程式と減衰比',
    typeTags: ['ラグランジュ', '連成拘束', '減衰比'],
    sourceNote: '中間問題集 問2-15（図2-15）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-15 のように、鉛直方向にのみ運動可能な質量 <MathTex tex="2m" /> の物体と、壁面に取り付けられた回転ジョイント周りに回転可能な質量 <MathTex tex="m" />、長さ <MathTex tex="L" /> の棒があり、壁から距離 <MathTex tex="L/3" /> の位置で回転ジョイントにより接続されている。また、棒の先端と質量 <MathTex tex="2m" /> の物体は鉛直方向に減衰係数 <MathTex tex="c" /> の粘性減衰器で接続されており、棒の先端から <MathTex tex="L/3" /> の位置において物体とばね定数 <MathTex tex="k" /> のばねで接続されている。棒の回転角は微小であるとして、以下の問いに答えよ。なお、棒の端点周りの慣性モーメントは <MathTex tex="mL^2/3" /> である。また、重力は考慮しなくてよい。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            質量 <MathTex tex="2m" /> の物体の鉛直方向の変位を <MathTex tex="x" />（上向きを正とする）とし、この系の運動方程式を導出せよ。
          </li>
          <li>この系の減衰比を求めよ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_15 />,
    diagramCaption: '図2-15：棒（m, L）と鉛直案内質量 2m の回転ジョイント・ばね k・ダンパ c 結合系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '幾何学的拘束と T, U, D を構成する',
        color: 'navy',
        content: (
          <>
            <p>
              棒の回転角を反時計回り正として <MathTex tex="\theta" /> とすると、ジョイント位置（<MathTex tex="L/3" />）で <MathTex tex="x = \frac{L}{3}\theta \implies \theta = \frac{3x}{L}" />。
            </p>
            <MathTex
              tex="T = \frac{1}{2}(2m)\dot{x}^2 + \frac{1}{2}\left(\frac{1}{3}mL^2\right)\dot{\theta}^2 = \frac{1}{2}(2m + 3m)\dot{x}^2 = \frac{1}{2}(5m)\dot{x}^2"
              display
            />
            <MathTex
              tex="U = \frac{1}{2}k\left(\frac{2L}{3}\theta - x\right)^2 = \frac{1}{2}kx^2,\qquad D = \frac{1}{2}c\left(L\dot{\theta} - \dot{x}\right)^2 = \frac{1}{2}(4c)\dot{x}^2"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(1) 運動方程式と (2) 減衰比 ζ',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="5m\ddot{x} + 4c\dot{x} + kx = 0"
              display
            />
            <MathTex
              tex="\zeta = \frac{4c}{2\sqrt{5m \cdot k}} = \frac{2c}{\sqrt{5mk}}"
              display
            />
          </>
        ),
        warningBox: {
          title: '配布解答集 p.12 (1) の脱字2点',
          content: (
            <>
              配布解答集 p.12 では、散逸エネルギの右辺が <MathTex tex="\frac{1}{2}4cx^2" />（ドット抜け）および最終の運動方程式が <code>5m + 4cẋ + kx = 0</code>（<MathTex tex="\ddot{x}" /> 抜け）となっています。正しくは <strong><MathTex tex="5m\ddot{x} + 4c\dot{x} + kx = 0" /></strong> です。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="5m\ddot{x} + 4c\dot{x} + kx = 0" />
        </div>
        <div>
          (2) <MathTex tex="\zeta = \dfrac{2c}{\sqrt{5mk}}" />
        </div>
      </div>
    ),
  },
  {
    id: 'q2-16',
    numberBadge: '中間 問2-16',
    title: '支点で回転する長さ 3l のてこリンク減衰振動系',
    typeTags: ['ラグランジュ', '散逸エネルギ', '減衰固有角振動数'],
    sourceNote: '中間問題集 問2-16（図2-16）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-16 のように、質量の無視できる長さ <MathTex tex="3l" /> のリンクの片端がばね定数 <MathTex tex="k" /> のばねを介して天井に繋がっている。また、他端には質量 <MathTex tex="m" /> の錘がついており、錘の位置で減衰係数 <MathTex tex="c" /> のダンパを介して床とつながっている。支点にてリンクが回転する振動系に対して、以下の問いに答えよ。なお、重力は無視でき、変位角 <MathTex tex="\theta" /> は微小とする。また、質点の支点周りの慣性モーメントは <MathTex tex="ml^2" /> であることを用いてよい。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            系の運動エネルギ <MathTex tex="T" />、ポテンシャルエネルギ <MathTex tex="U" />、散逸エネルギ <MathTex tex="D" /> を算出せよ。
          </li>
          <li>
            変位角 <MathTex tex="\theta" /> に関する運動方程式を導出せよ。
          </li>
          <li>この系の減衰固有角振動数を算出せよ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_16 />,
    diagramCaption: '図2-16：支点から左 l に m・c、右 2l に k を配置したリンク系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) T, U, D の立式',
        color: 'navy',
        content: (
          <>
            <p>
              微小角 <MathTex tex="\theta" /> に対し、左端（錘・ダンパ位置）の変位・速度は <MathTex tex="l\theta,\; l\dot{\theta}" />、右端（ばね位置）の変位は <MathTex tex="2l\theta" />。
            </p>
            <MathTex
              tex="T = \frac{1}{2}(ml^2)\dot{\theta}^2,\qquad U = \frac{1}{2}k(2l\theta)^2 = \frac{1}{2}(4kl^2)\theta^2,\qquad D = \frac{1}{2}c(l\dot{\theta})^2 = \frac{1}{2}(cl^2)\dot{\theta}^2"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 運動方程式と (3) 減衰固有角振動数 ω_d',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="ml^2\ddot{\theta} + cl^2\dot{\theta} + 4kl^2\theta = 0"
              display
            />
            <p>
              <MathTex tex="\omega_n = \sqrt{\frac{4kl^2}{ml^2}} = 2\sqrt{\frac{k}{m}}" />、<MathTex tex="\zeta = \frac{cl^2}{2\sqrt{ml^2 \cdot 4kl^2}} = \frac{c}{4\sqrt{mk}}" /> より、
            </p>
            <MathTex
              tex="\omega_d = \omega_n\sqrt{1 - \zeta^2} = 2\sqrt{\frac{k}{m}}\sqrt{1 - \left(\frac{c}{4\sqrt{mk}}\right)^2} = \sqrt{\frac{4k}{m} - \left(\frac{c}{2m}\right)^2}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="T = \dfrac{1}{2}(ml^2)\dot{\theta}^2,\quad U = \dfrac{1}{2}(4kl^2)\theta^2,\quad D = \dfrac{1}{2}(cl^2)\dot{\theta}^2" />
        </div>
        <div>
          (2) <MathTex tex="ml^2\ddot{\theta} + cl^2\dot{\theta} + 4kl^2\theta = 0" />
        </div>
        <div>
          (3) <MathTex tex="\omega_d = \sqrt{\dfrac{4k}{m} - \left(\dfrac{c}{2m}\right)^2}" />
        </div>
      </div>
    ),
  },
  {
    id: 'q2-17',
    numberBadge: '期末 問1-1',
    title: 'ばね・ダンパで支えた倒立振子の安定条件と減衰比',
    typeTags: ['期末問題', '倒立振子', '安定条件'],
    sourceNote: '期末問題集 問1-1（図1-1）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図1-1 に示すように支点 O から質量のない剛な棒に結合した質量 <MathTex tex="m" /> の質点に対し、支点 O から距離 <MathTex tex="l/2" /> に取り付けられたばね定数 <MathTex tex="k" /> のばねと減衰係数 <MathTex tex="c" /> のダンパで支えられる倒立振子について考える。振子の角度を微小（<MathTex tex="\sin\theta \approx \theta" />）とし、重力加速度を <MathTex tex="g" /> として、以下の問いに答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            重力によって生じる支点 O 周りのモーメントを求めよ。ただし、時計回りの向きを正のモーメントとする。
          </li>
          <li>振子の角度に関する運動方程式を求めよ。</li>
          <li>
            ばね定数が小さいとこの振子は倒れる。(2) で求めた運動方程式から、振子が倒れないためのばね定数の条件を求めよ。
          </li>
          <li>
            (3) の条件が成立し、振子が倒れることなく平衡点に復元するとき、この系の減衰比を求めよ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_17 />,
    diagramCaption: '期末問1-1 図1-1：支点 O から l/2 にばね k・ダンパ c を備えた倒立振子',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 重力によるモーメント',
        color: 'navy',
        content: (
          <p>
            時計回り正のとき、質点に働く重力 <MathTex tex="mg" /> の支点 O からの水平腕の長さは <MathTex tex="l\sin\theta" /> であるから、モーメントは <MathTex tex="mgl\sin\theta" />（微小角近似のもとで <MathTex tex="mgl\theta" />）。
          </p>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 支点 O 周りの回転運動方程式',
        color: 'blue',
        content: (
          <>
            <p>
              <MathTex tex="l/2" /> の位置のばね力 <MathTex tex="k\cdot \frac{l}{2}\theta" /> とダンパ力 <MathTex tex="c\cdot \frac{l}{2}\dot{\theta}" /> は反時計回り（負）に作用する。
            </p>
            <MathTex
              tex="ml^2\ddot{\theta} = -\frac{l}{2}\cdot k\frac{l}{2}\theta - \frac{l}{2}\cdot c\frac{l}{2}\dot{\theta} + mgl\sin\theta"
              display
            />
            <MathTex
              tex="ml^2\ddot{\theta} + \frac{cl^2}{4}\dot{\theta} + \left(\frac{kl^2}{4} - mgl\right)\theta = 0"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 安定条件と (4) 減衰比 ζ',
        color: 'emerald',
        content: (
          <>
            <p>倒れずに復元する条件は等価剛性が正であること：</p>
            <MathTex
              tex="\frac{kl^2}{4} - mgl > 0 \implies k > \frac{4mg}{l}"
              display
            />
            <p>減衰比 <MathTex tex="\zeta" /> は等価係数から直接求める。</p>
            <MathTex
              tex="\zeta = \frac{\frac{cl^2}{4}}{2\sqrt{ml^2\left(\frac{kl^2}{4} - mgl\right)}} = \frac{cl^2}{4\sqrt{ml^2(kl^2 - 4mgl)}} = \frac{c}{4\sqrt{mk - \frac{4m^2 g}{l}}}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="mgl\sin\theta" />
          <span className="text-xs sm:text-sm text-slate-600 ml-1">（微小角近似では <MathTex tex="mgl\theta" />）</span>
        </div>
        <div>
          (2) <MathTex tex="ml^2\ddot{\theta} + \dfrac{cl^2}{4}\dot{\theta} + \left(\dfrac{kl^2}{4} - mgl\right)\theta = 0" />
        </div>
        <div>
          (3) <MathTex tex="k > \dfrac{4mg}{l}" />
        </div>
        <div>
          (4) <MathTex tex="\zeta = \dfrac{c}{4\sqrt{mk - \dfrac{4m^2 g}{l}}}" />
        </div>
      </div>
    ),
  },
  {
    id: 'q2-18',
    numberBadge: '期末 問1-2',
    title: 'ばね・ダンパのクッション付き物体の落下衝撃応答',
    typeTags: ['期末問題', '落下衝撃', '非同次方程式'],
    sourceNote: '期末問題集 問1-2（図1-2）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図1-2 のように、質量をもつ物体にばねと粘性減衰器で構成されるクッションを取り付け、床から高さ <MathTex tex="h" /> の位置から落下させる。この物体の不減衰角振動数は <MathTex tex="\omega_n" />、減衰固有角振動数は <MathTex tex="\omega_d" />、減衰比は <MathTex tex="\zeta" /> である。物体の変位を <MathTex tex="z" />（鉛直下向きを正）とし、クッションが床に到達した時刻を <MathTex tex="t = 0" />、その時の物体の位置を <MathTex tex="z = 0" /> とする。クッションは着地後は床についたままであるものとし、以下の問いに答えよ。なお、重力加速度の大きさは <MathTex tex="g" /> とし、減衰比は <MathTex tex="\zeta < 1" /> であるものとする。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            <MathTex tex="t > 0" /> におけるこの物体の運動方程式を示せ。
          </li>
          <li>
            物体の初期条件（<MathTex tex="t = 0" /> における物体の変位 <MathTex tex="z(0)" /> と速度 <MathTex tex="\dot{z}(0)" />）を示せ。なお、物体を落下させる直前、物体は静止しており、ばねは自然長であったとする。
          </li>
          <li>
            <MathTex tex="t > 0" /> におけるこの物体の変位応答を求めよ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_18 />,
    diagramCaption: '期末問1-2 図1-2：高さ h から落下するクッション（ばね＋ダンパ）付き物体',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 運動方程式と (2) 着地時の初期条件',
        color: 'navy',
        content: (
          <>
            <p>
              着地後（<MathTex tex="t > 0" />）、物体には下向き重力 <MathTex tex="mg" /> と上向きばね力・減衰力が働く。両辺を <MathTex tex="m" /> で割って標準形にする。
            </p>
            <MathTex
              tex="m\ddot{z} + c\dot{z} + kz = mg \implies \ddot{z} + 2\zeta\omega_n\dot{z} + \omega_n^2 z = g"
              display
            />
            <p>
              高さ <MathTex tex="h" /> からの自由落下より、<MathTex tex="\dot{z}(0)^2 - 0^2 = 2gh" /> であるから、
            </p>
            <MathTex tex="z(0) = 0,\qquad \dot{z}(0) = \sqrt{2gh}" display />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '変数変換で同次方程式に帰着する',
        color: 'blue',
        content: (
          <>
            <p>
              静的つり合い位置からの変位 <MathTex tex="x = z - \frac{g}{\omega_n^2}" /> を導入すると、
            </p>
            <MathTex
              tex="\ddot{x} + 2\zeta\omega_n\dot{x} + \omega_n^2 x = 0"
              display
            />
            <p>
              初期条件は <MathTex tex="x(0) = -\frac{g}{\omega_n^2},\; \dot{x}(0) = \dot{z}(0) = \sqrt{2gh}" /> となる。
            </p>
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 不足減衰の一般解に初期条件を代入する',
        color: 'emerald',
        content: (
          <>
            <p>
              <MathTex tex="\zeta < 1" /> より <MathTex tex="x = e^{-\zeta\omega_n t}(a\cos\omega_d t + b\sin\omega_d t)" />。初期条件から、
            </p>
            <MathTex
              tex="a = x(0) = -\frac{g}{\omega_n^2},\qquad \dot{x}(0) = b\omega_d - a\zeta\omega_n = \sqrt{2gh} \implies b = \frac{\sqrt{2gh}}{\omega_d} - \frac{\zeta g}{\omega_n\omega_d}"
              display
            />
            <p><MathTex tex="z = x + \frac{g}{\omega_n^2}" /> へ戻して整理すると変位応答が得られる。</p>
            <MathTex
              tex="z = \frac{g}{\omega_n^2}\left(1 - e^{-\zeta\omega_n t}\cos\omega_d t\right) + \left(\frac{\sqrt{2gh}}{\omega_d} - \frac{\zeta g}{\omega_n\omega_d}\right)e^{-\zeta\omega_n t}\sin\omega_d t"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="\ddot{z} + 2\zeta\omega_n\dot{z} + \omega_n^2 z = g" />
        </div>
        <div>
          (2) <MathTex tex="z(0) = 0,\quad \dot{z}(0) = \sqrt{2gh}" />
        </div>
        <div className="overflow-x-auto">
          (3) <MathTex tex="z = \dfrac{g}{\omega_n^2}\left(1 - e^{-\zeta\omega_n t}\cos\omega_d t\right) + \left(\dfrac{\sqrt{2gh}}{\omega_d} - \dfrac{\zeta g}{\omega_n\omega_d}\right)e^{-\zeta\omega_n t}\sin\omega_d t" />
        </div>
      </div>
    ),
    answerNote: 'x(0) = -g/ω_n² を代入する際、-aζω_n = +(ζg/ω_n) となるので移項すると bω_d = √(2gh) - ζg/ω_n になる符号に要注意。',
  },
];
