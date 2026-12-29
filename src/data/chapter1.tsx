import type { FlowchartStep, ProblemItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';
import {
  Diagram1_1Answer,
  Diagram1_1Problem,
  Diagram1_2,
  Diagram1_3,
  Diagram1_4,
  Diagram1_5,
  Diagram1_6,
  Diagram1_7,
  Diagram1_8,
} from '../components/diagrams/Chapter1Diagrams';

/**
 * 第1章 解法フロー（機械の力学モデル化・運動方程式）
 * 準拠資料：2026年度 機械力学第1・2回補足資料、中間問題集 第1章、中間・期末試験参考資料（事前版）
 */
export const CH1_FLOWCHART_STEPS: FlowchartStep[] = [
  {
    stepNumber: 1,
    title: '機械の力学モデル化（要素分解と座標設定）',
    description: (
      <>
        実際の機械を「質量・慣性をもつ剛体」「弾性をもつばね」「減衰をもつダンパ」の結合系へ簡略化し、変位 <MathTex tex="x" />・回転角 <MathTex tex="\theta" /> の正の向きを決める。
      </>
    ),
    checkPoints: [
      '振動に関わる部位を抽出し、屋根・車体などは剛体ブロックとして表す。',
      '1自由度系か多自由度系かを独立な座標の数で確認する。',
    ],
    accentColor: 'navy',
  },
  {
    stepNumber: 2,
    title: '幾何学的拘束条件と各点変位・速度の導出',
    description: (
      <>
        滑らずに転がる条件（<MathTex tex="x = \pm r\theta" />）やひも・てこ比の拘束条件を立て、剛体の中心から離れた点の水平・鉛直変位および速度を基準座標で表す。
      </>
    ),
    formulas: [
      { label: '滑らずに転がる条件（時計回り正）', tex: 'x = r\\theta,\\quad \\dot{x} = r\\dot{\\theta}' },
    ],
    checkPoints: [
      '回転角の正の向き（時計回り／反時計回り）と並進変位 x の符号の整合を毎回確認する。',
      '微小回転の仮定がある場合のみ sinθ ≈ θ を適用する。',
    ],
    accentColor: 'blue',
  },
  {
    stepNumber: 3,
    title: 'エネルギ法による等価質量・等価剛性・等価減衰',
    description: (
      <>
        運動エネルギ <MathTex tex="T" />・ポテンシャルエネルギ <MathTex tex="U" />・散逸エネルギ <MathTex tex="D" /> を基準座標で表し、2次形式の係数から等価パラメータを読み取る。
      </>
    ),
    formulas: [
      {
        label: '等価パラメータの読み取り',
        tex: 'T = \\frac{1}{2}\\hat{m}\\dot{x}^2,\\quad U = \\frac{1}{2}\\hat{k}x^2,\\quad D = \\frac{1}{2}\\hat{c}\\dot{x}^2',
      },
    ],
    checkPoints: [
      '剛体の運動エネルギには並進成分 (1/2)mẋ² と回転成分 (1/2)Iθ̇² の両方を忘れない。',
      '固定支点で回転のみの円板は並進成分が 0 になる。',
    ],
    accentColor: 'purple',
  },
  {
    stepNumber: 4,
    title: 'ラグランジュ方程式（または自由体図）で立式',
    description: (
      <>
        ラグランジアン <MathTex tex="L = T - U" /> と散逸エネルギ <MathTex tex="D" /> を事前配布資料のラグランジュ方程式へ代入し、運動方程式を整理する。
      </>
    ),
    formulas: [
      {
        label: 'ラグランジュの運動方程式（事前配布資料）',
        tex: '\\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}}\\right) + \\frac{\\partial D}{\\partial \\dot{q}} - \\frac{\\partial L}{\\partial q} = Q_{\\mathrm{nc}}',
      },
    ],
    checkPoints: [
      '非保存力（クーロン摩擦・外力など）は一般化力 Q_nc に整理する。',
      '復元項（kx の項）が加速度項と同じ正の符号になるか検算する。',
    ],
    accentColor: 'emerald',
  },
];

/**
 * 第1章 演習問題全8問（中間問題集 問1-1〜問1-8）
 */
export const CH1_PROBLEMS: ProblemItem[] = [
  {
    id: 'q1-1',
    numberBadge: '中間 問1-1',
    title: '建物の屋根の揺れの力学モデル化',
    typeTags: ['モデル化', '作図'],
    sourceNote: '中間問題集 問1-1 ／ 第1回スライド p.9',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        講義で説明した「建物の屋根の揺れ」をモデル化した力学モデルを図に示せ。
      </p>
    ),
    diagram: <Diagram1_1Problem />,
    diagramCaption: '建物の屋根が水平方向へ揺れる模式図（講義第1回資料より作図）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '剛体として扱う質量要素を特定する',
        color: 'navy',
        content: (
          <p>
            建物の横揺れでは、質量の大きい「屋根」を水平方向（変位 <MathTex tex="x" />）にのみ移動する剛体とみなし、滑らかな床の上を動く車輪付き質量ブロックで表す。
          </p>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '復元・減衰要素を並列に接続する',
        color: 'blue',
        content: (
          <p>
            屋根を支えてたわむ「柱・壁」は、元に戻ろうとする弾性（ばね）と揺れを弱める減衰（ダンパ）を併せ持つため、固定壁と屋根ブロックの間にばねとダンパを並列に接続する。
          </p>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-3">
        <p className="text-xs sm:text-sm font-semibold text-navy-900">
          1自由度の質量（屋根）・ばね＋ダンパ並列（柱・壁）モデル：
        </p>
        <div className="bg-white rounded-xl p-2 border border-emerald-200">
          <Diagram1_1Answer />
        </div>
      </div>
    ),
    answerNote: '講義第1回補足資料 p.9（ページ番号14）および配布解答集 p.1 に準拠。',
  },
  {
    id: 'q1-2',
    numberBadge: '中間 問1-2',
    title: '摩擦ダンパ付き1自由度系の運動方程式',
    typeTags: ['運動方程式', '摩擦ダンパ'],
    sourceNote: '中間問題集 問1-2（図1-1）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        図1-1のように、水平な床に置かれた質量 <MathTex tex="m" /> の物体を、ばね定数 <MathTex tex="k" /> のばねと摩擦力の大きさ <MathTex tex="F_0" /> の摩擦ダンパで接続した。物体の水平方向の変位を <MathTex tex="x" />（右向きを正）とし、この系の運動方程式を示せ。
      </p>
    ),
    diagram: <Diagram1_2 />,
    diagramCaption: '図1-1：ばね k と摩擦ダンパ F₀ を並列接続した系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '物体に働く力を整理する',
        color: 'navy',
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>
              ばねの復元力：<MathTex tex="-kx" />（変位と逆向き）
            </li>
            <li>
              摩擦ダンパによる摩擦力：大きさは速度によらず一定 <MathTex tex="F_0" /> で、常に運動方向（速度 <MathTex tex="\dot{x}" />）と逆向きに働く。
            </li>
          </ul>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '符号関数 sgn を用いて運動方程式を立てる',
        color: 'blue',
        content: (
          <>
            <p>
              速度の符号を表す関数 <MathTex tex="\operatorname{sgn}\dot{x}" /> を用いると、摩擦力は <MathTex tex="-F_0\operatorname{sgn}\dot{x}" /> と表せる（<MathTex tex="\dot{x} > 0" /> で <MathTex tex="+1" />、<MathTex tex="\dot{x} < 0" /> で <MathTex tex="-1" />）。
            </p>
            <MathTex
              tex="m\ddot{x} = -kx - F_0\operatorname{sgn}\dot{x} \implies m\ddot{x} + F_0\operatorname{sgn}\dot{x} + kx = 0"
              display
            />
          </>
        ),
        warningBox: {
          title: '粘性ダンパとの違い',
          content: (
            <>
              粘性ダンパの抵抗力は <MathTex tex="c\dot{x}" />（速度に比例）ですが、摩擦ダンパ（クーロン摩擦）は大きさ一定 <MathTex tex="F_0" /> で向きのみ速度で反転するため <MathTex tex="F_0\operatorname{sgn}\dot{x}" /> となります。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <MathTex tex="m\ddot{x} + F_0\operatorname{sgn}\dot{x} + kx = 0" display />
    ),
    answerNote: '配布解答集 p.1 の表記に準拠（停止時 ẋ = 0 を除く運動中の式）。',
  },
  {
    id: 'q1-3',
    numberBadge: '中間 問1-3',
    title: '転がり円板 A と滑車・おもり B の等価質量',
    typeTags: ['等価質量', '拘束条件', '転がり'],
    sourceNote: '中間問題集 問1-3（図1-2）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図1-2のように、質量 <MathTex tex="M" />、慣性モーメント <MathTex tex="I" /> の円板 A の縁から滑車を介して糸で質量 <MathTex tex="m" /> のおもり B を吊るした。このとき、以下の問に答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            円板中心の水平方向の変位 <MathTex tex="x" /> と、円板の回転角 <MathTex tex="\theta" /> の関係を示せ。ただし、<MathTex tex="x" /> は右向きを正、<MathTex tex="\theta" /> は時計回りを正とする。
          </li>
          <li>
            円板中心の水平方向の変位 <MathTex tex="x" /> と、おもり B の上下方向の変位 <MathTex tex="y" /> の関係を示せ。ただし、上向きを正とする（※問題文末尾の「<MathTex tex="x" /> は上向きを正」は図1-2および解答より <MathTex tex="y" /> の誤記）。
          </li>
          <li>この系の運動エネルギを示せ。</li>
          <li>この系の <MathTex tex="x" /> 方向に関する等価質量を求めよ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram1_3 />,
    diagramCaption: '図1-2：滑らずに転がる円板 A（M, I）と吊り下げおもり B（m）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 転がり拘束条件を求める',
        color: 'navy',
        content: (
          <p>
            円板 A が床に対して滑らずに転がるとき、中心の右向き変位 <MathTex tex="x" /> と時計回り回転角 <MathTex tex="\theta" /> の関係は次式となる。
          </p>
        ),
        warningBox: {
          title: '問題文の誤記について',
          content: (
            <>
              問題集本文の(2)には「ただし、<MathTex tex="x" /> は上向きを正とする」とありますが、図1-2および解答集の文脈から「<MathTex tex="y" /> は上向きを正」の誤記です。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) おもり B の変位 y を求める',
        color: 'blue',
        content: (
          <>
            <p>
              円板 A の中心が右に <MathTex tex="x" /> 進むと、それに伴って糸が <MathTex tex="x" /> だけ引かれる。さらに円板が時計回りに <MathTex tex="\theta" /> 回転するため、円板の上端は中心に対して右へ <MathTex tex="r\theta" /> 移動し、合計で <MathTex tex="x + r\theta" /> だけおもり B が上昇する。
            </p>
            <MathTex tex="y = x + r\theta = 2x \quad (\because x = r\theta)" display />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 運動エネルギ T を立式する',
        color: 'purple',
        content: (
          <>
            <p>
              円板 A の並進運動（<MathTex tex="x" />）、円板 A の回転運動（<MathTex tex="\theta" />）、おもり B の上下運動（<MathTex tex="y" />）の3成分を足し合わせる。
            </p>
            <MathTex
              tex="T = \frac{1}{2}M\dot{x}^2 + \frac{1}{2}I\dot{\theta}^2 + \frac{1}{2}m\dot{y}^2"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 4',
        title: '(4) ẋ のみの式にして等価質量を求める',
        color: 'emerald',
        content: (
          <>
            <p>
              <MathTex tex="\dot{\theta} = \dot{x}/r" /> および <MathTex tex="\dot{y} = 2\dot{x}" /> を代入して整理する。
            </p>
            <MathTex
              tex="T = \frac{1}{2}M\dot{x}^2 + \frac{1}{2}I\left(\frac{\dot{x}}{r}\right)^2 + \frac{1}{2}m(2\dot{x})^2 = \frac{1}{2}\left(M + \frac{I}{r^2} + 4m\right)\dot{x}^2"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="x = r\theta" />
        </div>
        <div>
          (2) <MathTex tex="y = x + r\theta \;(= 2x)" />
        </div>
        <div>
          (3) <MathTex tex="T = \dfrac{1}{2}M\dot{x}^2 + \dfrac{1}{2}I\dot{\theta}^2 + \dfrac{1}{2}m\dot{y}^2" />
        </div>
        <div>
          (4) 等価質量：<MathTex tex="M + \dfrac{I}{r^2} + 4m" />
        </div>
      </div>
    ),
    answerNote: '配布解答集では (2) を y = x + rθ と記載（x = rθ より y = 2x と同値）。',
  },
  {
    id: 'q1-4',
    numberBadge: '中間 問1-4',
    title: '中心下方 a にばね接続された転がり円柱',
    typeTags: ['等価質量', '等価剛性', '転がり'],
    sourceNote: '中間問題集 問1-4（図1-3）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図1-3のように、床の上に質量 <MathTex tex="m" /> の円柱が置かれており、その中心から距離 <MathTex tex="a" /> だけ下方の位置で、ばね定数 <MathTex tex="k" /> のばねで水平に壁と接続されている。円柱の中心の変位を右向きを正として <MathTex tex="x" /> とし、以下の問いに答えよ。なお、円柱の重心周りの慣性モーメントは <MathTex tex="mr^2/2" /> であり、円柱の回転角は微小であるものとする。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の <MathTex tex="x" /> に関する等価質量を求めよ。</li>
          <li>この系の <MathTex tex="x" /> に関する等価剛性を求めよ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram1_4 />,
    diagramCaption: '図1-3：中心から距離 a 下方をばね k で右壁に接続した円柱',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 運動エネルギから等価質量 m̂ を求める',
        color: 'navy',
        content: (
          <>
            <p>
              円柱の回転角を反時計回り正として <MathTex tex="\theta" /> とすると、滑らずに転がる条件より <MathTex tex="x = -r\theta" />（時計回り正なら <MathTex tex="x = r\theta" />）。運動エネルギ <MathTex tex="T" /> は、
            </p>
            <MathTex
              tex="T = \frac{1}{2}m\dot{x}^2 + \frac{1}{2}\left(\frac{1}{2}mr^2\right)\dot{\theta}^2 = \frac{1}{2}m\dot{x}^2 + \frac{1}{4}m\dot{x}^2 = \frac{1}{2}\left(\frac{3}{2}m\right)\dot{x}^2"
              display
            />
          </>
        ),
        warningBox: {
          title: '問題文の記号表記について',
          content: (
            <>
              問題集本文では「ばね定数 <MathTex tex="k_1" />」と表記されていますが、図1-3および配布解答集では <MathTex tex="k" /> として解答しています。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) ばね接続点の変位から等価剛性 k̂ を求める',
        color: 'blue',
        content: (
          <>
            <p>
              円柱が右へ <MathTex tex="x" /> 移動し反時計回りに <MathTex tex="\theta (= -x/r)" /> 回転すると、中心から距離 <MathTex tex="a" /> 下方の点の右向き変位は <MathTex tex="x + a\theta" /> となる。したがって、ばねの伸び <MathTex tex="\Delta" /> は、
            </p>
            <MathTex
              tex="\Delta = -(x + a\theta) = -\left(x - \frac{a}{r}x\right) = -\left(1 - \frac{a}{r}\right)x"
              display
            />
            <p>弾性ポテンシャルエネルギ <MathTex tex="U" /> より等価剛性を読み取る。</p>
            <MathTex
              tex="U = \frac{1}{2}k\Delta^2 = \frac{1}{2}\left(1 - \frac{a}{r}\right)^2 kx^2"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) 等価質量：<MathTex tex="\hat{m} = \dfrac{3}{2}m" />
        </div>
        <div>
          (2) 等価剛性：<MathTex tex="\hat{k} = \left(1 - \dfrac{a}{r}\right)^2 k" />
        </div>
      </div>
    ),
    answerNote: 'a = r（床の接地点）でばね接続点が不動となり k̂ = 0、a = 0（中心）で k̂ = k となることを確認できる。',
  },
  {
    id: 'q1-5',
    numberBadge: '中間 問1-5',
    title: '回転ジョイント固定の円板と滑らかな床の物体',
    typeTags: ['等価質量', '等価剛性', '回転固定'],
    sourceNote: '中間問題集 問1-5（図1-4）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図1-4のように、滑らかな床に置かれた質量 <MathTex tex="m" /> の物体が、質量 <MathTex tex="m" /> の均質な円板と、円板の中心の上方 <MathTex tex="r/2" /> の位置で水平にひもで接続されている。円板はその中心で回転ジョイントにより床に拘束されている。円板と壁は、円板の中心の上方 <MathTex tex="r" /> の位置で水平にばね定数 <MathTex tex="k" /> のばねで接続されており、物体と壁もばね定数 <MathTex tex="k" /> のばねで接続されている。物体の変位を <MathTex tex="x" />（右向きを正）とするとき、以下の問いに答えよ。なお、ひもは緩むことがないものとし、円板の回転角は微小であるものとする。また、円板の慣性モーメントは <MathTex tex="mr^2/2" /> である。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の <MathTex tex="x" /> に関する等価質量を求めよ。</li>
          <li>この系の <MathTex tex="x" /> に関する等価剛性を求めよ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram1_5 />,
    diagramCaption: '図1-4：中心固定の円板と滑らかな床上の質量ブロック',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: 'ひも接続点の拘束条件を求める',
        color: 'navy',
        content: (
          <>
            <p>
              物体が右へ <MathTex tex="x" /> 動くと、円板の中心上方 <MathTex tex="r/2" /> の点も右へ <MathTex tex="x" /> 移動する。円板の回転角を時計回り正として <MathTex tex="\theta" /> とおけば、微小角近似のもとで次式が成り立つ。
            </p>
            <MathTex tex="x = \frac{r}{2}\theta \implies \theta = \frac{2}{r}x" display />
          </>
        ),
        warningBox: {
          title: '配布解答の回転向き表現に関する注記',
          content: (
            <>
              配布解答集では「反時計回りを正として <MathTex tex="\theta" /> とすると <MathTex tex="x = \frac{r}{2}\theta" />」と記述されていますが、図1-4では右向き変位 <MathTex tex="x > 0" /> のとき円板は<strong>時計回り</strong>に回転するため、幾何学的には時計回り正で <MathTex tex="x = \frac{r}{2}\theta" /> です（等価質量・等価剛性の値は変わりません）。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '(1) 運動エネルギから等価質量を求める',
        color: 'blue',
        content: (
          <>
            <p>
              円板の中心は回転ジョイントで固定されているため並進運動はなく、回転エネルギのみを持つ。
            </p>
            <MathTex
              tex="T = \frac{1}{2}m\dot{x}^2 + \frac{1}{2}\left(\frac{1}{2}mr^2\right)\dot{\theta}^2 = \frac{1}{2}m\dot{x}^2 + \frac{1}{4}mr^2\left(\frac{2\dot{x}}{r}\right)^2 = \frac{1}{2}(3m)\dot{x}^2"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(2) 弾性エネルギから等価剛性を求める',
        color: 'emerald',
        content: (
          <>
            <p>
              右ばねの縮みは <MathTex tex="x" />、左ばね（中心上方 <MathTex tex="r" /> に接続）の伸びは <MathTex tex="r\theta = 2x" /> である。
            </p>
            <MathTex
              tex="U = \frac{1}{2}kx^2 + \frac{1}{2}k(r\theta)^2 = \frac{1}{2}kx^2 + \frac{1}{2}k(2x)^2 = \frac{1}{2}(5k)x^2"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) 等価質量：<MathTex tex="3m" />
        </div>
        <div>
          (2) 等価剛性：<MathTex tex="5k" />
        </div>
      </div>
    ),
  },
  {
    id: 'q1-6',
    numberBadge: '中間 問1-6',
    title: '段差のある床上の2つの転がり円柱 A・B',
    typeTags: ['等価剛性', '等価質量', '連成拘束'],
    sourceNote: '中間問題集 問1-6（図1-5）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図1-5のように、半径 <MathTex tex="r" /> の円柱 A と半径 <MathTex tex="2r" /> の円柱 B を高さ <MathTex tex="r" /> の段差のある床に置き、B の中心から距離 <MathTex tex="r" /> だけ上方の点と A の外周を糸が水平になるように接続した。さらに、円柱 A の中心をばね定数 <MathTex tex="k" /> のばねで、円柱 B の中心から距離 <MathTex tex="r" /> だけ下方の点をばね定数 <MathTex tex="3k" /> のばねで、それぞれ壁と接続した。円柱 A の中心の変位を右向きを正として <MathTex tex="x" /> とし、以下の問いに答えよ。なお、円柱の回転角はいずれも微小であるものとする。また、質量 <MathTex tex="M" />、半径 <MathTex tex="R" /> の円柱の重心周りの慣性モーメントは <MathTex tex="MR^2/2" /> であることを用いてよい。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の <MathTex tex="x" /> に関する等価剛性を求めよ。</li>
          <li>この系の <MathTex tex="x" /> に関する等価質量を求めよ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram1_6 />,
    diagramCaption: '図1-5：段差のある床上の円柱 B（3m, 2r）と円柱 A（m, r）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '円柱 A・B の拘束条件を x で表す',
        color: 'navy',
        content: (
          <>
            <p>
              円柱 B の中心変位を <MathTex tex="x_2" />（右向き正）、円柱 A・B の回転角をそれぞれ <MathTex tex="\theta_1, \theta_2" />（反時計回り正）とおく。滑らずに転がる条件と水平な糸の条件は次の3式。
            </p>
            <MathTex
              tex="x = -r\theta_1,\qquad x_2 = -2r\theta_2,\qquad x_2 - r\theta_2 = x - r\theta_1"
              display
            />
            <p>
              第1・2式より <MathTex tex="-r\theta_1 = x" />、<MathTex tex="-r\theta_2 = x_2/2" /> なので、第3式に代入すると、
            </p>
            <MathTex
              tex="x_2 + \frac{x_2}{2} = x + x \implies \frac{3}{2}x_2 = 2x \implies x_2 = \frac{4}{3}x"
              display
            />
            <MathTex
              tex="\theta_1 = -\frac{x}{r},\qquad \theta_2 = -\frac{x_2}{2r} = -\frac{2}{3r}x"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(1) ポテンシャルエネルギ U から等価剛性を求める',
        color: 'blue',
        content: (
          <>
            <p>
              右ばね <MathTex tex="k" /> の変位は <MathTex tex="x" />、左ばね <MathTex tex="3k" />（B の中心下方 <MathTex tex="r" /> に接続）の右向き変位は <MathTex tex="x_2 + r\theta_2 = \dfrac{4}{3}x - \dfrac{2}{3}x = \dfrac{2}{3}x" /> となる。
            </p>
            <MathTex
              tex="U = \frac{1}{2}kx^2 + \frac{1}{2}(3k)(x_2 + r\theta_2)^2 = \frac{1}{2}kx^2 + \frac{1}{2}(3k)\left(\frac{2}{3}x\right)^2 = \frac{1}{2}\left(\frac{7}{3}k\right)x^2"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(2) 運動エネルギ T から等価質量を求める',
        color: 'emerald',
        content: (
          <>
            <p>
              円柱 A（質量 <MathTex tex="m" />、半径 <MathTex tex="r" />）と円柱 B（質量 <MathTex tex="3m" />、半径 <MathTex tex="2r" />）の並進・回転エネルギをすべて足し合わせる。
            </p>
            <MathTex
              tex="T = \frac{1}{2}m\dot{x}^2 + \frac{1}{2}\left(\frac{1}{2}mr^2\right)\dot{\theta}_1^2 + \frac{1}{2}(3m)\dot{x}_2^2 + \frac{1}{2}\left(\frac{1}{2}\cdot 3m(2r)^2\right)\dot{\theta}_2^2"
              display
            />
            <MathTex
              tex="T = \frac{1}{2}\left[m + \frac{1}{2}m + 3m\left(\frac{4}{3}\right)^2 + 6m\left(\frac{2}{3}\right)^2\right]\dot{x}^2 = \frac{1}{2}\left(\frac{3}{2} + \frac{16}{3} + \frac{8}{3}\right)m\dot{x}^2 = \frac{1}{2}\left(\frac{19}{2}m\right)\dot{x}^2"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) 等価剛性：<MathTex tex="\dfrac{7}{3}k" />
        </div>
        <div>
          (2) 等価質量：<MathTex tex="\dfrac{19}{2}m" />
        </div>
      </div>
    ),
    answerNote: '配布解答集 p.2 の (1) 冒頭に「円柱Bの中心の変位を x」と誤記がありますが、式と問題図では円柱 A の中心変位が x、円柱 B が x₂ です。',
  },
  {
    id: 'q1-7',
    numberBadge: '中間 問1-7',
    title: '天井ばね・左壁ダッシュポット付き転がり円板',
    typeTags: ['運動方程式', '散逸エネルギ', 'ラグランジュ'],
    sourceNote: '中間問題集 問1-7（図1-6）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        質量 <MathTex tex="m" /> の円板を、ばね定数 <MathTex tex="k" /> のばねと減衰係数 <MathTex tex="c" /> のダッシュポットを介して図1-6のように壁と接続した。円板の回転角が微小である場合の、この円板の中心の <MathTex tex="x" /> 方向に関する運動方程式を求めよ。なお、円板と床は滑らずに転がるものとする。また、円板の慣性モーメントは <MathTex tex="mr^2/2" /> であることを用いてよい。
      </p>
    ),
    diagram: <Diagram1_7 />,
    diagramCaption: '図1-6：鉛直ばね k（中心から左 a）と水平ダンパ c（中心から下 b）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '転がり条件と各接続点の変位・速度を求める',
        color: 'navy',
        content: (
          <>
            <p>
              円板の回転角を時計回り正として <MathTex tex="\theta" /> とすると、滑らずに転がる条件より <MathTex tex="x = r\theta" />。微小角近似のもとで、
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                ばね接続点（中心から左 <MathTex tex="a" />）の上下変位：<MathTex tex="a\theta = \dfrac{a}{r}x" />（時計回り回転で上昇、水平移動による伸びは2次の微小量として無視）
              </li>
              <li>
                ダッシュポット接続点（中心から下 <MathTex tex="b" />）の右向き変位・速度：<MathTex tex="x - b\theta = \left(1 - \dfrac{b}{r}\right)x" />、速度 <MathTex tex="\left(1 - \dfrac{b}{r}\right)\dot{x}" />
              </li>
            </ul>
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: 'T, U, D を構成する',
        color: 'blue',
        content: (
          <MathTex
            tex="T = \frac{1}{2}m\dot{x}^2 + \frac{1}{2}\left(\frac{1}{2}mr^2\right)\left(\frac{\dot{x}}{r}\right)^2 = \frac{3}{4}m\dot{x}^2"
            display
          />
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: 'U・D を求め、ラグランジュ方程式へ代入する',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="U = \frac{1}{2}k\left(\frac{a}{r}\right)^2 x^2,\qquad D = \frac{1}{2}c\left(1 - \frac{b}{r}\right)^2 \dot{x}^2"
              display
            />
            <p>
              <MathTex tex="L = T - U" /> および <MathTex tex="D" /> をラグランジュ方程式 <MathTex tex="\dfrac{d}{dt}\left(\dfrac{\partial L}{\partial \dot{x}}\right) + \dfrac{\partial D}{\partial \dot{x}} - \dfrac{\partial L}{\partial x} = 0" /> に代入すると、運動方程式が得られる。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <MathTex
        tex="\frac{3}{2}m\ddot{x} + \left(1 - \frac{b}{r}\right)^2 c\dot{x} + \left(\frac{a}{r}\right)^2 kx = 0"
        display
      />
    ),
  },
  {
    id: 'q1-8',
    numberBadge: '中間 問1-8',
    title: '3小球・棒・3ばねによる3自由度系の運動方程式',
    typeTags: ['多自由度', 'ラグランジュ', '内分点'],
    sourceNote: '中間問題集 問1-8（図1-7）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図1-7のように、質量 <MathTex tex="m" /> の小球 A と B をばね定数 <MathTex tex="k" /> のばねを介して天井から吊るし、小球同士を質量の無視できる長さ <MathTex tex="3a" /> の棒でつないだ。さらに、この棒の小球 A から長さ <MathTex tex="a" /> となる点 D からばね定数 <MathTex tex="k" /> のばねを介して小球 C を吊るした。ただし、これらの小球は上下方向に微小に動くものとする。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            小球 A, B, C のつり合い位置からの変位をそれぞれ <MathTex tex="x_1, x_2, x_3" /> とし、この系の運動エネルギ <MathTex tex="T" /> を示せ。
          </li>
          <li>
            点 D の上下方向の変位を <MathTex tex="x_1, x_2" /> を用いて表せ。
          </li>
          <li>
            この系のポテンシャルエネルギを <MathTex tex="x_1, x_2, x_3" /> を用いて表せ。
          </li>
          <li>
            <MathTex tex="x_1" /> に関する運動方程式を示せ。
          </li>
          <li>
            <MathTex tex="x_2" /> に関する運動方程式を示せ。（※配布解答集の食い違いあり・解説参照）
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram1_8 />,
    diagramCaption: '図1-7：長さ 3a の棒で結んだ A・B と、点 D から吊るした C',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 運動エネルギ T と (2) 点 D の変位 x_D',
        color: 'navy',
        content: (
          <>
            <p>棒の質量は無視できるため、3つの小球の上下運動のみを足し合わせる。</p>
            <MathTex
              tex="T = \frac{1}{2}m\dot{x}_1^2 + \frac{1}{2}m\dot{x}_2^2 + \frac{1}{2}m\dot{x}_3^2"
              display
            />
            <p>
              点 D は線分 AB を <MathTex tex="a : 2a = 1 : 2" /> に内分する点であるから、変位 <MathTex tex="x_D" /> は次式となる。
            </p>
            <MathTex
              tex="x_D = x_1 + \frac{a}{a + 2a}(x_2 - x_1) = \frac{2x_1 + x_2}{3}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(3) ポテンシャルエネルギ U',
        color: 'blue',
        content: (
          <>
            <p>
              つり合い位置を基準にとれば重力ポテンシャルの変化はばねの静的たわみと相殺するため、3つのばねの弾性エネルギの和のみで表せる。
            </p>
            <MathTex
              tex="U = \frac{1}{2}kx_1^2 + \frac{1}{2}kx_2^2 + \frac{1}{2}k(x_3 - x_D)^2 = \frac{1}{2}kx_1^2 + \frac{1}{2}kx_2^2 + \frac{1}{2}k\left(x_3 - \frac{2x_1 + x_2}{3}\right)^2"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(4) x₁ の運動方程式をラグランジュ方程式で導く',
        color: 'purple',
        content: (
          <>
            <MathTex
              tex="\frac{\partial U}{\partial x_1} = kx_1 + k\left(x_3 - \frac{2x_1 + x_2}{3}\right)\left(-\frac{2}{3}\right) = \frac{13}{9}kx_1 + \frac{2}{9}kx_2 - \frac{2}{3}kx_3"
              display
            />
            <MathTex
              tex="m\ddot{x}_1 + \frac{13}{9}kx_1 + \frac{2}{9}kx_2 - \frac{2}{3}kx_3 = 0"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 4',
        title: '(5) x₂ の運動方程式（および配布解答集の x₃ 式との比較）',
        color: 'emerald',
        content: (
          <>
            <p>
              問題文で問われている <MathTex tex="x_2" /> について偏微分すると次のとおり。
            </p>
            <MathTex
              tex="\frac{\partial U}{\partial x_2} = kx_2 + k\left(x_3 - \frac{2x_1 + x_2}{3}\right)\left(-\frac{1}{3}\right) = \frac{2}{9}kx_1 + \frac{10}{9}kx_2 - \frac{1}{3}kx_3"
              display
            />
            <MathTex
              tex="m\ddot{x}_2 + \frac{2}{9}kx_1 + \frac{10}{9}kx_2 - \frac{1}{3}kx_3 = 0"
              display
            />
          </>
        ),
        warningBox: {
          title: '重要：問題文と配布解答集(5)の食い違い',
          content: (
            <div className="space-y-1">
              <p>
                問題集(5)では「<strong><MathTex tex="x_2" /></strong> に関する運動方程式を示せ」と問われていますが、配布解答集 p.3 の (5) には「<strong><MathTex tex="x_3" /></strong> に関する運動方程式」が記載されています：
              </p>
              <MathTex
                tex="m\ddot{x}_3 - \frac{2}{3}kx_1 - \frac{1}{3}kx_2 + kx_3 = 0 \quad\text{（配布解答集 (5) の記載）}"
                display
              />
            </div>
          ),
        },
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="T = \dfrac{1}{2}m\dot{x}_1^2 + \dfrac{1}{2}m\dot{x}_2^2 + \dfrac{1}{2}m\dot{x}_3^2" />
        </div>
        <div>
          (2) <MathTex tex="x_D = \dfrac{2x_1 + x_2}{3}" />
        </div>
        <div>
          (3) <MathTex tex="U = \dfrac{1}{2}kx_1^2 + \dfrac{1}{2}kx_2^2 + \dfrac{1}{2}k\left(x_3 - \dfrac{2x_1 + x_2}{3}\right)^2" />
        </div>
        <div>
          (4) <MathTex tex="m\ddot{x}_1 + \dfrac{13}{9}kx_1 + \dfrac{2}{9}kx_2 - \dfrac{2}{3}kx_3 = 0" />
        </div>
        <div>
          (5) 問題文（<MathTex tex="x_2" />）：<MathTex tex="m\ddot{x}_2 + \dfrac{2}{9}kx_1 + \dfrac{10}{9}kx_2 - \dfrac{1}{3}kx_3 = 0" />
        </div>
        <div className="text-xs sm:text-sm text-amber-900">
          （参考：配布解答集(5)記載の <MathTex tex="x_3" /> 式：<MathTex tex="m\ddot{x}_3 - \dfrac{2}{3}kx_1 - \dfrac{1}{3}kx_2 + kx_3 = 0" />）
        </div>
      </div>
    ),
    answerNote: '問題文(5)の x₂ と配布解答集(5)の x₃ の差異は講義・演習時に原本でご確認ください。',
  },
];
