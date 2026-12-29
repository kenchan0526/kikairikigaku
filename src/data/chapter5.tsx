import type { FlowchartStep, ProblemItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';
import {
  Diagram3_1,
  Diagram3_2Answer,
  Diagram3_2Problem,
  Diagram3_3,
  Diagram3_4,
  Diagram3_5,
  Diagram3_6,
  Diagram3_7,
  Diagram3_8,
  Diagram3_9,
  Diagram3_10,
  Diagram3_11,
  Diagram4_5,
  Diagram4_6,
} from '../components/diagrams/Chapter5Diagrams';

/**
 * 第5章 解法フロー（2自由度系の運動方程式・自由振動）
 * 準拠資料：2026年度 機械力学期末問題集 第3章・第4章、配布解答集、期末試験参考資料（事前公開版）
 */
export const CH5_FLOWCHART_STEPS: FlowchartStep[] = [
  {
    stepNumber: 1,
    title: '独立座標の選定と拘束条件の整理',
    description: (
      <>
        2自由度系を完全に記述する2つの独立座標（<MathTex tex="x_1, x_2" /> や <MathTex tex="x, \theta" /> など）と正の向きを決め、滑らずに転がる条件（<MathTex tex="x = \pm r\theta" />）や微小角近似（<MathTex tex="\sin\theta \approx \theta,\ 1-\cos\theta \approx \theta^2/2" />）を整理する。
      </>
    ),
    checkPoints: [
      '回転角の正の向き（時計回り／反時計回り）を図と照合して符号ミスを防ぐ。',
      'ばねやダンパの接続点変位は、並進変位と回転による変位の合成で丁寧に求める。',
    ],
    accentColor: 'navy',
  },
  {
    stepNumber: 2,
    title: 'T, U, D とラグランジュ方程式による行列立式',
    description: (
      <>
        運動エネルギ <MathTex tex="T" />・ポテンシャルエネルギ <MathTex tex="U" />・散逸エネルギ <MathTex tex="D" /> を独立座標で表し、ラグランジュの運動方程式から対称な行列形式にまとめる。
      </>
    ),
    formulas: [
      {
        label: '2自由度自由振動の行列方程式',
        tex: '\\mathbf{M}\\begin{bmatrix}\\ddot{q}_1\\\\\\ddot{q}_2\\end{bmatrix} + \\mathbf{C}\\begin{bmatrix}\\dot{q}_1\\\\\\dot{q}_2\\end{bmatrix} + \\mathbf{K}\\begin{bmatrix}q_1\\\\q_2\\end{bmatrix} = \\begin{bmatrix}0\\\\0\\end{bmatrix}',
      },
    ],
    checkPoints: [
      '保存系（減衰なし）では質量行列 M と剛性行列 K は必ず対称行列になる。',
      '半定系（壁に拘束されていない系）では K の行列式が 0 となり、剛体移動モード ω₁ = 0 が現れる。',
    ],
    accentColor: 'blue',
  },
  {
    stepNumber: 3,
    title: '振動数方程式から固有角振動数と固有モードを求める',
    description: (
      <>
        不減衰自由振動解 <MathTex tex="\mathbf{x} = \mathbf{X}\cos\lambda t" />（または <MathTex tex="\sin(\lambda t + \phi)" />）を代入し、非自明解条件 <MathTex tex="\det(-\mathbf{M}\lambda^2 + \mathbf{K}) = 0" /> から第1次・第2次固有角振動数（<MathTex tex="\omega_1 \le \omega_2" />）と振幅比を求める。
      </>
    ),
    formulas: [
      {
        label: '振動数方程式（固有値問題）',
        tex: '(-\\mathbf{M}\\lambda^2 + \\mathbf{K})\\mathbf{X} = \\mathbf{0},\\qquad \\det(-\\mathbf{M}\\lambda^2 + \\mathbf{K}) = 0',
      },
    ],
    checkPoints: [
      '固有角振動数は小さい方から第1次（ω₁）、第2次（ω₂）と番号付ける。',
      '固有モードベクトルは振幅比のみが意味を持つため、定数倍（例：[1, 0.5]ᵀ と [2, 1]ᵀ）は同一モード。',
    ],
    accentColor: 'purple',
  },
  {
    stepNumber: 4,
    title: 'モード重ね合わせ（または重心・相対座標）で初期値問題を解く',
    description: (
      <>
        一般解に初期変位・初期速度を代入し、各モードの係数・位相を決定する。自由水平面上の半定系では、重心座標 <MathTex tex="X" />（等速直線運動）と相対座標 <MathTex tex="x" />（単振動）へ分離すると簡潔に解ける。
      </>
    ),
    formulas: [
      {
        label: 'モード重ね合わせの一般解（2形式）',
        tex: '\\mathbf{x}(t) = \\alpha\\mathbf{u}_1\\sin(\\omega_1 t + \\phi_1) + \\beta\\mathbf{u}_2\\sin(\\omega_2 t + \\phi_2)',
      },
    ],
    checkPoints: [
      '初期変位が 0 なら φ₁ = φ₂ = 0（sin のみ）、初期速度が 0 なら φ₁ = φ₂ = π/2（cos のみ）。',
      '得られた解を t = 0 と運動方程式の両方に代入して必ず検算する。',
    ],
    accentColor: 'emerald',
  },
];

/**
 * 第5章 演習問題全17問（期末問題集 問3-1〜3-11, 問4-1〜4-6）
 */
export const CH5_PROBLEMS: ProblemItem[] = [
  // ========== 第3章：2自由度系の力学モデルと運動方程式（問3-1〜3-11） ==========
  {
    id: 'q5-1',
    numberBadge: '期末 問3-1',
    title: '3ばね直列・2質点系（ばね伸びを座標とする立式）',
    typeTags: ['運動方程式', 'ラグランジュ', '行列形式'],
    sourceNote: '期末問題集 問3-1（図3-1）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図3-1のように、ばね定数 <MathTex tex="k_1, k_2, k_3" /> の3つのばねで直列に接続された質量 <MathTex tex="m_1, m_2" /> の2つの物体からなる2自由度振動系について、ばね定数 <MathTex tex="k_1" /> と <MathTex tex="k_2" /> のばねのつり合いの状態からのばねの伸びをそれぞれ <MathTex tex="\delta_1, \delta_2" /> とするとき、以下の問に答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            この系の運動エネルギ <MathTex tex="T" /> およびポテンシャルエネルギ <MathTex tex="U" /> を <MathTex tex="m_1, m_2, k_1, k_2, k_3, \delta_1, \delta_2" /> を用いて表せ。
          </li>
          <li>
            この系の運動方程式を <MathTex tex="m_1, m_2, k_1, k_2, k_3, \delta_1, \delta_2" /> を用いて行列形式で示せ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram3_1 />,
    diagramCaption: '図3-1：3ばね直列・2質点系（ばね伸び δ₁, δ₂ を一般化座標に選ぶ）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '各物体の変位と k₃ の伸びを δ₁, δ₂ で表す',
        color: 'navy',
        content: (
          <>
            <p>
              左壁からの伸びの積み上げを考えると、質量 <MathTex tex="m_1, m_2" /> の右向き変位とばね <MathTex tex="k_3" /> の伸び <MathTex tex="\delta_3" /> は次式となる。
            </p>
            <MathTex
              tex="x_1 = \delta_1,\qquad x_2 = \delta_1 + \delta_2,\qquad \delta_3 = -(\delta_1 + \delta_2) = -\delta_1 - \delta_2"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(1) 運動エネルギ T とポテンシャルエネルギ U',
        color: 'blue',
        content: (
          <>
            <MathTex
              tex="T = \frac{1}{2}m_1\dot{\delta}_1^2 + \frac{1}{2}m_2(\dot{\delta}_1 + \dot{\delta}_2)^2"
              display
            />
            <MathTex
              tex="U = \frac{1}{2}k_1\delta_1^2 + \frac{1}{2}k_2\delta_2^2 + \frac{1}{2}k_3(-\delta_1 - \delta_2)^2"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(2) ラグランジュ方程式から行列形式を導く',
        color: 'emerald',
        content: (
          <>
            <p>
              <MathTex tex="L = T - U" /> をそれぞれ <MathTex tex="\dot{\delta}_i, \delta_i" /> で偏微分すると、
            </p>
            <MathTex
              tex="\begin{aligned} (m_1 + m_2)\ddot{\delta}_1 + m_2\ddot{\delta}_2 + (k_1 + k_3)\delta_1 + k_3\delta_2 &= 0 \\ m_2\ddot{\delta}_1 + m_2\ddot{\delta}_2 + k_3\delta_1 + (k_2 + k_3)\delta_2 &= 0 \end{aligned}"
              display
            />
            <p>絶対座標ではなく相対伸びを座標にしたため、質量行列と剛性行列の両方が連成する。</p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-2 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="T = \dfrac{1}{2}m_1\dot{\delta}_1^2 + \dfrac{1}{2}m_2(\dot{\delta}_1 + \dot{\delta}_2)^2,\quad U = \dfrac{1}{2}k_1\delta_1^2 + \dfrac{1}{2}k_2\delta_2^2 + \dfrac{1}{2}k_3(-\delta_1 - \delta_2)^2" />
        </div>
        <div>
          (2){' '}
          <MathTex
            tex="\begin{bmatrix}m_1 + m_2 & m_2 \\ m_2 & m_2\end{bmatrix}\begin{bmatrix}\ddot{\delta}_1 \\ \ddot{\delta}_2\end{bmatrix} + \begin{bmatrix}k_1 + k_3 & k_3 \\ k_3 & k_2 + k_3\end{bmatrix}\begin{bmatrix}\delta_1 \\ \delta_2\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
            display
          />
        </div>
      </div>
    ),
  },
  {
    id: 'q5-2',
    numberBadge: '期末 問3-2',
    title: '発電機・防振ゴム・鉄板の上下振動モデル化',
    typeTags: ['モデル化', '作図', '防振ゴム'],
    sourceNote: '期末問題集 問3-2（図3-2）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        図3-2のように、床の上に防振ゴムを敷き、その上に鉄板を置き、その上にさらに防振ゴムを敷き、その上に発電機を置いた。このとき、発電機本体の上下振動を表す力学モデルを図に示せ。なお、鉄板は剛体とみなせるものとする。
      </p>
    ),
    diagram: <Diagram3_2Problem />,
    diagramCaption: '図3-2：床・防振ゴム・鉄板・防振ゴム・発電機の積層構造',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '質量要素（剛体）を抽出する',
        color: 'navy',
        content: (
          <p>
            上下方向に振動する剛体として、上段の「発電機」と下段の「鉄板」の2つの質量要素がある（したがって2自由度系）。床は動かない固定面としてハッチングで表す。
          </p>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '防振ゴムをばねとダンパの並列要素に置き換える',
        color: 'blue',
        content: (
          <p>
            防振ゴムは元に戻ろうとする「弾性（ばね）」と振動エネルギを吸収する「減衰（粘性ダンパ）」の両方を併せ持つため、上下2層の防振ゴムをそれぞれ<strong>ばね＋ダンパの並列接続</strong>で表現する。
          </p>
        ),
        warningBox: {
          title: '原本解答図（解答集 p.9）の外力矢印に関する注記',
          content: (
            <>
              問題文には外力の明示はありませんが、配布解答集 p.9 の解答図には発電機本体の上面に上向き起振力 <MathTex tex="P_0\cos\omega t" /> の矢印が描かれています（回転機械の不つり合い等による加振を想定した表現）。以下の解答図は配布解答集 p.9 に忠実に再現しています。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <div className="space-y-2">
        <p className="text-xs sm:text-sm font-semibold text-navy-900">
          2自由度（発電機・鉄板）・上下2層のばね＋ダンパ並列モデル（配布解答集 p.9 準拠）：
        </p>
        <div className="bg-white rounded-xl p-2 border border-emerald-200 flex justify-center">
          <Diagram3_2Answer />
        </div>
      </div>
    ),
    answerNote: '質量・ばね・ダンパの記号（m₁, m₂, k₁, c₁ 等）および変位矢印は原本解答図に未記載のため省略。解析時は鉄板変位 x₁・発電機変位 x₂ を設定して立式する。',
  },
  {
    id: 'q5-3',
    numberBadge: '期末 問3-3',
    title: '転がり円柱 m₁ と台車 m₂ の減衰付き2自由度系',
    typeTags: ['運動方程式', '散逸エネルギ', '転がり'],
    sourceNote: '期末問題集 問3-3（図3-3）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図3-3のように、半径が <MathTex tex="r" /> で質量が <MathTex tex="m_1" /> の円柱の縁を質量 <MathTex tex="m_2" /> の物体とばね定数 <MathTex tex="k_1" /> のばねで接続し、円柱の中心から鉛直下向きに距離 <MathTex tex="r/2" /> の位置と壁を減衰係数 <MathTex tex="c_1" /> の粘性減衰器で水平に接続した。さらに、質量 <MathTex tex="m_2" /> の物体と壁をばね定数 <MathTex tex="k_2" /> と減衰係数 <MathTex tex="c_2" /> の粘性減衰器で接続した。円柱の中心の右向きの変位を <MathTex tex="x_1" />、円柱の回転角を時計回りに <MathTex tex="\theta" />、質量 <MathTex tex="m_2" /> の物体の右向きの変位を <MathTex tex="x_2" /> とし、以下の問に答えよ。なお、円柱と床は滑らずに転がるものとする。また、半径 <MathTex tex="R" />、質量 <MathTex tex="M" /> の円柱の慣性モーメント <MathTex tex="J" /> は、<MathTex tex="J = (1/2)MR^2" /> で与えられることを用いてよい。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            円柱の回転角 <MathTex tex="\theta" /> と円柱の中心の右向きの変位 <MathTex tex="x_1" /> の関係式を示せ。
          </li>
          <li>
            この系の運動エネルギ <MathTex tex="T" />、ポテンシャルエネルギ <MathTex tex="U" />、散逸エネルギ <MathTex tex="D" /> を、<MathTex tex="m_1, m_2, k_1, k_2, c_1, c_2, r, x_1, x_2" /> を用いて（<MathTex tex="\theta" /> は用いずに）それぞれ表せ。
          </li>
          <li>
            <MathTex tex="x_1, x_2" /> に関する運動方程式を導出し、行列形式で表せ。（<MathTex tex="\theta" /> は用いないこと）
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram3_3 />,
    diagramCaption: '図3-3：転がり円柱 m₁（c₁ 接続）と台車 m₂（k₁, k₂, c₂ 接続）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 転がり拘束条件と各点の水平変位',
        color: 'navy',
        content: (
          <>
            <p>円柱は時計回り正で滑らずに転がるから、</p>
            <MathTex tex="x_1 = r\theta \implies \theta = \frac{x_1}{r}" display />
            <ul className="list-disc pl-5 space-y-1 text-sm mt-1">
              <li>
                円柱の上縁（<MathTex tex="k_1" /> 接続点）の右向き変位：<MathTex tex="x_1 + r\theta = 2x_1" />
              </li>
              <li>
                円柱中心から下方 <MathTex tex="r/2" />（<MathTex tex="c_1" /> 接続点）の右向き変位：<MathTex tex="x_1 - \dfrac{r}{2}\theta = \dfrac{1}{2}x_1" />
              </li>
            </ul>
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) T, U, D を x₁, x₂ で表す',
        color: 'blue',
        content: (
          <>
            <MathTex
              tex="T = \frac{1}{2}m_1\dot{x}_1^2 + \frac{1}{2}\left(\frac{1}{2}m_1 r^2\right)\dot{\theta}^2 + \frac{1}{2}m_2\dot{x}_2^2 = \frac{1}{2}\left(\frac{3}{2}m_1\right)\dot{x}_1^2 + \frac{1}{2}m_2\dot{x}_2^2"
              display
            />
            <MathTex
              tex="U = \frac{1}{2}k_1\left\{x_2 - (x_1 + r\theta)\right\}^2 + \frac{1}{2}k_2 x_2^2 = \frac{1}{2}k_1(x_2 - 2x_1)^2 + \frac{1}{2}k_2 x_2^2"
              display
            />
            <MathTex
              tex="D = \frac{1}{2}c_1\left(\dot{x}_1 - \frac{r}{2}\dot{\theta}\right)^2 + \frac{1}{2}c_2\dot{x}_2^2 = \frac{1}{2}\left(\frac{1}{4}c_1\right)\dot{x}_1^2 + \frac{1}{2}c_2\dot{x}_2^2"
              display
            />
          </>
        ),
        warningBox: {
          title: '原本誤記：配布解答集 p.9 (2) の散逸エネルギ D',
          content: (
            <>
              配布解答集 p.9 の (2) では <MathTex tex="D = \frac{1}{2}\left(\frac{1}{4}c_1\right)^2\dot{x}_1^2 + \frac{1}{2}c_2\dot{x}_2^2" /> と括弧の外側に余分な2乗が付いていますが、次元・計算上正しくは <MathTex tex="D = \frac{1}{2}\left(\frac{1}{4}c_1\right)\dot{x}_1^2 + \frac{1}{2}c_2\dot{x}_2^2" /> です（(3) の運動方程式では正しく <MathTex tex="\frac{1}{4}c_1" /> が用いられています）。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) ラグランジュ方程式から行列形式を導く',
        color: 'emerald',
        content: (
          <MathTex
            tex="\begin{aligned} \frac{3}{2}m_1\ddot{x}_1 + \frac{1}{4}c_1\dot{x}_1 - 2k_1(x_2 - 2x_1) &= 0 \\ m_2\ddot{x}_2 + c_2\dot{x}_2 + k_1(x_2 - 2x_1) + k_2 x_2 &= 0 \end{aligned}"
            display
          />
        ),
      },
    ],
    answerContent: (
      <div className="space-y-2 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="x_1 = r\theta" />
        </div>
        <div>
          (2){' '}
          <MathTex
            tex="T = \frac{1}{2}\left(\frac{3}{2}m_1\right)\dot{x}_1^2 + \frac{1}{2}m_2\dot{x}_2^2,\quad U = \frac{1}{2}k_1(x_2 - 2x_1)^2 + \frac{1}{2}k_2 x_2^2"
            display
          />
          <MathTex
            tex="D = \frac{1}{2}\left(\frac{1}{4}c_1\right)\dot{x}_1^2 + \frac{1}{2}c_2\dot{x}_2^2"
            display
          />
          <p className="text-xs text-amber-900">
            （※配布解答集 p.9 には <MathTex tex="\left(\frac{1}{4}c_1\right)^2" /> と誤記あり）
          </p>
        </div>
        <div>
          (3){' '}
          <MathTex
            tex="\begin{bmatrix}\frac{3}{2}m_1 & 0 \\ 0 & m_2\end{bmatrix}\begin{bmatrix}\ddot{x}_1 \\ \ddot{x}_2\end{bmatrix} + \begin{bmatrix}\frac{1}{4}c_1 & 0 \\ 0 & c_2\end{bmatrix}\begin{bmatrix}\dot{x}_1 \\ \dot{x}_2\end{bmatrix} + \begin{bmatrix}4k_1 & -2k_1 \\ -2k_1 & k_1 + k_2\end{bmatrix}\begin{bmatrix}x_1 \\ x_2\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
            display
          />
        </div>
      </div>
    ),
  },
  {
    id: 'q5-4',
    numberBadge: '期末 問3-4',
    title: 'ばね付き台車と振り子（質量連成の解消）',
    typeTags: ['運動方程式', '質量連成', '座標変換'],
    sourceNote: '期末問題集 問3-4（図3-4）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図3-4のように、質量 <MathTex tex="m_1" /> の台車 A から長さ <MathTex tex="l" /> の糸を介して質量 <MathTex tex="m_2" /> のおもり B を吊るした。台車 A の釣り合い位置からの変位を <MathTex tex="x_1" />、糸の角度を <MathTex tex="\theta" /> とし、以下の問に答えよ。なお、<MathTex tex="\theta" /> は微小であるものとする。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の運動エネルギを示せ。</li>
          <li>この系のポテンシャルエネルギを示せ。</li>
          <li>この系の運動方程式を行列形式で示せ。</li>
          <li>
            質点 B の右向きの絶対変位を <MathTex tex="x_2" /> とおき、<MathTex tex="\theta" /> ではなく <MathTex tex="x_1" /> と <MathTex tex="x_2" /> を用いて運動方程式を立式することで、運動方程式において質量連成がなくなることを示せ。なお、必要であれば以下の近似を用いてよい。
            <MathTex tex="\frac{1 - \cos\theta}{\theta^2} \approx \frac{1}{2}" display />
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram3_4 />,
    diagramCaption: '図3-4：ばね k 付き台車 A と振り子おもり B（糸長さ l、微小角 θ）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 運動エネルギ T と (2) ポテンシャルエネルギ U',
        color: 'navy',
        content: (
          <>
            <p>
              おもり B の右向き変位は微小角のもとで <MathTex tex="x_2 = x_1 + l\sin\theta \approx x_1 + l\theta" />、鉛直上昇量は <MathTex tex="l(1 - \cos\theta)" /> である（鉛直速度 <MathTex tex="l\dot{\theta}\sin\theta" /> は2次の微小量として無視）。
            </p>
            <MathTex
              tex="T = \frac{1}{2}m_1\dot{x}_1^2 + \frac{1}{2}m_2(\dot{x}_1 + l\dot{\theta})^2"
              display
            />
            <MathTex
              tex="U = \frac{1}{2}kx_1^2 + m_2 g l(1 - \cos\theta)"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(3) (x₁, θ) 座標での行列運動方程式',
        color: 'blue',
        content: (
          <>
            <p>
              ラグランジュ方程式へ代入し <MathTex tex="\sin\theta \approx \theta" /> で線形化すると、質量行列に非対角成分 <MathTex tex="m_2 l" /> が現れる（質量連成）。
            </p>
            <MathTex
              tex="\begin{bmatrix}m_1 + m_2 & m_2 l \\ m_2 l & m_2 l^2\end{bmatrix}\begin{bmatrix}\ddot{x}_1 \\ \ddot{\theta}\end{bmatrix} + \begin{bmatrix}k & 0 \\ 0 & m_2 g l\end{bmatrix}\begin{bmatrix}x_1 \\ \theta\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
              display
            />
          </>
        ),
        warningBox: {
          title: '原本表記ゆれ：配布解答集 p.10 (3)',
          content: (
            <>
              配布解答集 p.10 の (3) の行列形式では、ベクトル成分の <MathTex tex="x_1" /> の添字が抜けて <MathTex tex="x, \ddot{x}" /> と表記されています。正しくは <MathTex tex="x_1, \ddot{x}_1" /> です。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 3',
        title: '(4) 絶対変位 (x₁, x₂) 座標で質量連成が消えることを確認',
        color: 'emerald',
        content: (
          <>
            <p>
              <MathTex tex="x_2 = x_1 + l\theta \implies \theta = (x_2 - x_1)/l" /> と <MathTex tex="1 - \cos\theta \approx \theta^2/2" /> を代入すると、
            </p>
            <MathTex
              tex="T = \frac{1}{2}m_1\dot{x}_1^2 + \frac{1}{2}m_2\dot{x}_2^2,\qquad U = \frac{1}{2}kx_1^2 + \frac{1}{2}m_2 g\frac{(x_2 - x_1)^2}{l}"
              display
            />
            <p>
              ラグランジュ方程式より質量行列が対角行列（非対角成分が 0）となり、質量連成がなくなる（代わりに剛性連成が生じる）。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-2 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="T = \dfrac{1}{2}m_1\dot{x}_1^2 + \dfrac{1}{2}m_2(\dot{x}_1 + l\dot{\theta})^2" />
        </div>
        <div>
          (2) <MathTex tex="U = \dfrac{1}{2}kx_1^2 + m_2 g l(1 - \cos\theta)" />
        </div>
        <div>
          (3){' '}
          <MathTex
            tex="\begin{bmatrix}m_1 + m_2 & m_2 l \\ m_2 l & m_2 l^2\end{bmatrix}\begin{bmatrix}\ddot{x}_1 \\ \ddot{\theta}\end{bmatrix} + \begin{bmatrix}k & 0 \\ 0 & m_2 g l\end{bmatrix}\begin{bmatrix}x_1 \\ \theta\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
            display
          />
        </div>
        <div>
          (4){' '}
          <MathTex
            tex="\begin{bmatrix}m_1 & 0 \\ 0 & m_2\end{bmatrix}\begin{bmatrix}\ddot{x}_1 \\ \ddot{x}_2\end{bmatrix} + \begin{bmatrix}k + \frac{m_2 g}{l} & -\frac{m_2 g}{l} \\ -\frac{m_2 g}{l} & \frac{m_2 g}{l}\end{bmatrix}\begin{bmatrix}x_1 \\ x_2\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
            display
          />
        </div>
      </div>
    ),
  },
  {
    id: 'q5-5',
    numberBadge: '期末 問3-5',
    title: '転がり円板 2m と倒立棒・錘 m の2自由度系',
    typeTags: ['運動方程式', '転がり', 'ラグランジュ'],
    sourceNote: '期末問題集 問3-5（図3-5）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図3-5のように、床の上に置いた質量 <MathTex tex="2m" /> の円板の中心を壁とばねで接続した。また、質量の無視できる長さ <MathTex tex="l" /> の棒の一端を床に対して回転可能なジョイントで固定し、他端に質量 <MathTex tex="m" /> の錘を取り付け、床から長さ <MathTex tex="b" /> の位置で壁と接続した。さらに、この棒の床から長さ <MathTex tex="a" /> の位置と円板の外周をばねで接続した。これらのばねのばね定数はいずれも <MathTex tex="k" /> である。円板の中心の右向きの変位を <MathTex tex="x_1" />、錘の変位を右向きに <MathTex tex="x_2" /> とし、以下の問いに答えよ。なお、床と円板は滑らないものとし、円板や棒の回転角は微小とする。また、円板の慣性モーメントは <MathTex tex="(2m)r^2/2" /> で表される。重力は考慮しなくてよい。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の運動エネルギを示せ。</li>
          <li>この系のポテンシャルエネルギを示せ。</li>
          <li>この系の運動方程式を求めよ。（※問題文の「<MathTex tex="x" /> 方向に関する」は <MathTex tex="x_1, x_2" /> に関する行列方程式の意）</li>
        </ol>
      </div>
    ),
    diagram: <Diagram3_5 />,
    diagramCaption: '図3-5：転がり円板 2m と倒立棒の錘 m を 3 つのばね k で結んだ系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '回転角 θ₁, θ₂ と x₁, x₂ の関係',
        color: 'navy',
        content: (
          <>
            <p>
              円板・棒の回転角をいずれも時計回り正として <MathTex tex="\theta_1, \theta_2" /> とおくと、
            </p>
            <MathTex tex="x_1 = r\theta_1,\qquad x_2 = l\theta_2" display />
            <p>
              円板上縁の右向き変位は <MathTex tex="x_1 + r\theta_1 = 2x_1" />、棒上の高さ <MathTex tex="a, b" /> の点の右向き変位はそれぞれ <MathTex tex="a\theta_2 = \frac{a}{l}x_2" />、<MathTex tex="b\theta_2 = \frac{b}{l}x_2" /> である。
            </p>
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(1) 運動エネルギ T と (2) ポテンシャルエネルギ U',
        color: 'blue',
        content: (
          <>
            <MathTex
              tex="T = \frac{1}{2}(2m)\dot{x}_1^2 + \frac{1}{2}\left(\frac{1}{2}\cdot 2mr^2\right)\dot{\theta}_1^2 + \frac{1}{2}m\dot{x}_2^2 = \frac{1}{2}(3m)\dot{x}_1^2 + \frac{1}{2}m\dot{x}_2^2"
              display
            />
            <MathTex
              tex="U = \frac{1}{2}kx_1^2 + \frac{1}{2}k\left(\frac{a}{l}x_2 - 2x_1\right)^2 + \frac{1}{2}k\left(\frac{b}{l}\right)^2 x_2^2"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) ラグランジュ方程式から行列形式を導く',
        color: 'emerald',
        content: (
          <MathTex
            tex="\begin{aligned} \frac{\partial U}{\partial x_1} &= kx_1 - 2k\left(\frac{a}{l}x_2 - 2x_1\right) = 5kx_1 - 2\frac{a}{l}kx_2 \\ \frac{\partial U}{\partial x_2} &= \frac{a}{l}k\left(\frac{a}{l}x_2 - 2x_1\right) + \left(\frac{b}{l}\right)^2 kx_2 = -2\frac{a}{l}kx_1 + \frac{a^2 + b^2}{l^2}kx_2 \end{aligned}"
            display
          />
        ),
      },
    ],
    answerContent: (
      <div className="space-y-2 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="T = \dfrac{1}{2}(3m)\dot{x}_1^2 + \dfrac{1}{2}m\dot{x}_2^2" />
        </div>
        <div>
          (2) <MathTex tex="U = \dfrac{1}{2}kx_1^2 + \dfrac{1}{2}k\left(\dfrac{a}{l}x_2 - 2x_1\right)^2 + \dfrac{1}{2}k\left(\dfrac{b}{l}\right)^2 x_2^2" />
        </div>
        <div>
          (3){' '}
          <MathTex
            tex="\begin{bmatrix}3m & 0 \\ 0 & m\end{bmatrix}\begin{bmatrix}\ddot{x}_1 \\ \ddot{x}_2\end{bmatrix} + \begin{bmatrix}5k & -2\frac{a}{l}k \\ -2\frac{a}{l}k & \frac{a^2 + b^2}{l^2}k\end{bmatrix}\begin{bmatrix}x_1 \\ x_2\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
            display
          />
        </div>
      </div>
    ),
    answerNote: '問題集本文(3)には「この系の x 方向に関する運動方程式を求めよ」と記載されていますが、解答集 p.10 では (x₁, x₂) の2自由度行列方程式として解答しています。',
  },
  {
    id: 'q5-6',
    numberBadge: '期末 問3-6',
    title: 'ばねで結ばれた2本の倒立振り子棒',
    typeTags: ['運動方程式', 'ラグランジュ', '回転座標'],
    sourceNote: '期末問題集 問3-6（図3-6）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        図3-6のように、錘の付いた軽い2本の棒がばねで接続された系について、棒の回転角をそれぞれ <MathTex tex="\theta_1, \theta_2" /> としてこの系の運動方程式を行列形式で示せ。なお、棒と床は滑ることがないものとし、重力は考慮しなくてよい。
      </p>
    ),
    diagram: <Diagram3_6 />,
    diagramCaption: '図3-6：ばね k₁, k₂, k₃ で結合された2本の棒（回転角 θ₁, θ₂ 時計回り正）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '運動エネルギ T とポテンシャルエネルギ U を立式する',
        color: 'navy',
        content: (
          <>
            <p>
              図3-6の記号（錘 <MathTex tex="m_1, m_2" />、支点からの距離 <MathTex tex="l_1, l_2" />、ばね接続距離 <MathTex tex="d_1, d_2, d_3, d_4" />）を用いると、微小回転角のもとで、
            </p>
            <MathTex
              tex="T = \frac{1}{2}m_1 l_1^2 \dot{\theta}_1^2 + \frac{1}{2}m_2 l_2^2 \dot{\theta}_2^2"
              display
            />
            <MathTex
              tex="U = \frac{1}{2}k_1(d_1\theta_1)^2 + \frac{1}{2}k_2(d_3\theta_2 - d_2\theta_1)^2 + \frac{1}{2}k_3(d_4\theta_2)^2"
              display
            />
          </>
        ),
        warningBox: {
          title: '原本不整合：図3-6 の質量記号と配布解答集 p.11 の差異',
          content: (
            <>
              問題図（図3-6）には2つの錘がそれぞれ <strong><MathTex tex="m_1, m_2" /></strong> と区別して記されていますが、配布解答集 p.11 ではどちらも <strong><MathTex tex="m" /></strong>（<MathTex tex="m_1 = m_2 = m" />）として計算されています。試験時は問題図の記号に従い確認すること。以下では両方併記します。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: 'ラグランジュ方程式を適用する',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="\begin{aligned} \frac{\partial U}{\partial \theta_1} &= k_1 d_1^2\theta_1 - k_2 d_2(d_3\theta_2 - d_2\theta_1) = (k_1 d_1^2 + k_2 d_2^2)\theta_1 - k_2 d_2 d_3\theta_2 \\ \frac{\partial U}{\partial \theta_2} &= k_2 d_3(d_3\theta_2 - d_2\theta_1) + k_3 d_4^2\theta_2 = -k_2 d_2 d_3\theta_1 + (k_2 d_3^2 + k_3 d_4^2)\theta_2 \end{aligned}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-2 text-sm sm:text-base">
        <div>
          <span className="font-semibold">図3-6の記号（<MathTex tex="m_1, m_2" />）による式：</span>
          <MathTex
            tex="\begin{bmatrix}m_1 l_1^2 & 0 \\ 0 & m_2 l_2^2\end{bmatrix}\begin{bmatrix}\ddot{\theta}_1 \\ \ddot{\theta}_2\end{bmatrix} + \begin{bmatrix}k_1 d_1^2 + k_2 d_2^2 & -k_2 d_2 d_3 \\ -k_2 d_2 d_3 & k_2 d_3^2 + k_3 d_4^2\end{bmatrix}\begin{bmatrix}\theta_1 \\ \theta_2\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
            display
          />
        </div>
        <div className="text-xs sm:text-sm text-amber-900">
          （参考：配布解答集 p.11 では <MathTex tex="m_1 = m_2 = m" /> として質量行列を <MathTex tex="\mathrm{diag}(ml_1^2,\ ml_2^2)" /> と記載）
        </div>
      </div>
    ),
  },
  {
    id: 'q5-7',
    numberBadge: '期末 問3-7',
    title: '質量無視の台車と2ばね支持の倒立棒',
    typeTags: ['運動方程式', '質量連成', 'ラグランジュ'],
    sourceNote: '期末問題集 問3-7（図3-7）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図3-7のように、水平な床の上に置かれた質量の無視できる台車に質量の無視できる長さ <MathTex tex="3a" /> の棒が取り付けられ、棒の上端には質量 <MathTex tex="m" /> の質点が取り付けられている。台車は床に対して水平方向に滑らかに動くことができ、棒は台車に対してその取り付け点を中心に滑らかに回転することができる。また、棒は台車との取り付け位置から高さ <MathTex tex="a" /> および <MathTex tex="2a" /> の位置でそれぞればね定数 <MathTex tex="k" /> のばねにより壁と接続されている。台車の図中右向きの変位を <MathTex tex="x" />、棒の回転角度を <MathTex tex="\theta" />（反時計回りを正）として以下の問いに答えよ。なお、系の平衡状態において棒は鉛直に立っており、この状態を <MathTex tex="x=0, \theta=0" /> とする。また、重力は無視できるものとし、<MathTex tex="x" /> および <MathTex tex="\theta" /> は微小であるものとする。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            質点の水平方向の変位 <MathTex tex="x_m" /> を <MathTex tex="x, \theta, a" /> を用いて表せ。
          </li>
          <li>
            この系の運動エネルギを <MathTex tex="m, x, \theta, a" /> を用いて表せ。
          </li>
          <li>
            上下2つのばねの取り付け点の水平方向の変位をそれぞれ <MathTex tex="x_u, x_d" /> とするとき、<MathTex tex="x_u, x_d" /> を <MathTex tex="x, \theta, a" /> を用いて表せ。
          </li>
          <li>
            この系のポテンシャルエネルギを <MathTex tex="k, x, \theta, a" /> を用いて表せ。
          </li>
          <li>この系の運動方程式を導出し、行列形式で示せ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram3_7 />,
    diagramCaption: '図3-7：質量無視の台車と倒立棒（反時計回り θ が正）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1)〜(2) 質点変位 x_m と運動エネルギ T',
        color: 'navy',
        content: (
          <>
            <p>
              棒が反時計回りに <MathTex tex="\theta" /> 回転すると上端は左に <MathTex tex="3a\theta" /> 移動するため、右向き正の変位は次のとおり。
            </p>
            <MathTex tex="x_m = x - 3a\theta" display />
            <MathTex
              tex="T = \frac{1}{2}m\dot{x}_m^2 = \frac{1}{2}m(\dot{x} - 3a\dot{\theta})^2 = \frac{1}{2}m\dot{x}^2 - 3ma\dot{x}\dot{\theta} + \frac{1}{2}(9ma^2)\dot{\theta}^2"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(3)〜(4) ばね接続点変位 x_u, x_d とポテンシャルエネルギ U',
        color: 'blue',
        content: (
          <>
            <MathTex tex="x_u = x - 2a\theta,\qquad x_d = x - a\theta" display />
            <MathTex
              tex="U = \frac{1}{2}k(x - 2a\theta)^2 + \frac{1}{2}k(x - a\theta)^2 = \frac{1}{2}(2k)x^2 - 3kax\theta + \frac{1}{2}(5ka^2)\theta^2"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(5) ラグランジュ方程式から行列形式を導く',
        color: 'emerald',
        content: (
          <p>
            上記の展開形の2次形式係数から質量行列・剛性行列を直接読み取ることができる（<MathTex tex="\dot{x}\dot{\theta}" /> の係数が非対角成分 <MathTex tex="-3ma" />、<MathTex tex="\dot{\theta}^2/2" /> の係数が <MathTex tex="9ma^2" />）。
          </p>
        ),
        warningBox: {
          title: '原本誤記：配布解答集 p.11 (5) の質量行列 (2,2) 成分',
          content: (
            <>
              配布解答集 p.11 の (5) では質量行列の (2,2) 成分が <strong><MathTex tex="9ma" /></strong>（<MathTex tex="a" /> の2乗抜け）と誤記されています。正しくは次元的に <strong><MathTex tex="9ma^2" /></strong> です。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="x_m = x - 3a\theta" />
        </div>
        <div>
          (2) <MathTex tex="T = \dfrac{1}{2}m(\dot{x} - 3a\dot{\theta})^2" />
        </div>
        <div>
          (3) <MathTex tex="x_u = x - 2a\theta,\quad x_d = x - a\theta" />
        </div>
        <div>
          (4) <MathTex tex="U = \dfrac{1}{2}k(x - 2a\theta)^2 + \dfrac{1}{2}k(x - a\theta)^2" />
        </div>
        <div>
          (5){' '}
          <MathTex
            tex="\begin{bmatrix}m & -3ma \\ -3ma & 9ma^2\end{bmatrix}\begin{bmatrix}\ddot{x} \\ \ddot{\theta}\end{bmatrix} + \begin{bmatrix}2k & -3ka \\ -3ka & 5ka^2\end{bmatrix}\begin{bmatrix}x \\ \theta\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
            display
          />
          <p className="text-xs text-amber-900">
            （※配布解答集 p.11 には (2,2) 成分が <MathTex tex="9ma" /> と誤記あり）
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'q5-8',
    numberBadge: '期末 問3-8',
    title: '天井2ばね・床1ばねで鉛直支持された円柱',
    typeTags: ['運動方程式', '剛性連成', 'ラグランジュ'],
    sourceNote: '期末問題集 問3-8（図3-8）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図3-8のように、質量 <MathTex tex="m" />、慣性モーメント <MathTex tex="J" />、半径 <MathTex tex="r" /> の円柱の周上の点をばね定数 <MathTex tex="k" /> および <MathTex tex="2k" /> のばねで天井に接続し、円柱の中心をばね定数 <MathTex tex="k" /> のばねで床と接続した。円柱の中心の鉛直方向の変位を <MathTex tex="x" />（上向きを正）、回転角を <MathTex tex="\theta" />（反時計回りを正）とし、以下の問に答えよ。なお、重力は無視できるものとし、円柱の回転角は微小であるものとする。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の運動エネルギを示せ。</li>
          <li>この系のポテンシャルエネルギを示せ。</li>
          <li>この系の運動方程式を導出し、行列形式で示せ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram3_8 />,
    diagramCaption: '図3-8：天井ばね 2k（左縁）・k（右縁）と床ばね k（中心）で支持された円柱',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 運動エネルギ T',
        color: 'navy',
        content: (
          <>
            <p>円柱中心の上下並進と重心周りの回転の和である。</p>
            <MathTex tex="T = \frac{1}{2}m\dot{x}^2 + \frac{1}{2}J\dot{\theta}^2" display />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 各ばねの伸縮とポテンシャルエネルギ U',
        color: 'blue',
        content: (
          <>
            <p>
              反時計回り正の <MathTex tex="\theta" /> により、左縁は <MathTex tex="x - r\theta" />、右縁は <MathTex tex="x + r\theta" /> だけ上昇する。
            </p>
            <MathTex
              tex="U = \frac{1}{2}(2k)(x - r\theta)^2 + \frac{1}{2}k(x + r\theta)^2 + \frac{1}{2}kx^2 = \frac{1}{2}k\left(4x^2 - 2rx\theta + 3r^2\theta^2\right)"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 行列形式の運動方程式',
        color: 'emerald',
        content: (
          <p>
            展開した <MathTex tex="U" /> の偏微分より、<MathTex tex="\frac{\partial U}{\partial x} = 4kx - kr\theta" />、<MathTex tex="\frac{\partial U}{\partial \theta} = -krx + 3kr^2\theta" />。
          </p>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="T = \dfrac{1}{2}m\dot{x}^2 + \dfrac{1}{2}J\dot{\theta}^2" />
        </div>
        <div>
          (2) <MathTex tex="U = \dfrac{1}{2}(2k)(x - r\theta)^2 + \dfrac{1}{2}k(x + r\theta)^2 + \dfrac{1}{2}kx^2" />
        </div>
        <div>
          (3){' '}
          <MathTex
            tex="\begin{bmatrix}m & 0 \\ 0 & J\end{bmatrix}\begin{bmatrix}\ddot{x} \\ \ddot{\theta}\end{bmatrix} + \begin{bmatrix}4k & -kr \\ -kr & 3kr^2\end{bmatrix}\begin{bmatrix}x \\ \theta\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
            display
          />
        </div>
      </div>
    ),
  },
  {
    id: 'q5-9',
    numberBadge: '期末 問3-9',
    title: '自由台車 A と壁ばね付き振り子 B',
    typeTags: ['運動方程式', '質量連成', '剛性連成'],
    sourceNote: '期末問題集 問3-9（図3-9）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図3-9のように、質量 <MathTex tex="m_1" /> の台車 A から長さ <MathTex tex="l" /> の糸を介して質量 <MathTex tex="m_2" /> のおもり B を吊るし、おもり B と壁をばね定数 <MathTex tex="k" /> のばねで接続した。台車 A の釣り合い位置からの変位を <MathTex tex="x" />、糸の角度を <MathTex tex="\theta" /> とし、以下の問に答えよ。なお、<MathTex tex="\theta" /> は微小であるものとする。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の運動エネルギを示せ。</li>
          <li>この系のポテンシャルエネルギを示せ。</li>
          <li>この系の運動方程式を行列形式で示せ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram3_9 />,
    diagramCaption: '図3-9：自由台車 A と右壁ばね k 付き振り子おもり B',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 運動エネルギ T と (2) ポテンシャルエネルギ U',
        color: 'navy',
        content: (
          <>
            <p>
              おもり B の右向き変位は微小角で <MathTex tex="x_B \approx x + l\theta" />、鉛直上昇量は <MathTex tex="l(1 - \cos\theta)" />。
            </p>
            <MathTex
              tex="T = \frac{1}{2}m_1\dot{x}^2 + \frac{1}{2}m_2(\dot{x} + l\dot{\theta})^2"
              display
            />
            <MathTex
              tex="U = \frac{1}{2}k(x + l\theta)^2 + m_2 g l(1 - \cos\theta)"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(3) ラグランジュ方程式と微小角線形化',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="\begin{cases} (m_1 + m_2)\ddot{x} + m_2 l\ddot{\theta} + kx + kl\theta = 0 \\ m_2 l\ddot{x} + m_2 l^2\ddot{\theta} + klx + kl^2\theta + m_2 g l\sin\theta = 0 \end{cases}"
              display
            />
            <p>
              <MathTex tex="\sin\theta \approx \theta" /> を適用すると、質量・剛性の両方で連成する行列方程式が得られる。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="T = \dfrac{1}{2}m_1\dot{x}^2 + \dfrac{1}{2}m_2(\dot{x} + l\dot{\theta})^2" />
        </div>
        <div>
          (2) <MathTex tex="U = \dfrac{1}{2}k(x + l\theta)^2 + m_2 g l(1 - \cos\theta)" />
        </div>
        <div>
          (3){' '}
          <MathTex
            tex="\begin{bmatrix}m_1 + m_2 & m_2 l \\ m_2 l & m_2 l^2\end{bmatrix}\begin{bmatrix}\ddot{x} \\ \ddot{\theta}\end{bmatrix} + \begin{bmatrix}k & kl \\ kl & kl^2 + m_2 g l\end{bmatrix}\begin{bmatrix}x \\ \theta\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
            display
          />
        </div>
      </div>
    ),
  },
  {
    id: 'q5-10',
    numberBadge: '期末 問3-10',
    title: '長さ 2l の棒で結ばれた2おもり A・B（3ばね支持）',
    typeTags: ['運動方程式', '質量連成', '剛性連成'],
    sourceNote: '期末問題集 問3-10（図3-10）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図3-10のように、質量 <MathTex tex="m" /> のおもり A と質量 <MathTex tex="3m" /> のおもり B を質量の無視できる長さ <MathTex tex="2l" /> の棒で連結し、各おもりと棒の中央を、それぞればね定数 <MathTex tex="k" /> の3つのばねで床と接続した。おもり B の上下変位を <MathTex tex="x" />（上向きを正）、回転角を <MathTex tex="\theta" />（反時計回りを正）として、以下の問いに答えよ。なお、おもりの慣性モーメントや重力は無視できるものとする。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の運動エネルギを示せ。</li>
          <li>この系のポテンシャルエネルギを示せ。</li>
          <li>この系の運動方程式を行列形式で示せ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram3_10 />,
    diagramCaption: '図3-10：棒の両端おもり A(m), B(3m) と中央を3ばね k で支持した系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '各点の上向き変位を x, θ で表す',
        color: 'navy',
        content: (
          <p>
            基準座標がおもり B の位置にあることに注意する。反時計回り正の微小角 <MathTex tex="\theta" /> により左端が下がるため、B は <MathTex tex="x" />、棒中央は <MathTex tex="x - l\theta" />、A は <MathTex tex="x - 2l\theta" /> となる。
          </p>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(1) 運動エネルギ T と (2) ポテンシャルエネルギ U',
        color: 'blue',
        content: (
          <>
            <MathTex
              tex="T = \frac{1}{2}m(\dot{x} - 2l\dot{\theta})^2 + \frac{1}{2}(3m)\dot{x}^2 = \frac{1}{2}(4m)\dot{x}^2 - 2ml\dot{x}\dot{\theta} + \frac{1}{2}(4ml^2)\dot{\theta}^2"
              display
            />
            <MathTex
              tex="U = \frac{1}{2}k(x - 2l\theta)^2 + \frac{1}{2}k(x - l\theta)^2 + \frac{1}{2}kx^2 = \frac{1}{2}(3k)x^2 - 3klx\theta + \frac{1}{2}(5kl^2)\theta^2"
              display
            />
          </>
        ),
        warningBox: {
          title: '軽微な原本誤記：配布解答集 p.12 (2)',
          content: (
            <>
              配布解答集 p.12 の (2) では第2項と第3項の間の「<MathTex tex="+" />」記号が抜けています。正しくは上記のように3項の和です。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 行列形式の運動方程式',
        color: 'emerald',
        content: (
          <p>
            2次形式の展開係数より、質量行列・剛性行列はそのまま読み取れる。
          </p>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="T = \dfrac{1}{2}m(\dot{x} - 2l\dot{\theta})^2 + \dfrac{1}{2}(3m)\dot{x}^2" />
        </div>
        <div>
          (2) <MathTex tex="U = \dfrac{1}{2}k(x - 2l\theta)^2 + \dfrac{1}{2}k(x - l\theta)^2 + \dfrac{1}{2}kx^2" />
        </div>
        <div>
          (3){' '}
          <MathTex
            tex="\begin{bmatrix}4m & -2ml \\ -2ml & 4ml^2\end{bmatrix}\begin{bmatrix}\ddot{x} \\ \ddot{\theta}\end{bmatrix} + \begin{bmatrix}3k & -3kl \\ -3kl & 5kl^2\end{bmatrix}\begin{bmatrix}x \\ \theta\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
            display
          />
        </div>
      </div>
    ),
  },
  {
    id: 'q5-11',
    numberBadge: '期末 問3-11',
    title: '2つの転がり円板 A・B の連成振動系',
    typeTags: ['運動方程式', '転がり', 'ラグランジュ'],
    sourceNote: '期末問題集 問3-11（図3-11）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図3-11のように、半径 <MathTex tex="r" />、質量 <MathTex tex="m" /> の均質な円板 A と半径 <MathTex tex="2r" />、質量 <MathTex tex="4m" /> の均質な円板 B を床に置き、円板 A の中心と壁をばね定数 <MathTex tex="k" /> のばねで、円板 A の外周部と円板 B の中心をばね定数 <MathTex tex="2k" /> のばねで、円板 B の外周部と壁をばね定数 <MathTex tex="k" /> のばねでそれぞれ水平に接続した。円板 A の中心の変位を <MathTex tex="x_1" />、円板 B の中心の変位を <MathTex tex="x_2" />（いずれも右向きを正）として以下の問いに答えよ。なお、円板と床は滑らずに転がるものとする。また、半径 <MathTex tex="R" />、質量 <MathTex tex="M" /> の円板の重心周りの慣性モーメントは <MathTex tex="MR^2/2" /> である。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の運動エネルギを求めよ。</li>
          <li>この系のポテンシャルエネルギを求めよ。</li>
          <li>この系の運動方程式を行列形式で示せ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram3_11 />,
    diagramCaption: '図3-11：転がり円板 A(m, r) と B(4m, 2r) の連成振動系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '転がり条件と各外周点の変位',
        color: 'navy',
        content: (
          <>
            <p>
              反時計回りを正として円板 A・B の回転角を <MathTex tex="\theta_1, \theta_2" /> とすると、
            </p>
            <MathTex tex="x_1 = -r\theta_1,\qquad x_2 = -2r\theta_2" display />
            <p>
              したがって円板 A の上縁の右向き変位は <MathTex tex="x_1 - r\theta_1 = 2x_1" />、円板 B の上縁の右向き変位は <MathTex tex="x_2 - 2r\theta_2 = 2x_2" /> となる。
            </p>
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(1) 運動エネルギ T と (2) ポテンシャルエネルギ U',
        color: 'blue',
        content: (
          <>
            <MathTex
              tex="\begin{aligned} T &= \frac{1}{2}m\dot{x}_1^2 + \frac{1}{2}\left(\frac{1}{2}mr^2\right)\left(-\frac{\dot{x}_1}{r}\right)^2 + \frac{1}{2}(4m)\dot{x}_2^2 + \frac{1}{2}\left(\frac{1}{2}\cdot 4m(2r)^2\right)\left(-\frac{\dot{x}_2}{2r}\right)^2 \\ &= \frac{1}{2}\left(\frac{3}{2}m\right)\dot{x}_1^2 + \frac{1}{2}(6m)\dot{x}_2^2 \end{aligned}"
              display
            />
            <MathTex
              tex="U = \frac{1}{2}kx_1^2 + \frac{1}{2}(2k)(x_2 - 2x_1)^2 + \frac{1}{2}k(2x_2)^2 = \frac{1}{2}(9k)x_1^2 - 4kx_1 x_2 + \frac{1}{2}(6k)x_2^2"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 行列形式の運動方程式',
        color: 'emerald',
        content: (
          <p>
            ラグランジュ方程式より直ちに対称な行列方程式が得られる（<MathTex tex="k_{11} = k + 8k = 9k,\ k_{12} = -4k,\ k_{22} = 2k + 4k = 6k" />）。
          </p>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="T = \dfrac{1}{2}\left(\dfrac{3}{2}m\right)\dot{x}_1^2 + \dfrac{1}{2}(6m)\dot{x}_2^2" />
        </div>
        <div>
          (2) <MathTex tex="U = \dfrac{1}{2}kx_1^2 + \dfrac{1}{2}(2k)(x_2 - 2x_1)^2 + \dfrac{1}{2}k(2x_2)^2" />
        </div>
        <div>
          (3){' '}
          <MathTex
            tex="\begin{bmatrix}\frac{3}{2}m & 0 \\ 0 & 6m\end{bmatrix}\begin{bmatrix}\ddot{x}_1 \\ \ddot{x}_2\end{bmatrix} + \begin{bmatrix}9k & -4k \\ -4k & 6k\end{bmatrix}\begin{bmatrix}x_1 \\ x_2\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
            display
          />
        </div>
      </div>
    ),
  },

  // ========== 第4章：2自由度系の自由振動（問4-1〜4-6） ==========
  {
    id: 'q5-12',
    numberBadge: '期末 問4-1',
    title: '固有角振動数・固有モード・初期値応答（初期速度 0）',
    typeTags: ['固有値問題', '固有モード', '初期値問題'],
    sourceNote: '期末問題集 問4-1',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>運動方程式が次式のように表される系について、以下の問に答えよ。</p>
        <MathTex
          tex="\begin{bmatrix}1 & -1 \\ -1 & 3\end{bmatrix}\begin{bmatrix}\ddot{x} \\ \ddot{y}\end{bmatrix} + \begin{bmatrix}2 & 0 \\ 0 & 4\end{bmatrix}\begin{bmatrix}x \\ y\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
          display
        />
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の第1次および第2次固有角振動数を求めよ。</li>
          <li>各固有角振動数に対する固有モードベクトルを求めよ。</li>
          <li>
            初期条件が <MathTex tex="x=3,\ y=0,\ \dot{x}=0,\ \dot{y}=0" /> である場合の <MathTex tex="x" /> と <MathTex tex="y" /> の変位応答を求めよ。
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 振動数方程式から ω₁, ω₂ を求める',
        color: 'navy',
        content: (
          <>
            <p>
              <MathTex tex="\mathbf{x} = \mathbf{X}\cos\lambda t" /> を代入して得られる係数行列の行列式を 0 とおく。
            </p>
            <MathTex
              tex="\det(-\mathbf{M}\lambda^2 + \mathbf{K}) = \det\begin{bmatrix}2 - \lambda^2 & \lambda^2 \\ \lambda^2 & 4 - 3\lambda^2\end{bmatrix} = (2 - \lambda^2)(4 - 3\lambda^2) - \lambda^4 = 2(\lambda^2 - 1)(\lambda^2 - 4) = 0"
              display
            />
            <p>
              よって <MathTex tex="\lambda^2 = 1,\ 4" /> であり、小さい方から <MathTex tex="\omega_1 = 1\ \mathrm{rad/s},\ \omega_2 = 2\ \mathrm{rad/s}" />。
            </p>
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 各固有角振動数を代入して固有モードを求める',
        color: 'blue',
        content: (
          <>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li>
                <MathTex tex="\omega_1 = 1" />（<MathTex tex="\lambda^2 = 1" />）：<MathTex tex="X^{(1)} + Y^{(1)} = 0 \implies \mathbf{u}_1 = \begin{bmatrix}1 \\ -1\end{bmatrix}" />
              </li>
              <li>
                <MathTex tex="\omega_2 = 2" />（<MathTex tex="\lambda^2 = 4" />）：<MathTex tex="X^{(2)} - 2Y^{(2)} = 0 \implies \mathbf{u}_2 = \begin{bmatrix}1 \\ 0.5\end{bmatrix}" />（定数倍の <MathTex tex="\begin{bmatrix}2 \\ 1\end{bmatrix}" /> でも同値）
              </li>
            </ul>
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 一般解へ初期条件を代入し検算する',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="\begin{bmatrix}x \\ y\end{bmatrix} = \begin{bmatrix}1 \\ -1\end{bmatrix}(a_1\cos t + b_1\sin t) + \begin{bmatrix}1 \\ 0.5\end{bmatrix}(a_2\cos 2t + b_2\sin 2t)"
              display
            />
            <p>初期条件（<MathTex tex="t=0" />）より：</p>
            <MathTex
              tex="a_1 + a_2 = 3,\quad -a_1 + 0.5a_2 = 0 \implies a_1 = 1,\ a_2 = 2"
              display
            />
            <MathTex
              tex="b_1 + 2b_2 = 0,\quad -b_1 + b_2 = 0 \implies b_1 = 0,\ b_2 = 0"
              display
            />
            <p className="text-xs text-slate-600 mt-1">
              検算：<MathTex tex="x(0)=1+2=3,\ y(0)=-1+1=0,\ \ddot{x}-\ddot{y}+2x = 0,\ -\ddot{x}+3\ddot{y}+4y = 0" />。厳密一致。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="\omega_1 = 1,\quad \omega_2 = 2" />（単位：<MathTex tex="\mathrm{rad/s}" />）
        </div>
        <div>
          (2) <MathTex tex="\begin{bmatrix}1 \\ -1\end{bmatrix},\quad \begin{bmatrix}1 \\ 0.5\end{bmatrix}" />
        </div>
        <div>
          (3) <MathTex tex="\begin{bmatrix}x \\ y\end{bmatrix} = \begin{bmatrix}1 \\ -1\end{bmatrix}\cos t + \begin{bmatrix}2 \\ 1\end{bmatrix}\cos 2t" />
        </div>
      </div>
    ),
  },
  {
    id: 'q5-13',
    numberBadge: '期末 問4-2',
    title: '固有角振動数・固有モード・初期値応答（初期変位 0）',
    typeTags: ['固有値問題', '固有モード', '初期値問題'],
    sourceNote: '期末問題集 問4-2',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>運動方程式が次式のように表される系について、以下の問に答えよ。</p>
        <MathTex
          tex="\begin{bmatrix}8 & 5 \\ 5 & 5\end{bmatrix}\begin{bmatrix}\ddot{x}_1 \\ \ddot{x}_2\end{bmatrix} + \begin{bmatrix}72 & 0 \\ 0 & 30\end{bmatrix}\begin{bmatrix}x_1 \\ x_2\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
          display
        />
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の第1次および第2次固有角振動数を求めよ。</li>
          <li>各固有角振動数に対する固有モードベクトルを求めよ。</li>
          <li>
            以下のような初期条件を与えた場合の <MathTex tex="x_1" /> および <MathTex tex="x_2" /> の変位応答を求めよ。
            <MathTex
              tex="\text{初期変位}：\begin{bmatrix}x_1 \\ x_2\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix},\qquad \text{初期速度}：\begin{bmatrix}\dot{x}_1 \\ \dot{x}_2\end{bmatrix} = \begin{bmatrix}16.0 \\ 12.8\end{bmatrix}"
              display
            />
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 振動数方程式を解く',
        color: 'navy',
        content: (
          <>
            <MathTex
              tex="\det\begin{bmatrix}72 - 8\lambda^2 & -5\lambda^2 \\ -5\lambda^2 & 30 - 5\lambda^2\end{bmatrix} = 15\lambda^4 - 600\lambda^2 + 2160 = 15(\lambda^2 - 4)(\lambda^2 - 36) = 0"
              display
            />
            <p>
              よって <MathTex tex="\omega_1 = \sqrt{4} = 2\ \mathrm{rad/s},\ \omega_2 = \sqrt{36} = 6\ \mathrm{rad/s}" />。
            </p>
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 固有モードベクトルを求める',
        color: 'blue',
        content: (
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>
              <MathTex tex="\omega_1 = 2" />（<MathTex tex="\lambda^2 = 4" />）：上段式より <MathTex tex="40X_1^{(1)} - 20X_2^{(1)} = 0 \implies X_2^{(1)}/X_1^{(1)} = 2 \implies \begin{bmatrix}1 \\ 2\end{bmatrix}" />
            </li>
            <li>
              <MathTex tex="\omega_2 = 6" />（<MathTex tex="\lambda^2 = 36" />）：上段式より <MathTex tex="-216X_1^{(2)} - 180X_2^{(2)} = 0 \implies X_2^{(2)}/X_1^{(2)} = -\dfrac{6}{5} \implies \begin{bmatrix}5 \\ -6\end{bmatrix}" />
            </li>
          </ul>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 位相形式の一般解へ初期条件を代入する',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="\begin{bmatrix}x_1 \\ x_2\end{bmatrix} = \alpha\begin{bmatrix}1 \\ 2\end{bmatrix}\sin(2t + \phi_1) + \beta\begin{bmatrix}5 \\ -6\end{bmatrix}\sin(6t + \phi_2)"
              display
            />
            <p>
              初期変位が 0 より <MathTex tex="\phi_1 = \phi_2 = 0" />。初期速度条件より：
            </p>
            <MathTex
              tex="2\alpha + 30\beta = 16.0,\quad 4\alpha - 36\beta = 12.8 \implies 96\beta = 19.2 \implies \beta = 0.2,\ \alpha = 5"
              display
            />
            <p className="text-xs text-slate-600 mt-1">
              検算：<MathTex tex="\dot{x}_1(0) = 10 + 6 = 16.0,\ \dot{x}_2(0) = 20 - 7.2 = 12.8" />。運動方程式残差も 0。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="\omega_1 = 2\ \mathrm{rad/s},\quad \omega_2 = 6\ \mathrm{rad/s}" />
        </div>
        <div>
          (2) <MathTex tex="\begin{bmatrix}1 \\ 2\end{bmatrix},\quad \begin{bmatrix}5 \\ -6\end{bmatrix}" />
        </div>
        <div>
          (3) <MathTex tex="\begin{bmatrix}x_1 \\ x_2\end{bmatrix} = \begin{bmatrix}5 \\ 10\end{bmatrix}\sin 2t + \begin{bmatrix}1 \\ -1.2\end{bmatrix}\sin 6t" />
        </div>
      </div>
    ),
  },
  {
    id: 'q5-14',
    numberBadge: '期末 問4-3',
    title: '質量・剛性の両連成系の固有モードと初期値応答',
    typeTags: ['固有値問題', '固有モード', '初期値問題'],
    sourceNote: '期末問題集 問4-3',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>運動方程式が次式のように表される系について、以下の問に答えよ。</p>
        <MathTex
          tex="\begin{bmatrix}3 & -1 \\ -1 & 2\end{bmatrix}\begin{bmatrix}\ddot{x}_1 \\ \ddot{x}_2\end{bmatrix} + \begin{bmatrix}8 & -6 \\ -6 & 7\end{bmatrix}\begin{bmatrix}x_1 \\ x_2\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
          display
        />
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の第1次および第2次固有角振動数を求めよ。</li>
          <li>各固有角振動数に対する固有モードベクトルを求めよ。</li>
          <li>
            以下のような初期条件を与えた場合の <MathTex tex="x_1" /> および <MathTex tex="x_2" /> の変位応答を求めよ。
            <MathTex
              tex="\text{初期変位}：\begin{bmatrix}x_1 \\ x_2\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix},\qquad \text{初期速度}：\begin{bmatrix}\dot{x}_1 \\ \dot{x}_2\end{bmatrix} = \begin{bmatrix}1.2 \\ 0.6\end{bmatrix}"
              display
            />
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 振動数方程式から ω₁, ω₂ を求める',
        color: 'navy',
        content: (
          <>
            <MathTex
              tex="\det\begin{bmatrix}8 - 3\lambda^2 & -6 + \lambda^2 \\ -6 + \lambda^2 & 7 - 2\lambda^2\end{bmatrix} = 5\lambda^4 - 25\lambda^2 + 20 = 5(\lambda^2 - 1)(\lambda^2 - 4) = 0"
              display
            />
            <p>
              よって <MathTex tex="\lambda^2 = 1,\ 4 \implies \omega_1 = 1\ \mathrm{rad/s},\ \omega_2 = 2\ \mathrm{rad/s}" />。
            </p>
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 固有モードベクトルを求める',
        color: 'blue',
        content: (
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>
              <MathTex tex="\omega_1 = 1" />（<MathTex tex="\lambda^2 = 1" />）：<MathTex tex="5X_1^{(1)} - 5X_2^{(1)} = 0 \implies \begin{bmatrix}1 \\ 1\end{bmatrix}" />
            </li>
            <li>
              <MathTex tex="\omega_2 = 2" />（<MathTex tex="\lambda^2 = 4" />）：<MathTex tex="-4X_1^{(2)} - 2X_2^{(2)} = 0 \implies \begin{bmatrix}1 \\ -2\end{bmatrix}" />
            </li>
          </ul>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 初期条件を代入し検算する',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="\begin{bmatrix}x_1 \\ x_2\end{bmatrix} = \alpha\begin{bmatrix}1 \\ 1\end{bmatrix}\sin(t + \phi_1) + \beta\begin{bmatrix}1 \\ -2\end{bmatrix}\sin(2t + \phi_2)"
              display
            />
            <p>
              <MathTex tex="\phi_1 = \phi_2 = 0" /> より、
            </p>
            <MathTex
              tex="\alpha + 2\beta = 1.2,\quad \alpha - 4\beta = 0.6 \implies 6\beta = 0.6 \implies \beta = 0.1,\ \alpha = 1"
              display
            />
            <p className="text-xs text-slate-600 mt-1">
              検算：<MathTex tex="\dot{x}_1(0) = 1 + 0.2 = 1.2,\ \dot{x}_2(0) = 1 - 0.4 = 0.6" />。運動方程式残差も 0。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="\omega_1 = 1\ \mathrm{rad/s},\quad \omega_2 = 2\ \mathrm{rad/s}" />
        </div>
        <div>
          (2) <MathTex tex="\begin{bmatrix}1 \\ 1\end{bmatrix},\quad \begin{bmatrix}1 \\ -2\end{bmatrix}" />
        </div>
        <div>
          (3) <MathTex tex="\begin{bmatrix}x_1 \\ x_2\end{bmatrix} = \begin{bmatrix}1 \\ 1\end{bmatrix}\sin t + \begin{bmatrix}0.1 \\ -0.2\end{bmatrix}\sin 2t" />
        </div>
      </div>
    ),
    answerNote: '配布解答集 p.15 の (2) 途中式では X₂ の代わりに Y が用いられていますが、求めるモードベクトルは同一です。',
  },
  {
    id: 'q5-15',
    numberBadge: '期末 問4-4',
    title: '質量連成系の固有モードと初期変位応答',
    typeTags: ['固有値問題', '固有モード', '初期値問題'],
    sourceNote: '期末問題集 問4-4',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>運動方程式が次式のように表される系について、以下の問に答えよ。</p>
        <MathTex
          tex="\begin{bmatrix}5 & -2 \\ -2 & 8\end{bmatrix}\begin{bmatrix}\ddot{x}_1 \\ \ddot{x}_2\end{bmatrix} + \begin{bmatrix}36 & 0 \\ 0 & 36\end{bmatrix}\begin{bmatrix}x_1 \\ x_2\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
          display
        />
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の第1次および第2次固有角振動数を求めよ。</li>
          <li>各固有角振動数に対する固有モードベクトルを求めよ。</li>
          <li>
            以下のような初期条件を与えた場合の <MathTex tex="x_1" /> および <MathTex tex="x_2" /> の変位応答を求めよ。
            <MathTex
              tex="\text{初期変位}：\begin{bmatrix}x_1 \\ x_2\end{bmatrix} = \begin{bmatrix}1.3 \\ -0.1\end{bmatrix},\qquad \text{初期速度}：\begin{bmatrix}\dot{x}_1 \\ \dot{x}_2\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
              display
            />
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 振動数方程式から ω₁, ω₂ を求める',
        color: 'navy',
        content: (
          <>
            <MathTex
              tex="\det\begin{bmatrix}36 - 5\lambda^2 & 2\lambda^2 \\ 2\lambda^2 & 36 - 8\lambda^2\end{bmatrix} = 36\lambda^4 - 468\lambda^2 + 1296 = 36(\lambda^2 - 4)(\lambda^2 - 9) = 0"
              display
            />
            <p>
              よって <MathTex tex="\lambda^2 = 4,\ 9 \implies \omega_1 = 2\ \mathrm{rad/s},\ \omega_2 = 3\ \mathrm{rad/s}" />。
            </p>
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 固有モードベクトルを求める',
        color: 'blue',
        content: (
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>
              <MathTex tex="\omega_1 = 2" />（<MathTex tex="\lambda^2 = 4" />）：<MathTex tex="16X_1^{(1)} + 8X_2^{(1)} = 0 \implies \begin{bmatrix}1 \\ -2\end{bmatrix}" />
            </li>
            <li>
              <MathTex tex="\omega_2 = 3" />（<MathTex tex="\lambda^2 = 9" />）：<MathTex tex="-9X_1^{(2)} + 18X_2^{(2)} = 0 \implies \begin{bmatrix}2 \\ 1\end{bmatrix}" />
            </li>
          </ul>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 初期条件を代入し検算する',
        color: 'emerald',
        content: (
          <>
            <p>
              初期速度が 0 より <MathTex tex="\phi_1 = \phi_2 = \pi/2" />（<MathTex tex="\sin(\omega t + \pi/2) = \cos\omega t" />）。初期変位条件より：
            </p>
            <MathTex
              tex="\alpha + 2\beta = 1.3,\quad -2\alpha + \beta = -0.1 \implies 5\beta = 2.5 \implies \beta = 0.5,\ \alpha = 0.3"
              display
            />
            <p className="text-xs text-slate-600 mt-1">
              検算：<MathTex tex="x_1(0) = 0.3 + 1 = 1.3,\ x_2(0) = -0.6 + 0.5 = -0.1" />。運動方程式残差も 0。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="\omega_1 = 2\ \mathrm{rad/s},\quad \omega_2 = 3\ \mathrm{rad/s}" />
        </div>
        <div>
          (2) <MathTex tex="\begin{bmatrix}1 \\ -2\end{bmatrix},\quad \begin{bmatrix}2 \\ 1\end{bmatrix}" />
        </div>
        <div>
          (3) <MathTex tex="\begin{bmatrix}x_1 \\ x_2\end{bmatrix} = \begin{bmatrix}0.3 \\ -0.6\end{bmatrix}\cos 2t + \begin{bmatrix}1 \\ 0.5\end{bmatrix}\cos 3t" />
        </div>
      </div>
    ),
    answerNote: '配布解答集 p.16 の (2) 途中式では X₂ の代わりに Y が用いられていますが、求めるモードベクトルは同一です。',
  },
  {
    id: 'q5-16',
    numberBadge: '期末 問4-5',
    title: '自由水平面上の2質点系（重心座標と相対座標）',
    typeTags: ['半定系', '重心座標', '初期値問題'],
    sourceNote: '期末問題集 問4-5（図4-1）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図4-1のように、摩擦の無い水平面上に置かれた質量 <MathTex tex="2m" /> の質点 A と質量 <MathTex tex="m" /> の質点 B が、自然長が <MathTex tex="l" /> でばね定数 <MathTex tex="k" /> のばねで連結されている。原点 O に対する A, B の変位をそれぞれ <MathTex tex="x_1, x_2" /> とし、時刻 <MathTex tex="t=0" /> において <MathTex tex="x_1=0,\ x_2=l,\ \dot{x}_1=0,\ \dot{x}_2=V" /> という初期条件を与えるとき、以下の問に答えよ。ただし、<MathTex tex="V>0" /> であるものとする。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            この系の運動について、まず、ばねの伸びが <MathTex tex="x_2 - x_1 - l" /> と表されることに注意し、質点 A, B の運動方程式を求めよ。
          </li>
          <li>
            質点 A, B とばねで構成されるこの系の重心座標 <MathTex tex="X" /> を求めよ。
          </li>
          <li>
            (1)の運動方程式から、重心座標 <MathTex tex="X" /> と、A に対する B の相対座標 <MathTex tex="x (= x_2 - x_1)" /> に関する運動方程式を導け。（①＋②および ②/<MathTex tex="m" /> − ①/<MathTex tex="2m" /> を考えるとよい。）
          </li>
          <li>
            重心座標 <MathTex tex="X" /> および相対座標 <MathTex tex="x" /> はどのような運動となるか、それぞれ単語で答えよ。
          </li>
          <li>
            重心座標 <MathTex tex="X" /> と相対座標 <MathTex tex="x" /> の初期条件（<MathTex tex="X(0), x(0), \dot{X}(0), \dot{x}(0)" />）を求めよ。
          </li>
          <li>(5)の初期条件を用いて、(3)の運動方程式の解を求めよ。</li>
          <li>
            (6)で得られた解から、質点 A, B の変位 <MathTex tex="x_1, x_2" /> を時刻 <MathTex tex="t" /> の関数として表せ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram4_5 />,
    diagramCaption: '図4-1：摩擦のない水平面上でばね k（自然長 l）で結ばれた質点 A(2m)・B(m)',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1)〜(2) 運動方程式と重心座標 X',
        color: 'navy',
        content: (
          <>
            <MathTex
              tex="\begin{cases} 2m\ddot{x}_1 = k(x_2 - x_1 - l) & \text{①} \\ m\ddot{x}_2 = -k(x_2 - x_1 - l) & \text{②} \end{cases}"
              display
            />
            <MathTex
              tex="X = \frac{2mx_1 + mx_2}{2m + m} = \frac{2x_1 + x_2}{3}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(3)〜(4) 運動の分離と分類',
        color: 'blue',
        content: (
          <>
            <p>①＋② より <MathTex tex="2m\ddot{x}_1 + m\ddot{x}_2 = 0 \implies \ddot{X} = 0" />（等速直線運動）。</p>
            <p>
              ②/<MathTex tex="m" /> − ①/<MathTex tex="2m" /> より：
            </p>
            <MathTex
              tex="\ddot{x}_2 - \ddot{x}_1 = -\frac{k(x_2 - x_1 - l)}{m} - \frac{k(x_2 - x_1 - l)}{2m} \implies \ddot{x} = -\frac{3k}{2m}(x - l)"
              display
            />
            <p>
              <MathTex tex="x = l" /> を中立位置とする<strong>単振動（自由振動）</strong>となる。
            </p>
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(5)〜(6) 初期条件と分離座標の解',
        color: 'purple',
        content: (
          <>
            <MathTex
              tex="X(0) = \frac{l}{3},\quad \dot{X}(0) = \frac{V}{3},\quad x(0) = l,\quad \dot{x}(0) = V"
              display
            />
            <p>
              固有角振動数を <MathTex tex="\omega = \sqrt{\dfrac{3k}{2m}}" /> とすると、
            </p>
            <MathTex
              tex="X(t) = \frac{V}{3}t + \frac{l}{3},\qquad x(t) = V\sqrt{\frac{2m}{3k}}\sin\omega t + l"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 4',
        title: '(7) x₁, x₂ への逆変換',
        color: 'emerald',
        content: (
          <>
            <p>
              <MathTex tex="X = \dfrac{2x_1 + x_2}{3}" /> と <MathTex tex="x = x_2 - x_1" /> を連立して解くと <MathTex tex="x_1 = X - \dfrac{x}{3},\ x_2 = X + \dfrac{2}{3}x" />。代入して整理すればよい。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="2m\ddot{x}_1 = k(x_2 - x_1 - l),\quad m\ddot{x}_2 = -k(x_2 - x_1 - l)" />
        </div>
        <div>
          (2) <MathTex tex="X = \dfrac{2x_1 + x_2}{3}" />
        </div>
        <div>
          (3) <MathTex tex="\ddot{X} = 0,\quad \ddot{x} = -\dfrac{3k}{2m}(x - l)" />
        </div>
        <div>
          (4) <MathTex tex="X" />：等速直線運動、<MathTex tex="x" />：単振動（または自由振動）
        </div>
        <div>
          (5) <MathTex tex="X(0) = \dfrac{l}{3},\ \dot{X}(0) = \dfrac{V}{3},\ x(0) = l,\ \dot{x}(0) = V" />
        </div>
        <div>
          (6) <MathTex tex="X = \dfrac{V}{3}t + \dfrac{l}{3},\quad x = V\sqrt{\dfrac{2m}{3k}}\sin\omega t + l \;\left(\omega = \sqrt{\dfrac{3k}{2m}}\right)" />
        </div>
        <div>
          (7){' '}
          <MathTex
            tex="\begin{cases} x_1 = \dfrac{V}{3}t - \dfrac{V}{3}\sqrt{\dfrac{2m}{3k}}\sin\omega t \\[8pt] x_2 = \dfrac{V}{3}t + \dfrac{2}{3}V\sqrt{\dfrac{2m}{3k}}\sin\omega t + l \end{cases}"
            display
          />
        </div>
      </div>
    ),
  },
  {
    id: 'q5-17',
    numberBadge: '期末 問4-6',
    title: 'ばねで結ばれた2つの転がり円柱の固有角振動数',
    typeTags: ['半定系', '転がり', '固有値問題'],
    sourceNote: '期末問題集 問4-6（図4-2）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図4-2のように、質量がそれぞれ <MathTex tex="m_1, m_2" /> で半径が共に <MathTex tex="r" /> の2つの円柱状の転動体を床に置き、それぞれの中心をばね定数 <MathTex tex="k" /> のばねで接続した振動系について、以下の問に答えよ。なお、円柱と床は滑らずに転がるものとする。また、半径 <MathTex tex="R" />、質量 <MathTex tex="M" /> の円柱の慣性モーメント <MathTex tex="J" /> は、<MathTex tex="J = \frac{1}{2}MR^2" /> で与えられる。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            転動体の回転角 <MathTex tex="\theta_1, \theta_2" /> と転動体の右向きの変位 <MathTex tex="x_1, x_2" /> の関係をそれぞれ式で表せ。
          </li>
          <li>
            運動エネルギ <MathTex tex="T" /> とポテンシャルエネルギ <MathTex tex="U" /> を、<MathTex tex="m_1, m_2, k, x_1, x_2" /> を用いてそれぞれ表せ。
          </li>
          <li>
            <MathTex tex="x_1, x_2" /> に関する運動方程式を導出し、行列形式で表せ。
          </li>
          <li>この系の第1次および第2次固有振動数（※解答は固有角振動数）をそれぞれ求めよ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram4_6 />,
    diagramCaption: '図4-2：ばね k で中心同士を結ばれた2つの転がり円柱 m₁, m₂（反時計回り θ₁, θ₂ 正）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 転がり条件と (2) T, U',
        color: 'navy',
        content: (
          <>
            <p>図4-2では回転角 <MathTex tex="\theta_1, \theta_2" /> が反時計回り正なので、</p>
            <MathTex tex="x_1 = -r\theta_1,\qquad x_2 = -r\theta_2" display />
            <MathTex
              tex="T = \frac{1}{2}m_1\dot{x}_1^2 + \frac{1}{2}\left(\frac{1}{2}m_1 r^2\right)\left(-\frac{\dot{x}_1}{r}\right)^2 + \frac{1}{2}m_2\dot{x}_2^2 + \frac{1}{2}\left(\frac{1}{2}m_2 r^2\right)\left(-\frac{\dot{x}_2}{r}\right)^2 = \frac{3}{4}m_1\dot{x}_1^2 + \frac{3}{4}m_2\dot{x}_2^2"
              display
            />
            <MathTex tex="U = \frac{1}{2}k(x_2 - x_1)^2" display />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(3) 行列形式の運動方程式',
        color: 'blue',
        content: (
          <MathTex
            tex="\begin{bmatrix}\frac{3}{2}m_1 & 0 \\ 0 & \frac{3}{2}m_2\end{bmatrix}\begin{bmatrix}\ddot{x}_1 \\ \ddot{x}_2\end{bmatrix} + \begin{bmatrix}k & -k \\ -k & k\end{bmatrix}\begin{bmatrix}x_1 \\ x_2\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
            display
          />
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(4) 振動数方程式から ω₁, ω₂ を求める',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="\det\begin{bmatrix}k - \frac{3}{2}m_1\lambda^2 & -k \\ -k & k - \frac{3}{2}m_2\lambda^2\end{bmatrix} = \frac{3}{2}\lambda^2\left\{\frac{3}{2}m_1 m_2\lambda^2 - (m_1 + m_2)k\right\} = 0"
              display
            />
            <p>
              よって <MathTex tex="\omega_1 = 0" />（剛体並進モード）および <MathTex tex="\omega_2 = \sqrt{\dfrac{2(m_1 + m_2)k}{3m_1 m_2}}" />。
            </p>
          </>
        ),
        warningBox: {
          title: '問題文用語と配布解答集 p.19 途中式の注記',
          content: (
            <>
              問題文 (4) は「固有振動数」と記されていますが、配布解答集 p.19 では固有角振動数 <MathTex tex="\omega_1, \omega_2" />（単位 rad/s）を求めています（Hz 単位の固有振動数は <MathTex tex="f_i = \omega_i/(2\pi)" />）。また解答集の行列式展開式では共通係数 <MathTex tex="3/2" /> が省略されていますが、<MathTex tex="=0" /> の根は同一です。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="x_1 = -r\theta_1,\quad x_2 = -r\theta_2" />
        </div>
        <div>
          (2) <MathTex tex="T = \dfrac{3}{4}m_1\dot{x}_1^2 + \dfrac{3}{4}m_2\dot{x}_2^2,\quad U = \dfrac{1}{2}k(x_2 - x_1)^2" />
        </div>
        <div>
          (3){' '}
          <MathTex
            tex="\begin{bmatrix}\frac{3}{2}m_1 & 0 \\ 0 & \frac{3}{2}m_2\end{bmatrix}\begin{bmatrix}\ddot{x}_1 \\ \ddot{x}_2\end{bmatrix} + \begin{bmatrix}k & -k \\ -k & k\end{bmatrix}\begin{bmatrix}x_1 \\ x_2\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
            display
          />
        </div>
        <div>
          (4){' '}
          <MathTex
            tex="\omega_1 = 0,\quad \omega_2 = \sqrt{\dfrac{2(m_1 + m_2)k}{3m_1 m_2}}"
            display
          />
        </div>
      </div>
    ),
  },
];
