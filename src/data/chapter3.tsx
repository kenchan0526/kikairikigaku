import type { FlowchartStep, ProblemItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';
import {
  Diagram3_1,
  Diagram3_2,
  Diagram3_3,
  Diagram3_4,
  Diagram3_5,
  Diagram3_6,
  Diagram3_7,
  Diagram3_8,
  Diagram3_9,
  Diagram4_1,
  Diagram4_2,
  Diagram4_3,
  Diagram4_4,
  Diagram4_5,
  Diagram4_6,
  Diagram5_1,
  Diagram5_2,
  Diagram5_3,
} from '../components/diagrams/Chapter3Diagrams';

/**
 * 第3章 解法フロー（1自由度系の強制振動・任意外力・振動伝達）
 * 準拠資料：機械力学 第6回・第8回補足資料、中間問題集 第3〜5章、中間・期末試験参考資料（事前版）
 */
export const CH3_FLOWCHART_STEPS: FlowchartStep[] = [
  {
    stepNumber: 1,
    title: '運動方程式を標準形に整え、等価外力振幅を読み取る',
    description: (
      <>
        強制変位 <MathTex tex="x_0(t)" /> がばねやダンパを介して働く系は、既知の項を右辺へ移して{' '}
        <MathTex tex="m\ddot{x} + c\dot{x} + kx = P_0\cos\omega t" />（または{' '}
        <MathTex tex="P_0\sin\omega t" />）の形に整理する。ばね経由なら{' '}
        <MathTex tex="P_0 = kX_0" />、ダンパ経由なら時間微分により{' '}
        <MathTex tex="P_0 = c\omega X_0" /> となる。
      </>
    ),
    formulas: [
      {
        label: '強制変位の等価外力（ばね／ダンパ）',
        tex: 'kx_0 = kX_0\\cos\\omega t,\\qquad c\\dot{x}_0 = -c\\omega X_0\\sin\\omega t',
      },
      {
        label: '固有角振動数・減衰比・振動数比',
        tex: '\\omega_n = \\sqrt{\\frac{k}{m}},\\quad \\zeta = \\frac{c}{2\\sqrt{mk}},\\quad \\eta = \\frac{\\omega}{\\omega_n},\\quad x_{\\mathrm{st}} = \\frac{P_0}{k}',
      },
    ],
    checkPoints: [
      'ダンパが2個ある系（例：問3-6）は左辺の減衰項が 2cẋ になることを図で必ず確認する。',
      '相対変位 x_r = x - x_0 を使う計測器（問3-5）は右辺が慣性外力 mω²A cos ωt になる。',
    ],
    accentColor: 'navy',
  },
  {
    stepNumber: 2,
    title: '調和外力応答・振幅倍率・共振条件を求める',
    description: (
      <>
        定常解（強制振動解）<MathTex tex="x_f" /> を公式または未定係数法{' '}
        <MathTex tex="x_f = X_1\cos\omega t + X_2\sin\omega t" /> で求める。振幅が最大となる角振動数（共振条件）は外力の種類（一定振幅 <MathTex tex="P_0" />・ダンパ駆動 <MathTex tex="c\omega X_0" />・慣性駆動 <MathTex tex="m\omega^2 A" />）で異なる点に注意する。
      </>
    ),
    formulas: [
      {
        label: '減衰あり調和外力応答（第6回補足資料）',
        tex: 'x_f = \\frac{P_0}{\\sqrt{(k - m\\omega^2)^2 + (c\\omega)^2}}\\cos(\\omega t - \\varphi) = \\frac{x_{\\mathrm{st}}}{\\sqrt{(1-\\eta^2)^2 + (2\\zeta\\eta)^2}}\\cos(\\omega t - \\varphi)',
      },
      {
        label: '位相差・共振角振動数（一定外力振幅の場合）',
        tex: '\\tan\\varphi = \\frac{2\\zeta\\eta}{1-\\eta^2},\\qquad \\omega_r = \\omega_n\\sqrt{1-2\\zeta^2}\\;(\\zeta < 1/\\sqrt{2})',
      },
    ],
    checkPoints: [
      '固有角振動数 ω_n・減衰固有角振動数 ω_d = ω_n√(1-ζ²)・振幅最大角振動数 ω_r = ω_n√(1-2ζ²) を混同しない。',
      'ダンパ駆動で分母が √((k/ω - mω)² + c²) の場合は ω = √(k/m) で最大となる（問3-6(3)）。',
    ],
    accentColor: 'blue',
  },
  {
    stepNumber: 3,
    title: '衝撃（インパルス）・任意外力波形を処理する',
    description: (
      <>
        極めて短い衝撃力（力積 <MathTex tex="D" />）は運動量変化から初期速度{' '}
        <MathTex tex="\dot{x}(0) = \pm D/m" />（変位 <MathTex tex="x(0) = 0" />）へ変換して自由振動を解く。方形波・三角波などの一般外力{' '}
        <MathTex tex="P(\tau)" /> にはデュアメル積分（たたみ込み積分）を適用する。
      </>
    ),
    formulas: [
      {
        label: '減衰系のインパルス応答（不足減衰 ζ < 1）',
        tex: 'x(t) = \\frac{\\dot{x}(0)}{\\omega_d}e^{-\\zeta\\omega_n t}\\sin\\omega_d t',
      },
      {
        label: '不減衰系のデュアメル積分（ζ = 0）',
        tex: 'x(t) = \\frac{1}{m\\omega_n}\\int_0^t P(\\tau)\\sin\\omega_n(t-\\tau)\\,d\\tau',
      },
    ],
    checkPoints: [
      '衝撃の向きと座標 x の正の向きの符号を一致させる（問4-1・問4-2）。',
      '過減衰（ζ > 1）のときは特性方程式 mλ² + cλ + k = 0 の2実根で Ae^(λ₁t) + Be^(λ₂t) を立てる。',
    ],
    accentColor: 'purple',
  },
  {
    stepNumber: 4,
    title: '基礎・壁へ伝わる振動力と伝達率を評価する',
    description: (
      <>
        定常応答 <MathTex tex="x_f" /> を求めた後、基礎や壁に接続された要素が伝える反力を計算する。ばね接続なら{' '}
        <MathTex tex="|T_f| = k|x_f|" />、ダンパ接続なら{' '}
        <MathTex tex="|T_s| = c\omega|x_f|" />、ばね・ダンパ並列接続ならベクトル合成から伝達率{' '}
        <MathTex tex="T_f" /> を得る。
      </>
    ),
    formulas: [
      {
        label: 'ばね・ダンパ並列支持の振動伝達率（第8回補足資料）',
        tex: 'T_f = \\frac{|F|}{|P_0|} = \\sqrt{\\frac{1 + (2\\zeta\\eta)^2}{(1-\\eta^2)^2 + (2\\zeta\\eta)^2}}',
      },
      {
        label: '単一要素の伝達力振幅（固定壁側）',
        tex: '|T_f| = k|x_f|\\;\\text{（ばね接続）},\\qquad |T_s| = c\\omega|x_f|\\;\\text{（ダンパ接続）}',
      },
    ],
    checkPoints: [
      '第8回資料の伝達率曲線は η = √2 で全 ζ の曲線が交差し、η > √2 で防振効果（T_f < 1）が得られる。',
      '等価外力の係数 k や cω を最終式へ掛け忘れていないか、必ず次元（単位が N になるか）で検算する。',
    ],
    accentColor: 'emerald',
  },
];

/**
 * 第3章 演習問題全18問
 * - q3-1〜q3-9：中間問題集 第3章（問3-1〜問3-9）
 * - q3-10〜q3-15：中間問題集 第4章（問4-1〜問4-6）
 * - q3-16〜q3-18：中間問題集 第5章（問5-1〜問5-3）
 */
export const CH3_PROBLEMS: ProblemItem[] = [
  // ======================== 中間問題集 第3章：調和外力応答 ========================
  {
    id: 'q3-1',
    numberBadge: '中間 問3-1',
    title: '2つのばねで挟まれた系の強制変位応答',
    typeTags: ['調和外力', '強制変位', '不減衰'],
    sourceNote: '中間問題集 問3-1（原本表記：図2-1）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        図2-1に示すように、質量 <MathTex tex="m" /> の物体をばね定数 <MathTex tex="k_1" /> のばねで壁と接続し、さらにばね定数 <MathTex tex="k_2" /> のばねを介して <MathTex tex="x_0 = X_0\cos\omega t" /> の強制変位を与えた。このときの質量 <MathTex tex="m" /> の強制振動の振幅を求めよ。
      </p>
    ),
    diagram: <Diagram3_1 />,
    diagramCaption: '図2-1（原本図番）：壁にばね k₁、強制変位端にばね k₂ で接続した不減衰系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '運動方程式を立式して強制外力の形へ移項する',
        color: 'navy',
        content: (
          <>
            <p>
              物体の右向き変位を <MathTex tex="x" /> とすると、左ばね <MathTex tex="k_1" /> の伸びは <MathTex tex="x" />、右ばね <MathTex tex="k_2" /> の伸びは <MathTex tex="x_0 - x" /> である。
            </p>
            <MathTex
              tex="m\ddot{x} + k_1 x + k_2(x - X_0\cos\omega t) = 0 \implies m\ddot{x} + (k_1 + k_2)x = k_2 X_0\cos\omega t"
              display
            />
          </>
        ),
        warningBox: {
          title: '原本（問題集・解答集）の誤記について',
          content: (
            <ul className="list-disc pl-4 space-y-1">
              <li>
                問題集 p.8 の図番は「図2-1」となっていますが、第3章の冒頭図であり図3-1の誤植と思われます。
              </li>
              <li>
                配布解答集 p.12 では <MathTex tex="m\ddot{x}" /> のドットが <MathTex tex="m" /> の上に誤って印刷されています（正しくは <MathTex tex="m\ddot{x}" />）。
              </li>
              <li>
                問題文では強制変位振幅が大文字 <MathTex tex="X_0" /> ですが、解答集では小文字 <MathTex tex="x_0" /> と表記されています。
              </li>
            </ul>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '特解を仮定して振幅を求める',
        color: 'blue',
        content: (
          <>
            <p>
              不減衰系のため強制振動解を <MathTex tex="x_f = X\cos\omega t" /> と仮定して代入する。
            </p>
            <MathTex
              tex="(k_1 + k_2 - m\omega^2)X = k_2 X_0 \implies X = \frac{k_2 X_0}{k_1 + k_2 - m\omega^2}"
              display
            />
            <p>
              振幅は非負の大きさで表すため、絶対値を付けると <MathTex tex="\left|\dfrac{k_2 X_0}{k_1 + k_2 - m\omega^2}\right|" /> となる。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1">
        <MathTex tex="\left|\frac{k_2 X_0}{k_1 + k_2 - m\omega^2}\right|" display />
        <p className="text-xs text-slate-600 text-center">
          ※配布解答集の表記：<MathTex tex="\dfrac{k_2 x_0}{k_1 + k_2 - m\omega^2}" />（符号・絶対値・大文字 <MathTex tex="X_0" /> に注意）
        </p>
      </div>
    ),
    answerNote: '配布解答集 p.12 参照。ω² > (k₁+k₂)/m では位相が π ずれて分母が負になるため、振幅の大きさは絶対値で表す。',
  },

  {
    id: 'q3-2',
    numberBadge: '中間 問3-2',
    title: '天井ダンパ強制変位と振幅制限の減衰係数条件',
    typeTags: ['強制変位', 'ダッシュポット', '数値計算'],
    sourceNote: '中間問題集 問3-2（図3-2）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図3-2のように、質量 <MathTex tex="m" /> の物体と床をばね定数 <MathTex tex="k" /> のばねで接続し、物体と天井を減衰係数 <MathTex tex="c" /> のダッシュポットにより接続した。床は動かないものとし、天井には <MathTex tex="h\cos\omega t" />（<MathTex tex="t" /> は時間、<MathTex tex="h,\omega" /> は定数）の強制変位を与える。このとき、以下の問に答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            物体の鉛直上向きの変位を <MathTex tex="y" /> として、この系の運動方程式を表せ。なお、重力は考慮しなくて良い。
          </li>
          <li>
            天井の強制変位による物体の振動の変位振幅 <MathTex tex="|y_f|" /> を表す式を示せ。（答だけでも良い。）
          </li>
          <li>
            <MathTex tex="m = 10.0\,\text{kg}" />、<MathTex tex="k = 4.0\times 10^3\,\text{N/m}" />、<MathTex tex="\omega = 40\,\text{rad/s}" /> である場合について、物体の変位振幅が天井の強制変位の振幅の <MathTex tex="4/5" /> 以下となるための減衰係数 <MathTex tex="c" /> の条件を求めよ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram3_2 />,
    diagramCaption: '図3-2：天井の強制変位 h cos ωt にダンパ c で接続された系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 相対速度から運動方程式を立式する',
        color: 'navy',
        content: (
          <>
            <p>
              天井の変位を <MathTex tex="y_0 = h\cos\omega t" /> とすると、その速度は <MathTex tex="\dot{y}_0 = -h\omega\sin\omega t" /> である。ばね力 <MathTex tex="-ky" /> とダッシュポットの抵抗力 <MathTex tex="-c(\dot{y} - \dot{y}_0)" /> が物体に働く。
            </p>
            <MathTex
              tex="m\ddot{y} + c(\dot{y} + h\omega\sin\omega t) + ky = 0 \implies m\ddot{y} + c\dot{y} + ky = -ch\omega\sin\omega t"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 等価外力振幅 P₀ = chω として変位振幅を求める',
        color: 'blue',
        content: (
          <>
            <p>
              右辺の調和外力の振幅は <MathTex tex="P_0 = ch\omega" /> である（<MathTex tex="-\sin\omega t" /> は <MathTex tex="\cos\omega t" /> と位相がずれるだけで定常振幅は同じ）。
            </p>
            <MathTex
              tex="|y_f| = \frac{ch\omega}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}"
              display
            />
          </>
        ),
        warningBox: {
          title: '配布解答集 p.13 の誤記について',
          content: (
            <>
              配布解答集 p.13 の(2)最終式では分母が <MathTex tex="\sqrt{(k - m\omega)^2 + (c\omega)^2}" /> と印刷されており、<MathTex tex="\omega" /> の2乗（<MathTex tex="m\omega^2" />）が抜けています。正しくは <MathTex tex="\sqrt{(k - m\omega^2)^2 + (c\omega)^2}" /> です（(3)の計算では正しく <MathTex tex="m\omega^2" /> が使われています）。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 振幅比条件 |y_f| ≤ (4/5)h を c について解く',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="\frac{ch\omega}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}} \le \frac{4}{5}h"
              display
            />
            <p>
              <MathTex tex="h > 0" /> で割り両辺を2乗すると、
            </p>
            <MathTex
              tex="25c^2\omega^2 \le 16(k - m\omega^2)^2 + 16c^2\omega^2 \implies 9c^2\omega^2 \le 16(k - m\omega^2)^2"
              display
            />
            <MathTex
              tex="c \le \left|\frac{4(k - m\omega^2)}{3\omega}\right| = \left|\frac{4(4.0\times 10^3 - 10.0\times 40^2)}{3\times 40}\right| = \frac{4\times 12000}{120} = 400\,\text{N}\cdot\text{s/m}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-2 text-sm">
        <p>
          (1) <MathTex tex="m\ddot{y} + c\dot{y} + ky = -ch\omega\sin\omega t" />
        </p>
        <p>
          (2) <MathTex tex="|y_f| = \dfrac{ch\omega}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}" />
        </p>
        <p>
          (3) <MathTex tex="c \le 400\,\text{N}\cdot\text{s/m}" />（<MathTex tex="0 \le c \le 400\,\text{N}\cdot\text{s/m}" />）
        </p>
      </div>
    ),
    answerNote: '配布解答集 p.12〜13 参照。解答集の単位表記「N/m/s」は N/(m/s) = N·s/m と同義。',
  },

  {
    id: 'q3-3',
    numberBadge: '中間 問3-3',
    title: '並列ばね・ダンパ＋強制変位系の応答と最大振幅',
    typeTags: ['調和外力', '強制変位', '最大振幅'],
    sourceNote: '中間問題集 問3-3（図3-3）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図3-3のように、質量 <MathTex tex="m" /> の物体の一端をばね定数 <MathTex tex="k" /> のばねと減衰係数 <MathTex tex="c" /> のダッシュポットにより壁と接続し、物体の他端に接続したばね定数 <MathTex tex="k" /> のばねを介して <MathTex tex="A_0\cos\omega t" /> の強制変位を与える。このとき、以下の問いに答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の運動方程式を導出せよ。</li>
          <li>
            強制変位による強制振動解を <MathTex tex="A_0,\omega,m,k,c" /> を用いて表せ。（講義資料として配布した解を公式として利用して良い。運動方程式を解く場合は、解を <MathTex tex="x_f = X_1\cos\omega t + X_2\sin\omega t" /> と仮定するとよい。）
          </li>
          <li>
            強制振動の振幅の最大値と、そのときの外力の振動数 <MathTex tex="\omega" /> を求めよ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram3_3 />,
    diagramCaption: '図3-3：左壁に並列 (k, c)、右端ばね k に強制変位 A₀ cos ωt を与えた系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 左右のばねとダンパの力をまとめて立式する',
        color: 'navy',
        content: (
          <MathTex
            tex="m\ddot{x} + c\dot{x} + kx + k(x - A_0\cos\omega t) = 0 \implies m\ddot{x} + c\dot{x} + 2kx = kA_0\cos\omega t"
            display
          />
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 等価剛性 2k・外力振幅 kA₀ として特解を求める',
        color: 'blue',
        content: (
          <>
            <p>
              第6回補足資料の公式において剛性を <MathTex tex="2k" />、外力振幅を <MathTex tex="P_0 = kA_0" /> に置き換える。
            </p>
            <MathTex
              tex="x_f = \frac{kA_0}{\sqrt{(2k - m\omega^2)^2 + (c\omega)^2}}\cos(\omega t - \varphi),\quad \tan\varphi = \frac{c\omega}{2k - m\omega^2}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 分母の根号内を平方完成して最小値を求める',
        color: 'emerald',
        content: (
          <>
            <p>
              分子 <MathTex tex="kA_0" /> は <MathTex tex="\omega" /> に依存しないため、根号内 <MathTex tex="f(\omega^2)" /> が最小のとき振幅は最大になる。
            </p>
            <MathTex
              tex="(2k - m\omega^2)^2 + (c\omega)^2 = m^2\omega^4 - (4mk - c^2)\omega^2 + 4k^2 = \left(m\omega^2 - \frac{4mk - c^2}{2m}\right)^2 + c^2\left(\frac{2k}{m} - \frac{c^2}{4m^2}\right)"
              display
            />
            <p>
              よって、<MathTex tex="m\omega^2 = 2k - \dfrac{c^2}{2m}" /> のとき最小（<MathTex tex="c^2 < 4mk" /> の場合）。
            </p>
            <MathTex
              tex="\omega = \sqrt{\frac{2k}{m} - \frac{c^2}{2m^2}},\qquad |x_f|_{\max} = \frac{kA_0}{c\sqrt{\dfrac{2k}{m} - \dfrac{c^2}{4m^2}}}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-2 text-sm">
        <p>
          (1) <MathTex tex="m\ddot{x} + c\dot{x} + 2kx = kA_0\cos\omega t" />
        </p>
        <p>
          (2){' '}
          <MathTex tex="x_f = \dfrac{kA_0}{\sqrt{(2k - m\omega^2)^2 + (c\omega)^2}}\cos(\omega t - \varphi)" />
          （ただし <MathTex tex="\varphi = \tan^{-1}\!\left(\dfrac{c\omega}{2k - m\omega^2}\right)" />、<MathTex tex="0 < \varphi < \pi" />）
        </p>
        <p>
          (3) 最大振幅 <MathTex tex="|x_f|_{\max} = \dfrac{kA_0}{c\sqrt{\dfrac{2k}{m} - \dfrac{c^2}{4m^2}}}" />、角振動数{' '}
          <MathTex tex="\omega = \sqrt{\dfrac{2k}{m} - \dfrac{c^2}{2m^2}}" />
        </p>
      </div>
    ),
    answerNote: '配布解答集 p.13 参照。なお √ 内が正となる条件 4mk > c²（すなわち ζ < 1/√2）のときに正の ω で共振ピークが現れる。',
  },

  {
    id: 'q3-4',
    numberBadge: '中間 問3-4',
    title: '減衰1自由度系の固有値・共振振動数・最大振幅',
    typeTags: ['調和外力', '共振', '数値計算'],
    sourceNote: '中間問題集 問3-4（図3-4）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図3-4(a)のように、質量 <MathTex tex="m = 1.00\,\text{kg}" /> の物体をばね定数 <MathTex tex="k = 100\,\text{N/m}" /> のばねと減衰係数 <MathTex tex="c = 10.0\,\text{Ns/m}" /> の粘性減衰器を介して床と接続した。以下の問いに答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の不減衰固有角振動数はいくらか。</li>
          <li>この系の減衰比はいくらか。</li>
          <li>この系の減衰固有角振動数はいくらか。</li>
        </ol>
        <p className="text-sm">
          次に、図3-4(b)のように、この系に振幅 <MathTex tex="P_0 = 3.00\,\text{N}" /> の調和外力を与えるとき、以下の問いに答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm" start={4}>
          <li>物体の振動振幅が最大となる調和外力の振動数はいくらか。</li>
          <li>(4)のときの物体の振動振幅はいくらか。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram3_4 />,
    diagramCaption: '図3-4：(a) 自由振動系、(b) 調和外力 P₀ cos ωt を加えた系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1)〜(3) 自由振動の基本パラメータを算出する',
        color: 'navy',
        content: (
          <div className="space-y-1">
            <MathTex tex="\omega_n = \sqrt{\frac{k}{m}} = \sqrt{\frac{100}{1.00}} = 10.0\,\text{rad/s}" display />
            <MathTex tex="\zeta = \frac{c}{2\sqrt{mk}} = \frac{10.0}{2\sqrt{1.00\times 100}} = 0.500" display />
            <MathTex tex="\omega_d = \omega_n\sqrt{1-\zeta^2} = 10.0\sqrt{1 - 0.5^2} = 5\sqrt{3} \approx 8.66\,\text{rad/s}" display />
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(4) 振動振幅が最大となる外力角振動数 ω を求める',
        color: 'blue',
        content: (
          <MathTex
            tex="\omega = \omega_n\sqrt{1 - 2\zeta^2} = 10.0\sqrt{1 - 2\times 0.5^2} = 5\sqrt{2} \approx 7.07\,\text{rad/s}"
            display
          />
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(5) 最大振幅 |X|_max を求める',
        color: 'emerald',
        content: (
          <>
            <p>
              静的たわみは <MathTex tex="x_{\mathrm{st}} = P_0 / k = 3.00 / 100 = 0.0300\,\text{m}" />、<MathTex tex="2\zeta = 1.00" /> であるから、
            </p>
            <MathTex
              tex="|X|_{\max} = \frac{x_{\mathrm{st}}}{2\zeta\sqrt{1-\zeta^2}} = \frac{3.00}{100}\cdot\frac{1}{\sqrt{1 - 0.5^2}} = \frac{\sqrt{3}}{50}\,\text{m} \approx 0.0346\,\text{m}\;(3.46\,\text{cm})"
              display
            />
          </>
        ),
        warningBox: {
          title: '配布解答集 p.14 の小数点誤記について',
          content: (
            <>
              配布解答集 p.14 の(5)では分数 <MathTex tex="\dfrac{\sqrt{3}}{50}" /> まで正しいですが、直後の近似値が <MathTex tex="(\approx 3.46)" /> と印刷されています。正しくは <MathTex tex="\dfrac{\sqrt{3}}{50} \approx 0.0346\,\text{m}" />（<MathTex tex="3.46\,\text{cm}" />・<MathTex tex="34.6\,\text{mm}" />）です。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <div className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
        <p>(1) <MathTex tex="\omega_n = 10.0\,\text{rad/s}" /></p>
        <p>(2) <MathTex tex="\zeta = 0.5" />（<MathTex tex="0.500" />）</p>
        <p>(3) <MathTex tex="\omega_d = 5\sqrt{3} \approx 8.66\,\text{rad/s}" /></p>
        <p>(4) <MathTex tex="\omega = 5\sqrt{2} \approx 7.07\,\text{rad/s}" /></p>
        <p className="sm:col-span-2">
          (5) <MathTex tex="|X|_{\max} = \dfrac{\sqrt{3}}{50}\,\text{m} \approx 0.0346\,\text{m}" />（配布解答集では <MathTex tex="\approx 3.46" /> と誤記）
        </p>
      </div>
    ),
    answerNote: '配布解答集 p.13〜14 参照。ω_n = 10.0 > ω_d ≈ 8.66 > ω_r ≈ 7.07 の大小関係は減衰系の検算として覚えておくと便利。',
  },

  {
    id: 'q3-5',
    numberBadge: '中間 問3-5',
    title: '床振動計測装置（地震計モデル）の相対変位応答',
    typeTags: ['強制変位', '相対変位', '計測器'],
    sourceNote: '中間問題集 問3-5（図3-5）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図3-5は床の振動を計測する装置の模式図である。水平な床の上に台と物体があり、台は床に固定されている。物体は台とばね定数 <MathTex tex="k" /> のばねと減衰係数 <MathTex tex="c" /> の粘性減衰器を介して接続されている。物体にはペンが取り付けられており、台上の紙に物体の動きを記録できるようになっている。物体と床の間には摩擦はないものとして、以下の問いに答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>物体の変位を <MathTex tex="x" />、床の変位を <MathTex tex="x_0" /> として、物体の運動方程式を示せ。</li>
          <li>台の端から見たペン先の位置を <MathTex tex="x_r" /> とし、<MathTex tex="x_r" /> を <MathTex tex="x" /> と <MathTex tex="x_0" /> を用いて表せ。</li>
        </ol>
        <p className="text-sm">
          以下では床の動きを <MathTex tex="x_0 = A\cos\omega t" /> の調和振動とし、<MathTex tex="x" /> と <MathTex tex="x_0" /> を用いずに答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm" start={3}>
          <li>ペン先の位置 <MathTex tex="x_r" /> に関しての運動方程式を示せ。</li>
          <li>ペン先の位置 <MathTex tex="x_r" /> の振動振幅を求めよ。</li>
          <li>ペン先の位置 <MathTex tex="x_r" /> の振幅が最も大きくなる床の角振動数 <MathTex tex="\omega" /> を求めよ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram3_5 />,
    diagramCaption: '図3-5：床 x₀ と台上のペン先相対変位 x_r = x - x₀ の関係',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1)(2) 絶対変位での運動方程式と相対変位の定義',
        color: 'navy',
        content: (
          <>
            <MathTex tex="m\ddot{x} + c(\dot{x} - \dot{x}_0) + k(x - x_0) = 0" display />
            <p>台は床と一緒に動くので、台の端から見たペン先の相対変位は次式となる。</p>
            <MathTex tex="x_r = x - x_0" display />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(3) 相対変位 x_r で運動方程式を書き換える',
        color: 'blue',
        content: (
          <>
            <p>
              <MathTex tex="\ddot{x} = \ddot{x}_r + \ddot{x}_0" /> および <MathTex tex="\ddot{x}_0 = -A\omega^2\cos\omega t" /> を代入する。
            </p>
            <MathTex
              tex="m(\ddot{x}_r + \ddot{x}_0) + c\dot{x}_r + kx_r = 0 \implies m\ddot{x}_r + c\dot{x}_r + kx_r = m\omega^2 A\cos\omega t"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(4)(5) 定常振幅と最大振幅となる角振動数 ω',
        color: 'emerald',
        content: (
          <>
            <p>等価外力振幅 <MathTex tex="P_0 = m\omega^2 A" /> より、相対変位の定常振幅は次の通り。</p>
            <MathTex
              tex="|x_r| = \frac{m\omega^2 A}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}} = \frac{mA}{\sqrt{\left(\dfrac{k}{\omega^2} - m\right)^2 + \left(\dfrac{c}{\omega}\right)^2}}"
              display
            />
            <p>
              <MathTex tex="u = 1/\omega^2" /> とおいて根号内を平方完成すると、
            </p>
            <MathTex
              tex="\left(ku - m\right)^2 + c^2 u = \left(ku - \frac{2mk - c^2}{2k}\right)^2 + m^2 - \left(\frac{2mk - c^2}{2k}\right)^2"
              display
            />
            <p>
              したがって <MathTex tex="\dfrac{1}{\omega^2} = \dfrac{2mk - c^2}{2k^2}" /> のとき分母が最小（<MathTex tex="2mk > c^2" /> すなわち <MathTex tex="\zeta < 1/\sqrt{2}" /> の場合）となり、
            </p>
            <MathTex tex="\omega = \sqrt{\frac{2k^2}{2mk - c^2}} = \frac{\omega_n}{\sqrt{1 - 2\zeta^2}}" display />
          </>
        ),
        warningBox: {
          title: '配布解答集 p.14 の軽微な表記揺れ',
          content: (
            <>
              解答集(4)の途中式では強制振動解が <MathTex tex="\sin(\omega t + \phi)" /> と書かれていますが、右辺が <MathTex tex="\cos\omega t" /> のため正しくは <MathTex tex="\cos(\omega t - \varphi)" /> です。振幅の最終式は同一です。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm">
        <p>(1) <MathTex tex="m\ddot{x} + c(\dot{x} - \dot{x}_0) + k(x - x_0) = 0" /></p>
        <p>(2) <MathTex tex="x_r = x - x_0" /></p>
        <p>(3) <MathTex tex="m\ddot{x}_r + c\dot{x}_r + kx_r = m\omega^2 A\cos\omega t" /></p>
        <p>(4) <MathTex tex="|x_r| = \dfrac{m\omega^2 A}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}" /></p>
        <p>(5) <MathTex tex="\omega = \sqrt{\dfrac{2k^2}{2mk - c^2}}" /></p>
      </div>
    ),
    answerNote: '配布解答集 p.14〜15 参照。高振動数域（η ≫ 1）では |x_r| → A となり床変位振幅をそのまま計測できる（地震計の原理）。',
  },

  {
    id: 'q3-6',
    numberBadge: '中間 問3-6',
    title: '上下2ダンパ構成の天井強制変位応答と減衰条件',
    typeTags: ['強制変位', '2ダンパ', '原本誤記注意'],
    sourceNote: '中間問題集 問3-6（図3-6）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図3-6のように、質量 <MathTex tex="m" /> の物体と床をばね定数 <MathTex tex="k" /> のばねと減衰係数 <MathTex tex="c" /> の粘性減衰器で接続し、物体と天井を減衰係数 <MathTex tex="c" /> の粘性減衰器により接続した。床は動かないものとし、天井には <MathTex tex="H\cos\omega t" />（<MathTex tex="t" /> は時間、<MathTex tex="H,\omega" /> は定数）の強制変位を与える。このとき、以下の問いに答えよ。なお、重力ははたらかないものとする。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>物体の鉛直上向きの変位を <MathTex tex="x" /> として、この系の運動方程式を表せ。</li>
          <li>天井の強制変位による物体の振動の変位振幅 <MathTex tex="|x_f|" /> を表す式を示せ。</li>
          <li>
            <MathTex tex="m = 3.00\,\text{kg}" />、<MathTex tex="k = 500\,\text{N/m}" />、<MathTex tex="c = 10.0\,\text{Ns/m}" /> である場合について、強制変位による物体の変位振幅が最大となる外力の振動数 <MathTex tex="\omega" /> を求めよ。有効数字は3桁とせよ。
          </li>
          <li>
            <MathTex tex="m = 3.00\,\text{kg}" />、<MathTex tex="k = 500\,\text{N/m}" />、<MathTex tex="\omega = 20\,\text{rad/s}" /> である場合について、物体の変位振幅が天井の強制変位の振幅の <MathTex tex="1/3" /> 以下となるための減衰係数 <MathTex tex="c" /> の値の条件を求めよ。有効数字は3桁とせよ。
          </li>
          <li>
            <MathTex tex="m = 10.0\,\text{kg}" />、<MathTex tex="k = 4.0\times 10^3\,\text{N/m}" />、<MathTex tex="\omega = 40\,\text{rad/s}" /> である場合について、物体の変位振幅が天井の強制変位の振幅の <MathTex tex="4/5" /> 以下となるための減衰係数 <MathTex tex="c" /> の条件を求めよ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram3_6 />,
    diagramCaption: '図3-6：天井ダンパ c と床並列 (k, c) を持つ2ダンパ系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1)(2) ダンパ2個の減衰項を合計して運動方程式・振幅を求める',
        color: 'navy',
        content: (
          <>
            <p>床側ダンパの抵抗力 <MathTex tex="c\dot{x}" /> と天井側ダンパの抵抗力 <MathTex tex="c\{\dot{x} - (-H\omega\sin\omega t)\}" /> の両方が働くため、左辺の減衰係数は <MathTex tex="2c" /> となる。</p>
            <MathTex
              tex="m\ddot{x} + c\dot{x} + c\left(\dot{x} - \frac{d}{dt}(H\cos\omega t)\right) + kx = 0 \implies m\ddot{x} + 2c\dot{x} + kx = -cH\omega\sin\omega t"
              display
            />
            <MathTex
              tex="|x_f| = \frac{cH\omega}{\sqrt{(k - m\omega^2)^2 + (2c\omega)^2}}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(3)(4) 振幅最大角振動数と 1/3 以下の条件',
        color: 'blue',
        content: (
          <>
            <p>(3) 分母と分子を <MathTex tex="\omega" /> で割ると、</p>
            <MathTex
              tex="|x_f| = \frac{cH}{\sqrt{\left(\dfrac{k}{\omega} - m\omega\right)^2 + (2c)^2}}"
              display
            />
            <p>分母の最小は <MathTex tex="k/\omega = m\omega" /> のときなので、</p>
            <MathTex tex="\omega = \sqrt{\frac{k}{m}} = \sqrt{\frac{500}{3.00}} \approx 12.9\,\text{rad/s}" display />
            <p>(4) <MathTex tex="|x_f| \le H/3" /> を2乗して整理すると、</p>
            <MathTex
              tex="9c^2\omega^2 \le (k - m\omega^2)^2 + 4c^2\omega^2 \implies 5c^2\omega^2 \le (k - m\omega^2)^2"
              display
            />
            <MathTex
              tex="c \le \left|\frac{k - m\omega^2}{\sqrt{5}\,\omega}\right| = \left|\frac{500 - 3.00\times 20^2}{\sqrt{5}\times 20}\right| = \frac{700}{20\sqrt{5}} = 7\sqrt{5} \approx 15.7\,\text{N}\cdot\text{s/m}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(5) 4/5 以下の条件（原本誤記と厳密式の比較確認）',
        color: 'amber',
        content: (
          <>
            <p>
              図3-6の(2)式をそのまま <MathTex tex="|x_f| \le \dfrac{4}{5}H" /> に代入すると、次のようになる。
            </p>
            <MathTex
              tex="\frac{cH\omega}{\sqrt{(k - m\omega^2)^2 + (2c\omega)^2}} \le \frac{4}{5}H"
              display
            />
            <p>
              この不等式では、分母に <MathTex tex="(2c\omega)^2" /> があるため、任意の <MathTex tex="c \ge 0" /> に対して
              <MathTex tex="\dfrac{|x_f|}{H} \le \dfrac{c\omega}{2c\omega} = \dfrac{1}{2} = 0.5 < \dfrac{4}{5} = 0.8" /> が常に成り立つ（2乗すると <MathTex tex="-39c^2\omega^2 \le 16(k - m\omega^2)^2" /> となり上限なし）。
            </p>
          </>
        ),
        warningBox: {
          title: '重要：配布解答集 p.15 の(5)における転記誤記について',
          content: (
            <ul className="list-disc pl-4 space-y-1">
              <li>
                配布解答集 p.15 の(5)は、問3-2(3)と同一の式（分母が <MathTex tex="(c\omega)^2" />・右辺が <MathTex tex="\frac{4}{5}h" />）が誤って転記されており、<MathTex tex="c \le 400\,\text{N/m/s}" /> と記載されています。
              </li>
              <li>
                図3-6はダンパが2個（合計減衰係数 <MathTex tex="2c" />）あるため、もし問3-2(3)の式に <MathTex tex="c \to 2c" /> を置換すると <MathTex tex="2c \le 400 \Rightarrow c \le 200\,\text{Ns/m}" />（このとき実際の振幅比は <MathTex tex="0.4" />）となります。
              </li>
              <li>
                一方、図3-6の正確な(2)式（分子 <MathTex tex="cH\omega" />・分母に <MathTex tex="(2c\omega)^2" />）を厳密に解くと、<strong>すべての <MathTex tex="c \ge 0" /></strong> で <MathTex tex="|x_f|/H < 1/2 < 4/5" /> を満たします。試験では誘導・配点に応じて原本の式と厳密式の違いに注意し、必要なら教授へ確認してください。
              </li>
            </ul>
          ),
        },
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm">
        <p>(1) <MathTex tex="m\ddot{x} + 2c\dot{x} + kx = -cH\omega\sin\omega t" /></p>
        <p>(2) <MathTex tex="|x_f| = \dfrac{cH\omega}{\sqrt{(k - m\omega^2)^2 + (2c\omega)^2}}" /></p>
        <p>(3) <MathTex tex="\omega \approx 12.9\,\text{rad/s}" /></p>
        <p>(4) <MathTex tex="c \le 15.7\,\text{N}\cdot\text{s/m}" /></p>
        <p>
          (5) 厳密には<strong>すべての <MathTex tex="c \ge 0" /></strong>（常に <MathTex tex="|x_f|/H < 0.5 < 0.8" />）<br />
          <span className="text-xs text-slate-600">
            ※問3-2(3)の式へ <MathTex tex="2c" /> を代入した比較値：<MathTex tex="2c \le 400 \Rightarrow c \le 200\,\text{Ns/m}" /> ／ 配布解答集 p.15 の記載値：<MathTex tex="c \le 400\,\text{N/m/s}" />
          </span>
        </p>
      </div>
    ),
    answerNote: '配布解答集 p.15 参照。問3-6(5)は問題文の数値設定と配布解答集の転記ミスにより解釈が分かれる箇所のため、必ず原本確認事項としてチェックすること。',
  },

  {
    id: 'q3-7',
    numberBadge: '中間 問3-7',
    title: '定常振幅と減衰比からばね定数・共振振動数を逆算',
    typeTags: ['調和外力', '逆算', '数値計算'],
    sourceNote: '中間問題集 問3-7（図3-7）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図3-7のような1自由度振動系において、物体に対して上下方向に振幅 <MathTex tex="0.1\,\text{N}" />、振動数 <MathTex tex="1\,\text{rad/s}" /> の調和外力を加えたとき、定常状態における物体の振動振幅は <MathTex tex="\dfrac{1}{10\sqrt{7}}\,\text{m}" /> であった。このとき、以下の問いに答えよ。なお、物体の質量は <MathTex tex="1\,\text{kg}" />、この系の減衰比は <MathTex tex="0.5" /> であるものとせよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>ばねのばね定数を求めよ。</li>
          <li>振幅倍率が最大となる調和外力の角振動数はいくらか。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram3_7 />,
    diagramCaption: '図3-7：質量 1 kg・減衰比 ζ = 0.5 の1自由度減衰系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 減衰係数を k で表し、振幅式に代入して2次方程式を解く',
        color: 'navy',
        content: (
          <>
            <p>
              <MathTex tex="m = 1\,\text{kg}" />、<MathTex tex="\zeta = 0.5" /> より、
              <MathTex tex="c = 2\zeta\sqrt{mk} = 2\times 0.5\times\sqrt{1\cdot k} = \sqrt{k}" />。
            </p>
            <MathTex
              tex="\frac{1}{10\sqrt{7}} = \frac{0.1}{\sqrt{(k - 1\cdot 1^2)^2 + (\sqrt{k}\cdot 1)^2}} \implies (k - 1)^2 + k = 7"
              display
            />
            <MathTex
              tex="k^2 - k - 6 = 0 \implies (k + 2)(k - 3) = 0"
              display
            />
            <p><MathTex tex="k > 0" /> より <MathTex tex="k = 3\,\text{N/m}" />。</p>
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 共振角振動数 ω = ω_n √(1 - 2ζ²) を計算する',
        color: 'emerald',
        content: (
          <>
            <MathTex tex="\omega_n = \sqrt{\frac{k}{m}} = \sqrt{3}\,\text{rad/s}" display />
            <MathTex
              tex="\omega = \omega_n\sqrt{1 - 2\zeta^2} = \sqrt{3}\sqrt{1 - 2(0.5)^2} = \sqrt{1.5} \approx 1.225\,\text{rad/s}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1 text-sm">
        <p>(1) <MathTex tex="k = 3\,\text{N/m}" /></p>
        <p>(2) <MathTex tex="\omega = \sqrt{1.5}\,\text{rad/s} \approx 1.225\,\text{rad/s}" /></p>
      </div>
    ),
    answerNote: '配布解答集 p.15〜16 参照（解答集は単位 N/m, rad/s を省略して記載）。',
  },

  {
    id: 'q3-8',
    numberBadge: '中間 問3-8',
    title: '不減衰・減衰時の振幅倍率から k と c を同定',
    typeTags: ['振幅倍率', '逆算', '数値計算'],
    sourceNote: '中間問題集 問3-8（図3-8）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図3-8(a)のように、質量 <MathTex tex="1.0\,\text{kg}" /> の物体をばねで床から支持した系において、物体に上下方向に振動数 <MathTex tex="6.0\,\text{rad/s}" /> の調和外力を加えたとき、定常状態における物体の振動の振幅倍率は <MathTex tex="4.0" /> であった。このとき、以下の問いに答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>ばねのばね定数を求めよ。</li>
          <li>
            図3-8(b)のようにダンパを追加すると振幅倍率が <MathTex tex="2.0" /> になった。このとき、ダンパの減衰係数はいくらか。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram3_8 />,
    diagramCaption: '図3-8：(a) 不減衰系（倍率 4.0）、(b) ダンパ追加系（倍率 2.0）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 不減衰の振幅倍率から振動数比 η とばね定数 k を求める',
        color: 'navy',
        content: (
          <>
            <p>
              <MathTex tex="\omega_n = \sqrt{k / 1.0} = \sqrt{k}" /> より <MathTex tex="\eta = 6.0 / \sqrt{k}" />。配布解答集では <MathTex tex="\eta < 1" /> 側として解いている。
            </p>
            <MathTex
              tex="\frac{1}{1 - \eta^2} = 4.0 \implies \eta^2 = \frac{3}{4} \implies \frac{36}{k} = \frac{3}{4} \implies k = 48\,\text{N/m}"
              display
            />
          </>
        ),
        warningBox: {
          title: '数学的な別解（η > 1 の場合）の補足',
          content: (
            <>
              振幅倍率を絶対値 <MathTex tex="\left|\dfrac{1}{1-\eta^2}\right| = 4.0" /> で考えると、<MathTex tex="\eta > 1" /> 側にも <MathTex tex="\eta^2 = 5/4 \Rightarrow k = 28.8\,\text{N/m}" />（そのときの(2)は <MathTex tex="c \approx 2.08\,\text{Ns/m}" />）という解が存在します。試験では講義解答（<MathTex tex="\eta < 1" />：<MathTex tex="k = 48\,\text{N/m}" />、<MathTex tex="c = 2\sqrt{3}\,\text{Ns/m}" />）に準拠してください。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 減衰あり振幅倍率から ζ を求め、c を算出する',
        color: 'emerald',
        content: (
          <>
            <p><MathTex tex="\eta = \sqrt{3}/2" />（<MathTex tex="\eta^2 = 3/4" />）を代入する。</p>
            <MathTex
              tex="\frac{1}{\sqrt{\left(1 - \dfrac{3}{4}\right)^2 + \left(2\zeta\dfrac{\sqrt{3}}{2}\right)^2}} = 2.0 \implies \frac{1}{16} + 3\zeta^2 = \frac{1}{4} \implies \zeta = \frac{1}{4}"
              display
            />
            <MathTex
              tex="c = 2\zeta\sqrt{mk} = 2\cdot\frac{1}{4}\sqrt{1.0\times 48} = 2\sqrt{3}\,\text{Ns/m} \approx 3.5\,\text{Ns/m}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1 text-sm">
        <p>(1) <MathTex tex="k = 48\,\text{N/m}" /></p>
        <p>(2) <MathTex tex="c = 2\sqrt{3}\,\text{Ns/m}\;(\approx 3.5\,\text{Ns/m})" /></p>
      </div>
    ),
    answerNote: '配布解答集 p.16 参照。',
  },

  {
    id: 'q3-9',
    numberBadge: '中間 問3-9',
    title: '正弦波状路面を一定速度で走行する1自由度系',
    typeTags: ['強制変位', '重ね合わせ', '振動伝達率'],
    sourceNote: '中間問題集 問3-9（図3-9）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図3-9のように、質量 <MathTex tex="m" /> の質点とばね定数 <MathTex tex="k" /> のばねと減衰係数 <MathTex tex="c" /> のダンパで構成される1自由度振動系が振幅 <MathTex tex="Y_0" />、波長 <MathTex tex="L" /> の正弦波状の路面を一定の速度 <MathTex tex="V" /> で走行している。路面変位が <MathTex tex="0" /> で重力との釣り合い状態となっているときの物体の <MathTex tex="Y" /> 座標を <MathTex tex="y = 0" /> とし、以下の問いに答えよ。なお、点 O における路面の振幅は <MathTex tex="0" /> とする。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>点 P の <MathTex tex="Y" /> 座標を時間 <MathTex tex="t" /> の関数として表せ。</li>
          <li>質点の変位 <MathTex tex="y" /> に関する運動方程式を導出せよ。</li>
          <li>路面の振動に対する質点の振動の振幅倍率を導出せよ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram3_9 />,
    diagramCaption: '図3-9：振幅 Y₀・波長 L の正弦波路面を速度 V で走行するモデル',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 走行距離 x_P = Vt から路面高さを時間の関数にする',
        color: 'navy',
        content: (
          <MathTex
            tex="y_P(t) = Y_0\sin\left(\frac{2\pi}{L}x_P\right) = Y_0\sin\left(\frac{2\pi V}{L}t\right)"
            display
          />
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) ばねとダンパの力から運動方程式を立てる',
        color: 'blue',
        content: (
          <>
            <p>
              <MathTex tex="\dot{y}_P = Y_0\dfrac{2\pi V}{L}\cos\left(\dfrac{2\pi V}{L}t\right)" /> を用いると、
            </p>
            <MathTex
              tex="m\ddot{y} + c(\dot{y} - \dot{y}_P) + k(y - y_P) = 0 \implies m\ddot{y} + c\dot{y} + ky = cY_0\frac{2\pi V}{L}\cos\frac{2\pi V}{L}t + kY_0\sin\frac{2\pi V}{L}t"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 重ね合わせの原理で振幅倍率を導出する',
        color: 'emerald',
        content: (
          <>
            <p>
              <MathTex tex="\omega = \dfrac{2\pi V}{L}" /> とおくと、右辺第1項・第2項に対する定常応答 <MathTex tex="y_1, y_2" /> は同じ位相遅れ <MathTex tex="\varphi" /> をもつ直交成分になる。
            </p>
            <MathTex
              tex="y_1 = \frac{c\omega Y_0}{\sqrt{(k-m\omega^2)^2+(c\omega)^2}}\cos(\omega t - \varphi),\quad y_2 = \frac{kY_0}{\sqrt{(k-m\omega^2)^2+(c\omega)^2}}\sin(\omega t - \varphi)"
              display
            />
            <p>三角関数の合成により振幅をまとめると、</p>
            <MathTex
              tex="\left|\frac{y}{Y_0}\right| = \frac{\sqrt{k^2 + (c\omega)^2}}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}} = \frac{\sqrt{(kL^2)^2 + (2\pi LVc)^2}}{\sqrt{\bigl(kL^2 - m(2\pi V)^2\bigr)^2 + (2\pi LVc)^2}}"
              display
            />
          </>
        ),
        warningBox: {
          title: '配布解答集 p.17 の補足',
          content: (
            <>
              配布解答集では <MathTex tex="y_1, y_2" /> の式中で位相遅れ <MathTex tex="\varphi" /> を省略していますが、両成分とも同一の <MathTex tex="\varphi" /> だけ遅れるため合成振幅の最終式は完全に一致します。無次元形では振動伝達率 <MathTex tex="T_f" /> と同じ形です。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm">
        <p>(1) <MathTex tex="y_P = Y_0\sin\!\left(\dfrac{2\pi V}{L}t\right)" /></p>
        <p>
          (2) <MathTex tex="m\ddot{y} + c\dot{y} + ky = cY_0\dfrac{2\pi V}{L}\cos\!\left(\dfrac{2\pi V}{L}t\right) + kY_0\sin\!\left(\dfrac{2\pi V}{L}t\right)" />
        </p>
        <p>
          (3) <MathTex tex="\left|\dfrac{y}{y_0}\right| = \dfrac{\sqrt{(kL^2)^2 + (2\pi LVc)^2}}{\sqrt{\bigl(kL^2 - m(2\pi V)^2\bigr)^2 + (2\pi LVc)^2}}" />
        </p>
      </div>
    ),
    answerNote: '配布解答集 p.16〜17 参照。無次元表示では √((1+(2ζη)²)/((1-η²)²+(2ζη)²)) と一致。',
  },

  // ======================== 中間問題集 第4章：任意外力応答 ========================
  {
    id: 'q3-10',
    numberBadge: '中間 問4-1',
    title: '不減衰1自由度系のハンマー衝撃応答（インパルス）',
    typeTags: ['インパルス', '不減衰', '初期値'],
    sourceNote: '中間問題集 問4-1（図4-1）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図4-1のように、静止している1自由度振動系にハンマーで真上から衝撃力を与える。ハンマーにより衝撃が加わった時間を <MathTex tex="t = 0" />、ハンマーの衝撃により物体に加わる力積の大きさを <MathTex tex="D" /> とし、以下の問いに答えよ。なお、ハンマーにより力が加わっている時間は十分に短いものとする。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>衝撃が加わった後の運動方程式を示せ。</li>
          <li>衝撃が加わった直後の物体の速度を求めよ。</li>
          <li>
            (1)の運動方程式の一般解は以下の式で与えられる。
            <br />
            <MathTex tex="x(t) = a\cos\lambda t + b\sin\lambda t" />
            <br />
            衝撃が加わった後の物体の変位 <MathTex tex="x(t)" /> を <MathTex tex="m, k, D, t" /> を用いて表せ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram4_1 />,
    diagramCaption: '図4-1：不減衰系に真上から力積 D を加える衝撃モデル',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1)(2) 衝撃後の自由振動方程式と運動量変化',
        color: 'navy',
        content: (
          <>
            <p>衝撃は一瞬で終わるため、<MathTex tex="t > 0" /> は外力ゼロの不減衰自由振動である。</p>
            <MathTex tex="m\ddot{x} + kx = 0" display />
            <p>上向きが <MathTex tex="x" /> の正であり、ハンマーは真下（負の向き）へ力積 <MathTex tex="D" /> を与えるから、</p>
            <MathTex tex="mv_0 - m\cdot 0 = -D \implies v_0 = -\frac{D}{m}" display />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(3) 一般解を代入して λ, a, b を決定する',
        color: 'emerald',
        content: (
          <>
            <p><MathTex tex="x(t) = a\cos\lambda t + b\sin\lambda t" /> を運動方程式に代入すると、</p>
            <MathTex tex="(k - m\lambda^2)(a\cos\lambda t + b\sin\lambda t) = 0 \implies \lambda = \sqrt{\frac{k}{m}}" display />
            <p>初期条件 <MathTex tex="x(0) = 0,\ \dot{x}(0) = v_0 = -D/m" /> より、</p>
            <MathTex tex="a = 0,\qquad b\lambda = -\frac{D}{m} \implies b = -\frac{D}{\sqrt{mk}}" display />
            <MathTex tex="x(t) = -\frac{D}{\sqrt{mk}}\sin\sqrt{\frac{k}{m}}\,t" display />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1 text-sm">
        <p>(1) <MathTex tex="m\ddot{x} + kx = 0" /></p>
        <p>(2) <MathTex tex="v_0 = -\dfrac{D}{m}" /></p>
        <p>(3) <MathTex tex="x(t) = -\dfrac{D}{\sqrt{mk}}\sin\sqrt{\dfrac{k}{m}}\,t" /></p>
      </div>
    ),
    answerNote: '配布解答集 p.17 参照（解答集の途中式「ẋ = (0) = v₀」は「ẋ(0) = v₀」の誤植）。',
  },

  {
    id: 'q3-11',
    numberBadge: '中間 問4-2',
    title: '減衰1自由度系のハンマー衝撃応答（不足減衰・過減衰）',
    typeTags: ['インパルス', '過減衰', '原本誤記注意'],
    sourceNote: '中間問題集 問4-2（図4-2・見出し抜け）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図4-2のように、静止している1自由度振動系にハンマーで真上から衝撃力を与える。ハンマーにより衝撃が加わった時間を <MathTex tex="t = 0" />、ハンマーの衝撃により物体に加わる力積の大きさを <MathTex tex="12\,\text{Ns}" /> とし、以下の問いに答えよ。なお、ハンマーにより力が加わっている時間は十分に短いものとする。また、変位応答は虚数単位を含まない形で答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            ハンマーの衝撃が加わった直後の（<MathTex tex="t = 0" /> の直後）の物体の変位 <MathTex tex="x(0)" /> と速度 <MathTex tex="\dot{x}(0)" /> を求めよ。
          </li>
          <li>
            <MathTex tex="m = 4.0\,\text{kg}" />、<MathTex tex="k = 169\,\text{N/m}" />、<MathTex tex="c = 20\,\text{Ns/m}" /> である場合の <MathTex tex="t > 0" /> における物体の変位応答 <MathTex tex="x(t)" /> を求めよ。
          </li>
          <li>
            <MathTex tex="m = 2.0\,\text{kg}" />、<MathTex tex="k = 72\,\text{N/m}" />、<MathTex tex="c = 26\,\text{Ns/m}" /> である場合の <MathTex tex="t > 0" /> における物体の変位応答 <MathTex tex="x(t)" /> を求めよ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram4_2 />,
    diagramCaption: '図4-2：減衰系に真上から力積 12 Ns を加える衝撃モデル',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 衝撃直後の初期条件（符号の整合に注意）',
        color: 'amber',
        content: (
          <p>
            図4-2では上向きが <MathTex tex="x" /> の正で、ハンマーは真上から下向き（負方向）へ力積 <MathTex tex="12\,\text{Ns}" /> を加えるため、厳密な初期条件は{' '}
            <MathTex tex="x(0) = 0,\ \dot{x}(0) = -\dfrac{12}{m}" /> である。
          </p>
        ),
        warningBox: {
          title: '原本（問題集 p.11・解答集 p.18）の誤記・符号不整合について',
          content: (
            <ul className="list-disc pl-4 space-y-1">
              <li>
                問題集 p.11 には「<strong>問4-2</strong>」の枠見出しが抜けており、問4-1の直後に本文が続いています。
              </li>
              <li>
                配布解答集 p.18 の(1)では <MathTex tex="\dot{x}(0) = 12/m" />（正符号）と記載していますが、(2)(3)の連立方程式では下向き衝撃として <MathTex tex="-12/4.0" />・<MathTex tex="-12/2.0" />（負符号）を用いて解答しています。
              </li>
              <li>
                解答集 p.18 の(3)で特性根の分母が <MathTex tex="2\times 1.0" /> と誤植されていますが、正しくは <MathTex tex="2\times 2.0" /> であり、算出された根 <MathTex tex="\lambda_1 = -9.0,\ \lambda_2 = -4.0" /> 自体は正しい値です。
              </li>
            </ul>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 不足減衰（ζ < 1）の場合の変位応答',
        color: 'blue',
        content: (
          <>
            <MathTex
              tex="\zeta = \frac{20}{2\sqrt{4.0\times 169}} = \frac{5}{13} \approx 0.385 < 1\quad\text{（不足減衰）}"
              display
            />
            <MathTex
              tex="\zeta\omega_n = \frac{5}{13}\cdot\frac{13}{2} = 2.5,\qquad \omega_d = \frac{13}{2}\sqrt{1 - \left(\frac{5}{13}\right)^2} = 6.0\,\text{rad/s}"
              display
            />
            <p>
              <MathTex tex="x(t) = e^{-2.5t}(a\cos 6.0t + b\sin 6.0t)" /> に <MathTex tex="x(0) = 0,\ \dot{x}(0) = -12/4.0 = -3.0" /> を代入すると、
              <MathTex tex="a = 0,\ 6.0b = -3.0 \Rightarrow b = -0.5" />。
            </p>
            <MathTex tex="x(t) = -0.5 e^{-2.5t}\sin 6.0t\,\text{m}" display />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 過減衰（ζ > 1）の場合の変位応答',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="\zeta = \frac{26}{2\sqrt{2.0\times 72}} = \frac{13}{12} \approx 1.08 > 1\quad\text{（過減衰）}"
              display
            />
            <MathTex
              tex="\lambda_{1,2} = \frac{-26 \pm \sqrt{26^2 - 4\times 2.0\times 72}}{2\times 2.0} = \frac{-26 \pm 10}{4} = -4.0,\;-9.0"
              display
            />
            <p>
              <MathTex tex="x(t) = Ae^{-9.0t} + Be^{-4.0t}" /> に <MathTex tex="x(0) = 0,\ \dot{x}(0) = -12/2.0 = -6.0" /> を代入すると、
            </p>
            <MathTex
              tex="\begin{cases} A + B = 0 \\ -9.0A - 4.0B = -6.0 \end{cases} \implies A = 1.2,\quad B = -1.2"
              display
            />
            <MathTex tex="x(t) = 1.2\left(e^{-9.0t} - e^{-4.0t}\right)\,\text{m}" display />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm">
        <p>
          (1) 下向き衝撃として <MathTex tex="x(0) = 0,\ \dot{x}(0) = -\dfrac{12}{m}" />
          <span className="text-xs text-slate-600 ml-2">（配布解答集(1)は <MathTex tex="12/m" /> と表記）</span>
        </p>
        <p>(2) <MathTex tex="x(t) = -0.5 e^{-2.5t}\sin 6.0t\,\text{m}" /></p>
        <p>(3) <MathTex tex="x(t) = 1.2\left(e^{-9.0t} - e^{-4.0t}\right)\,\text{m}" /></p>
      </div>
    ),
    answerNote: '配布解答集 p.18 参照。試験問題で過減衰が出題された際は、sin/cos ではなく実指数関数 Ae^(λ₁t) + Be^(λ₂t) で答えること（「虚数単位を含まない形で答えよ」の意図）。',
  },

  {
    id: 'q3-12',
    numberBadge: '中間 問4-3',
    title: 'インパルス応答波形から減衰比・固有角振動数を同定',
    typeTags: ['対数減衰率', '減衰比', '数値計算'],
    sourceNote: '中間問題集 問4-3（図4-3）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図4-3のような1自由度振動系において、インパルス応答を計測したところ、最初に変位 <MathTex tex="x" /> が極大値をとってから次の極大値を迎えるまでの時間は <MathTex tex="2.00\,\text{s}" /> であり、最初の極大値に比べて次の極大値は <MathTex tex="95\%" /> の大きさとなっていた。このとき、以下の問いに答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の減衰比はいくらか。</li>
          <li>この系の不減衰固有角振動数はいくらか。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram4_3 />,
    diagramCaption: '図4-3：インパルス応答を計測する1自由度減衰系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 対数減衰率 δ から減衰比 ζ を求める',
        color: 'navy',
        content: (
          <>
            <MathTex tex="\delta = \ln\frac{100}{95} \approx 0.0513" display />
            <MathTex
              tex="\zeta = \frac{\delta}{\sqrt{\delta^2 + (2\pi)^2}} = \sqrt{\frac{\delta^2}{\delta^2 + (2\pi)^2}} \approx 0.0082"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 減衰周期から ω_d を求め、ω_n へ換算する',
        color: 'emerald',
        content: (
          <>
            <MathTex tex="\omega_d = \frac{2\pi}{2.00} = \pi\,\text{rad/s}" display />
            <MathTex
              tex="\omega_n = \frac{\omega_d}{\sqrt{1 - \zeta^2}} = \frac{\pi}{\sqrt{1 - 0.0082^2}} \approx 3.1417\,\text{rad/s}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1 text-sm">
        <p>(1) <MathTex tex="\zeta \approx 0.0082" /></p>
        <p>(2) <MathTex tex="\omega_n \approx 3.1417\,\text{rad/s}" /></p>
      </div>
    ),
    answerNote: '配布解答集 p.18〜19 参照。δ が非常に小さいときは ζ ≈ δ/(2π) ≒ 0.00816 とほぼ一致する。',
  },

  {
    id: 'q3-13',
    numberBadge: '中間 問4-4',
    title: '不減衰1自由度系の方形波1波応答（デュアメル積分）',
    typeTags: ['任意外力', '方形波', 'デュアメル積分'],
    sourceNote: '中間問題集 問4-4（図4-4）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        図4-4(a)のような不減衰1自由度振動系に、図4-4(b)で示す方形波1波を外力として与えるとき、<MathTex tex="t > t_1" /> における物体の変位応答 <MathTex tex="x(t)" /> を求めよ。
      </p>
    ),
    diagram: <Diagram4_4 />,
    diagramCaption: '図4-4：(a) 不減衰系、(b) 0 ≤ t ≤ t₁ で大きさ P₀ の方形波1波',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '外力 P(τ) を区間分割してデュアメル積分を立式する',
        color: 'navy',
        content: (
          <>
            <p>
              減衰がない（<MathTex tex="\zeta = 0,\ \omega_d = \omega_n" />）ため、事前配布資料のたたみ込み積分は次の形になる。
            </p>
            <MathTex
              tex="x(t) = \int_0^t P(\tau)\frac{1}{m\omega_n}\sin\omega_n(t - \tau)\,d\tau = \int_0^{t_1} \frac{P_0}{m\omega_n}\sin\omega_n(t - \tau)\,d\tau + \int_{t_1}^t 0\,d\tau"
              display
            />
          </>
        ),
        warningBox: {
          title: '配布解答集 p.19 の軽微な表記揺れ',
          content: (
            <>
              解答集の積分式内では <MathTex tex="P(t)" /> と書かれていますが、積分変数は <MathTex tex="\tau" /> のため <MathTex tex="P(\tau)" /> が正確です。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '積分を実行し mω_n² = k で整理する',
        color: 'emerald',
        content: (
          <MathTex
            tex="x(t) = \frac{P_0}{m\omega_n}\left[\frac{\cos\omega_n(t - \tau)}{\omega_n}\right]_0^{t_1} = \frac{P_0}{m\omega_n^2}\bigl\{\cos\omega_n(t - t_1) - \cos\omega_n t\bigr\} = \frac{P_0}{k}\bigl\{\cos\omega_n(t - t_1) - \cos\omega_n t\bigr\}"
            display
          />
        ),
      },
    ],
    answerContent: (
      <MathTex tex="x(t) = \frac{P_0}{k}\bigl\{\cos\omega_n(t - t_1) - \cos\omega_n t\bigr\}" display />
    ),
    answerNote: '配布解答集 p.19 参照。この結果は問4-6（残留振動をゼロにする条件）でそのまま再利用する。',
  },

  {
    id: 'q3-14',
    numberBadge: '中間 問4-5',
    title: '不減衰1自由度系の三角波1波応答（デュアメル積分）',
    typeTags: ['任意外力', '三角波', 'デュアメル積分'],
    sourceNote: '中間問題集 問4-5（図4-5）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        図4-5のような不減衰1自由度振動系に、図4-5(b)に示すような三角波1波を外力 <MathTex tex="P" /> として与える。つり合い位置からの物体の変位を <MathTex tex="x" /> とし、<MathTex tex="t > T" /> における物体の変位応答 <MathTex tex="x(t)" /> を求めよ。
      </p>
    ),
    diagram: <Diagram4_5 />,
    diagramCaption: '図4-5：(a) 不減衰系、(b) 0 ≤ t ≤ T で直線減少する三角波1波',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '三角波外力を式で表してデュアメル積分に代入する',
        color: 'navy',
        content: (
          <>
            <p>
              <MathTex tex="0 \le \tau \le T" /> で <MathTex tex="P(\tau) = P_0\!\left(1 - \dfrac{\tau}{T}\right)" />、<MathTex tex="\tau > T" /> で <MathTex tex="P(\tau) = 0" />。
            </p>
            <MathTex
              tex="x(t) = \int_0^T P_0\left(1 - \frac{\tau}{T}\right)\frac{1}{m\omega_n}\sin\omega_n(t - \tau)\,d\tau + \int_T^t 0\,d\tau"
              display
            />
          </>
        ),
        warningBox: {
          title: '原本の軽微な誤記について',
          content: (
            <ul className="list-disc pl-4 space-y-1">
              <li>問題文の「図5に示すような」は「図4-5(b)に示すような」の誤植です。</li>
              <li>配布解答集 p.19 の本文「<MathTex tex="t > t_1" /> における」は問4-4からの転記で、正しくは「<MathTex tex="t > T" /> における」です。</li>
            </ul>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '部分積分で計算し mω_n² = k でまとめる',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="\int_0^T \left(1 - \frac{\tau}{T}\right)\sin\omega_n(t - \tau)\,d\tau = \left[\left(1 - \frac{\tau}{T}\right)\frac{\cos\omega_n(t - \tau)}{\omega_n}\right]_0^T + \frac{1}{\omega_n T}\int_0^T \cos\omega_n(t - \tau)\,d\tau"
              display
            />
            <MathTex
              tex="= -\frac{\cos\omega_n t}{\omega_n} + \frac{1}{\omega_n T}\left[-\frac{\sin\omega_n(t - \tau)}{\omega_n}\right]_0^T = -\frac{\cos\omega_n t}{\omega_n} + \frac{1}{\omega_n^2 T}\bigl\{\sin\omega_n t - \sin\omega_n(t - T)\bigr\}"
              display
            />
            <p><MathTex tex="\dfrac{P_0}{m\omega_n}" /> を掛けて <MathTex tex="m\omega_n^2 = k" /> で整理すると、</p>
            <MathTex
              tex="x(t) = \frac{P_0}{k}\left\{-\cos\omega_n t + \frac{1}{\omega_n T}\bigl(\sin\omega_n t - \sin\omega_n(t - T)\bigr)\right\}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <MathTex
        tex="x(t) = \frac{P_0}{k}\left\{-\cos\omega_n t + \frac{1}{\omega_n T}\bigl(\sin\omega_n t - \sin\omega_n(t - T)\bigr)\right\}"
        display
      />
    ),
    answerNote: '配布解答集 p.19 参照。τ の微分・積分時のマイナス符号（-ω_n で割る点）のミスに注意。',
  },

  {
    id: 'q3-15',
    numberBadge: '中間 問4-6',
    title: '方形波終了後に物体が全く振動しない加振時間条件',
    typeTags: ['任意外力', 'ステップ波形', '原本誤記注意'],
    sourceNote: '中間問題集 問4-6（図4-6）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        図4-6(a)のように質量 <MathTex tex="m" /> の物体をばね定数 <MathTex tex="k" /> のばねを介して壁と接続し、物体には時刻 <MathTex tex="0" /> から <MathTex tex="T_1" /> の間、一定の大きさ <MathTex tex="F_0" /> の図4-6(b)のような強制外力を加える。このとき、時刻 <MathTex tex="T_1" /> 以降物体が全く振動しないための <MathTex tex="T_1" /> の条件を求めよ。なお、時刻 <MathTex tex="0" /> において物体はばねが自然長となる位置で静止していたものとする。
      </p>
    ),
    diagram: <Diagram4_6 />,
    diagramCaption: '図4-6：(a) 水平ばね質量系、(b) 0〜T₁ のステップ状方形波外力 F₀',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '問4-4 の結果を適用する',
        color: 'navy',
        content: (
          <>
            <p>
              問4-4の結果において <MathTex tex="P_0 = F_0,\ t_1 = T_1" /> とおくと、<MathTex tex="t > T_1" /> における変位は次式となる。
            </p>
            <MathTex
              tex="x(t) = \frac{F_0}{k}\bigl\{\cos\omega_n(t - T_1) - \cos\omega_n t\bigr\} = \frac{2F_0}{k}\sin\frac{\omega_n T_1}{2}\sin\left(\omega_n t - \frac{\omega_n T_1}{2}\right)"
              display
            />
          </>
        ),
        warningBox: {
          title: '配布解答集 p.19 の誤記について',
          content: (
            <>
              配布解答集 p.19 には「<strong>問4-6の結果</strong>において」と書かれていますが、正しくは「<strong>問4-4の結果</strong>において」の誤記です。また、「<MathTex tex="n" /> は整数」とありますが、加振時間 <MathTex tex="T_1 > 0" /> より厳密には「<MathTex tex="n" /> は<strong>正の整数</strong>」です。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '時刻 t に依らず x(t) = 0 となる条件を求める',
        color: 'emerald',
        content: (
          <MathTex
            tex="\cos\omega_n(t - T_1) = \cos\omega_n t \iff \omega_n T_1 = 2n\pi \implies T_1 = \frac{2n\pi}{\omega_n}\quad (n = 1, 2, 3, \dots)"
            display
          />
        ),
      },
    ],
    answerContent: (
      <MathTex tex="T_1 = \frac{2n\pi}{\omega_n}\quad\text{（}n\text{ は正の整数）}" display />
    ),
    answerNote: '配布解答集 p.19 参照（解答集は「nは整数」）。物理的には固有周期 T_n = 2π/ω_n の整数倍だけ力を加えると、終了瞬間に変位 0・速度 0 に戻って残留振動が消える。',
  },

  // ======================== 中間問題集 第5章：振動力の伝達 ========================
  {
    id: 'q3-16',
    numberBadge: '中間 問5-1',
    title: '不減衰系の床強制変位とばね伝達力',
    typeTags: ['振動伝達', '強制変位', '不減衰'],
    sourceNote: '中間問題集 問5-1（図5-1）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図5-1のような1自由度振動系において、振幅 <MathTex tex="h" />、振動数 <MathTex tex="\omega" /> で床を上下方向に加振する。このとき、以下の問いに答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>物体の変位応答を <MathTex tex="m, k, h, \omega" /> を用いて表せ。</li>
          <li>ばねの伸びを <MathTex tex="m, k, h, \omega" /> を用いて表せ。</li>
          <li>ばねを介して床に伝わる振動力の振幅を <MathTex tex="m, k, h, \omega" /> を用いて表せ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram5_1 />,
    diagramCaption: '図5-1：床の強制変位 x₀ = h cos ωt による不減衰加振',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 運動方程式から定常変位応答を求める',
        color: 'navy',
        content: (
          <>
            <MathTex
              tex="m\ddot{x} + k(x - h\cos\omega t) = 0 \implies m\ddot{x} + kx = kh\cos\omega t"
              display
            />
            <p>等価外力振幅 <MathTex tex="P_0 = kh" /> より、</p>
            <MathTex
              tex="x = x_{\mathrm{st}}\frac{1}{1 - \eta^2}\cos\omega t = \frac{kh}{k - m\omega^2}\cos\omega t"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2)(3) ばねの伸び Δx と床に伝わる振動力 |F| を求める',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="\Delta x = x - x_0 = \frac{kh}{k - m\omega^2}\cos\omega t - h\cos\omega t = \frac{m\omega^2}{k - m\omega^2}h\cos\omega t"
              display
            />
            <MathTex
              tex="F = k\Delta x = \frac{km\omega^2}{k - m\omega^2}h\cos\omega t \implies |F| = \left|\frac{km\omega^2}{k - m\omega^2}\right|h"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm">
        <p>(1) <MathTex tex="x = \dfrac{kh}{k - m\omega^2}\cos\omega t" /></p>
        <p>(2) <MathTex tex="\Delta x = \dfrac{m\omega^2}{k - m\omega^2}h\cos\omega t" /></p>
        <p>(3) <MathTex tex="|F| = \left|\dfrac{km\omega^2}{k - m\omega^2}\right|h" />（配布解答集は絶対値なし）</p>
      </div>
    ),
    answerNote: '配布解答集 p.20 参照。なお F = mω²x が成り立つため、床への伝達力は物体の慣性力の大きさに一致する。',
  },

  {
    id: 'q3-17',
    numberBadge: '中間 問5-2',
    title: 'ばね強制変位から左壁ダッシュポットへ伝わる力 T_s',
    typeTags: ['振動伝達', '強制変位', '原本誤記注意'],
    sourceNote: '中間問題集 問5-2（図5-2）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        図5-2のように、質量 <MathTex tex="m" /> の物体の一端を減衰係数 <MathTex tex="c" /> のダッシュポットにより壁と接続し、物体の他端に接続したばね定数 <MathTex tex="k" /> のばねを介して <MathTex tex="x_0" />（<MathTex tex="= h\cos\omega t" />）の強制変位を与えた。このとき、強制変位 <MathTex tex="x_0" /> によりダッシュポットを介して壁に伝わる力 <MathTex tex="T_s" /> の振幅を求めよ。
      </p>
    ),
    diagram: <Diagram5_2 />,
    diagramCaption: '図5-2：右端ばね k への強制変位と左壁ダンパ c の伝達力 T_s',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '運動方程式を立てて定常変位応答 x_f を求める',
        color: 'navy',
        content: (
          <>
            <MathTex
              tex="m\ddot{x} + c\dot{x} + k(x - h\cos\omega t) = 0 \implies m\ddot{x} + c\dot{x} + kx = kh\cos\omega t"
              display
            />
            <p>等価外力振幅は <MathTex tex="P_0 = kh" /> であるから、定常解は次式となる。</p>
            <MathTex
              tex="x_f = \frac{kh}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}\cos(\omega t - \varphi)"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: 'ダッシュポットの反作用力 T_s = cẋ_f の振幅を計算する',
        color: 'emerald',
        content: (
          <>
            <p>左壁は固定されているため、壁に伝わる力 <MathTex tex="T_s" /> の振幅は <MathTex tex="|T_s| = c\omega |x_f|" /> となる。</p>
            <MathTex
              tex="|T_s| = c\omega\cdot\frac{kh}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}} = \frac{ckh\omega}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}"
              display
            />
          </>
        ),
        warningBox: {
          title: '重要：配布解答集 p.20 の2箇所の脱字・誤記について',
          content: (
            <ul className="list-disc pl-4 space-y-1">
              <li>
                <strong>分子の <MathTex tex="k" /> 抜け</strong>：配布解答集では <MathTex tex="x_f" /> および <MathTex tex="|T_s|" /> の分子からばね定数 <MathTex tex="k" /> が抜けて <MathTex tex="\dfrac{ch\omega}{\dots}" /> と印刷されています。正しくは <MathTex tex="P_0 = kh" /> を反映した <MathTex tex="\dfrac{ckh\omega}{\dots}" /> です（次元検算でも <MathTex tex="k" /> がないと力の単位 N になりません）。
              </li>
              <li>
                <strong>分母の2乗抜け</strong>：配布解答集の分母根号内が <MathTex tex="\sqrt{(k - m\omega^2) + c\omega}" /> と印刷されています。正しくは <MathTex tex="\sqrt{(k - m\omega^2)^2 + (c\omega)^2}" /> です。
              </li>
            </ul>
          ),
        },
      },
    ],
    answerContent: (
      <div className="space-y-1">
        <MathTex tex="|T_s| = \frac{ckh\omega}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}" display />
        <p className="text-xs text-slate-600 text-center">
          ※配布解答集 p.20 の記載：<MathTex tex="|T_s| = \dfrac{ch\omega}{\sqrt{(k - m\omega^2) + c\omega}}" />（分子 <MathTex tex="k" /> および分母の各2乗が抜けている誤記）
        </p>
      </div>
    ),
    answerNote: '配布解答集 p.20 参照。試験では必ず正確な式（分子 ckhω、分母 √((k-mω²)²+(cω)²)）を記述し、単位が N になることを検算する。',
  },

  {
    id: 'q3-18',
    numberBadge: '中間 問5-3',
    title: 'ダンパ強制変位から左壁ばねへ伝わる力 T_f',
    typeTags: ['振動伝達', 'ダッシュポット', '強制変位'],
    sourceNote: '中間問題集 問5-3（図5-3）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図5-3のように、質量 <MathTex tex="m" /> の物体がばね定数 <MathTex tex="k" /> のばねを介して壁と接続された1自由度振動系において、粘性減衰器を介して振幅 <MathTex tex="A" />、振動数 <MathTex tex="\omega" /> の強制変位（<MathTex tex="x_0 = A\sin\omega t" />）を与える。時間を <MathTex tex="t" /> として、以下の問いに答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            物体が粘性減衰器から受ける力を、右向きを正として <MathTex tex="x, c, A, \omega, t" /> を用いて表せ。
          </li>
          <li>
            強制変位による物体の変位振幅を <MathTex tex="m, c, k, A, \omega" /> を用いて表せ。
          </li>
          <li>
            ばねを介して壁に伝わる振動力 <MathTex tex="T_f" /> の振幅を <MathTex tex="m, c, k, A, \omega" /> を用いて表せ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram5_3 />,
    diagramCaption: '図5-3：右端ダンパ c への強制変位と左壁ばね k の伝達力 T_f',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 粘性減衰器が物体に及ぼす力を求める',
        color: 'navy',
        content: (
          <>
            <p>
              強制変位の速度は <MathTex tex="\dot{x}_0 = A\omega\cos\omega t" /> である。物体が右端より速く右へ動く（<MathTex tex="\dot{x} > \dot{x}_0" />）とき、減衰器は物体を左向き（負）へ引くので、
            </p>
            <MathTex tex="F_c = -c(\dot{x} - A\omega\cos\omega t)" display />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2)(3) 運動方程式から変位振幅と壁への伝達力 T_f を求める',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="m\ddot{x} + c(\dot{x} - A\omega\cos\omega t) + kx = 0 \implies m\ddot{x} + c\dot{x} + kx = Ac\omega\cos\omega t"
              display
            />
            <p>等価外力振幅 <MathTex tex="P_0 = Ac\omega" /> より、変位振幅は次式となる。</p>
            <MathTex
              tex="|x_f| = \frac{Ac\omega}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}"
              display
            />
            <p>左壁に伝わる振動力はばねの反作用力 <MathTex tex="T_f = kx_f" /> であるから、その振幅は</p>
            <MathTex
              tex="|T_f| = k|x_f| = \frac{kAc\omega}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm">
        <p>(1) <MathTex tex="F_c = -c(\dot{x} - A\omega\cos\omega t)" /></p>
        <p>(2) <MathTex tex="|x_f| = \dfrac{Ac\omega}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}" /></p>
        <p>(3) <MathTex tex="|T_f| = \dfrac{kAc\omega}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}" /></p>
      </div>
    ),
    answerNote: '配布解答集 p.20〜21 参照（解答集(3)本文の「床に伝わる振動力 F」は「壁に伝わる振動力 T_f」の誤記）。問5-2の |T_s| と同じ式になるのは、力学的相反性（ばねとダンパを入れ替えても伝達力振幅が一致）の好例。',
  },
];
