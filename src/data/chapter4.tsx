import type { FlowchartStep, ProblemItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';
import {
  Diagram2_1,
  Diagram2_2,
  Diagram2_3,
  Diagram2_4,
  Diagram2_5,
  Diagram2_6,
  Diagram2_7,
  Diagram2_7Vectors,
  Diagram2_8,
  Diagram2_8Vectors,
  Diagram2_9,
  Diagram2_10,
  DiagramCh4WhirlingResponse,
  DiagramDiscSGW,
} from '../components/diagrams/Chapter4Diagrams';

/**
 * 第4章 解法フロー（回転軸のふれまわり振動・動つり合わせ）
 * 準拠資料：2026年度 機械力学第9回補足資料1・2、期末問題集 第2章（問2-1〜2-10）、期末試験参考資料（事前公開版）
 */
export const CH4_FLOWCHART_STEPS: FlowchartStep[] = [
  {
    stepNumber: 1,
    title: '軸中心 S と重心 G の幾何関係から運動方程式・応答を求める',
    description: (
      <>
        静たわみ <MathTex tex="\delta" /> とつり合いから軸剛性 <MathTex tex="k" />（または <MathTex tex="K" />）を求め、円板中心 S<MathTex tex="(x_S, y_S)" /> と重心 G<MathTex tex="(x_G, y_G)" /> の偏心距離 <MathTex tex="r" /> を介して運動方程式と定常応答を導く。ここで振動数比は <MathTex tex="\eta = \omega / \omega_n" />（<MathTex tex="\omega_c" /> 表記も同じ）である。
      </>
    ),
    formulas: [
      {
        label: '円板中心 S と重心 G の応答（期末参考資料・第9回スライド p.3）',
        tex: 'x_S = \\frac{\\eta^2}{1 - \\eta^2} r \\cos\\omega t,\\quad y_S = \\frac{\\eta^2}{1 - \\eta^2} r \\sin\\omega t',
      },
      {
        tex: 'x_G = \\frac{1}{1 - \\eta^2} r \\cos\\omega t,\\quad y_G = \\frac{1}{1 - \\eta^2} r \\sin\\omega t',
      },
    ],
    checkPoints: [
      'ω < ωₙ（η < 1）では S と G が同位相（O–S–G の順）、ω > ωₙ（η > 1）では逆位相（S–O–G の順）となり、ω ≫ ωₙ で重心の振幅は 0 に近づく（自動調心作用）。',
      '振幅の大きさを問われたときは必ず絶対値 |1/(1-η²)| や |η²/(1-η²)| をとる。',
    ],
    accentColor: 'amber',
  },
  {
    stepNumber: 2,
    title: '危険速度の算出とダンカレーの実験公式',
    description: (
      <>
        単一円板では振幅が発散する条件（<MathTex tex="\eta = 1" />）から危険速度 <MathTex tex="\omega_n = \sqrt{k / M_{\mathrm{total}}}" /> を求める。1本の軸に <MathTex tex="N" /> 個の円板が取り付けられている場合は、講義第9回補足資料2 p.7 の<strong>ダンカレーの実験公式</strong>（誤差 3〜4%）を用いる。
      </>
    ),
    formulas: [
      {
        label: '単一円板の危険速度（第9回スライド p.6）',
        tex: '\\omega_n = \\sqrt{\\frac{k}{M}},\\qquad k = \\frac{Mg}{\\delta}',
      },
      {
        label: 'ダンカレーの実験公式（第9回スライド p.7・期末参考資料）',
        tex: '\\frac{1}{\\Omega^2} = \\frac{1}{\\omega_0^2} + \\frac{1}{\\omega_1^2} + \\cdots + \\frac{1}{\\omega_N^2}',
      },
    ],
    checkPoints: [
      'ω₀ は軸のみ時の危険速度、ωᵢ は軸に円板 i のみを取り付けたときの危険速度。',
      '危険速度は全質量と軸剛性のみで決まり、偏心量 r（静不つり合いの大きさ）には依存しない。',
      'たわみ δ・長さ・質量は SI 単位（m, kg, N, rad/s）に統一してから代入する。',
    ],
    accentColor: 'navy',
  },
  {
    stepNumber: 3,
    title: 'レーリーの方法（エネルギ法）による危険速度の推定',
    description: (
      <>
        「危険速度＝固有角振動数」であることを利用し、回転中の軸のたわみ形状を重力による静たわみ <MathTex tex="y_i" /> で近似して、最大運動エネルギ <MathTex tex="T_{\max}" /> と最大ポテンシャルエネルギ <MathTex tex="U_{\max}" /> を等置する（第9回スライド p.8〜11）。
      </>
    ),
    formulas: [
      {
        label: 'エネルギー保存則 T_max = U_max（複数円板 M_i, 静たわみ y_i）',
        tex: 'T_{\\max} = \\frac{1}{2}\\Omega^2 \\sum_{i=1}^{N} M_i y_i^2,\\qquad U_{\\max} = \\frac{g}{2} \\sum_{i=1}^{N} M_i y_i',
      },
      {
        label: 'レーリーの公式（第9回スライド p.11）',
        tex: '\\Omega^2 = \\frac{g \\displaystyle\\sum_{i=1}^{N} M_i y_i}{\\displaystyle\\sum_{i=1}^{N} M_i y_i^2}',
      },
    ],
    checkPoints: [
      '各円板 i に対する仮想的な軸ばね定数 kᵢ = Mᵢ g / yᵢ を用いて U_max を構成している。',
      '各静たわみ yᵢ は実測するか、材料力学のたわみ公式から求める。',
    ],
    accentColor: 'blue',
  },
  {
    stepNumber: 4,
    title: '2面修正による静不つり合い・偶不つり合いの除去',
    description: (
      <>
        修正面 A・B（面間距離 <MathTex tex="l" />）でモーメントのつり合いをそれぞれ立て、不つり合いベクトル <MathTex tex="\mathbf{M}_i = m_i \mathbf{r}_i" /> の <MathTex tex="x, y" /> 成分ごとに連立して解く。同一平面内のつり合わせでは、静不つり合い（力の総和＝0）と偶不つり合い（モーメント総和＝0）の2式を連立する。
      </>
    ),
    formulas: [
      {
        label: '2面修正のつり合い式（期末参考資料）',
        tex: '\\mathbf{U}_1 = -\\frac{b \\mathbf{M}_1 + d \\mathbf{M}_2}{l},\\qquad \\mathbf{U}_2 = -\\frac{a \\mathbf{M}_1 + c \\mathbf{M}_2}{l}',
      },
    ],
    checkPoints: [
      '各質点の角度は x 軸正方向から反時計回りに測り、(cos θ, sin θ) に分解してから足し合わせる。',
      'atan2(y, x) で象限を必ず確認し、負角（例：−93.4 deg）と 0〜360° の正角（例：267 deg）の対応を確認する。',
      '※ 下図は講義第9回スライド p.3 準拠の振幅倍率曲線：',
    ],
    accentColor: 'emerald',
  },
];

/** 第4章 解法フロー補足図（Chapter4Page側で必要に応じて参照可能） */
export const CH4_FLOWCHART_DIAGRAM = <DiagramCh4WhirlingResponse />;

/**
 * 第4章 演習問題全10問（期末問題集 第2章 問2-1〜問2-10）
 */
export const CH4_PROBLEMS: ProblemItem[] = [
  {
    id: 'q4-1',
    numberBadge: '期末 問2-1',
    title: '錘を取り付けた円板の剛性・偏心・危険速度・重心半径',
    typeTags: ['危険速度', '静たわみ', '重心応答'],
    sourceNote: '期末問題集 問2-1（図2-1）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-1のように、偏心の無い質量 <MathTex tex="M\,[\mathrm{kg}]" /> の円板 C の中心 S を回転軸 O–O′ に取り付けた。この円板の中心 S から距離 <MathTex tex="h" /> だけ離れた点に質量 <MathTex tex="m\,[\mathrm{kg}]" /> の錘 W を取り付けると、取り付ける前に比べて、円板の中心 S は重力により <MathTex tex="\delta\,[\mathrm{m}]" /> だけ下方にたわんだ。このとき、以下の問いに答えよ。ただし、重力加速度を <MathTex tex="g\,[\mathrm{m/s^2}]" /> とし、回転軸 O–O′ の質量は無視できるものとする。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>回転軸 O–O′ の、回転軸に垂直な方向の剛性（ばね定数）を求めよ。</li>
          <li>錘 W を取り付けた円板の、中心 S から重心までの距離を求めよ。</li>
          <li>この回転軸の危険速度を求めよ。</li>
          <li>
            この軸を回転速度 <MathTex tex="\omega = \sqrt{g / \delta}\,[\mathrm{rad/s}]" /> で回転させたときの、円板の重心 G の円運動の半径 <MathTex tex="R" /> を求めよ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_1 />,
    diagramCaption: '図2-1：偏心なし円板 C（質量 M）と回転軸 O–O′',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 増えた重力とたわみ δ のつり合いから軸剛性 k を求める',
        color: 'navy',
        content: (
          <>
            <p>
              錘 W（質量 <MathTex tex="m" />）を取り付ける<strong>前と比べて</strong>新たに <MathTex tex="\delta" /> たわんだため、つり合いに関与する荷重は <MathTex tex="mg" /> である。ばね定数を <MathTex tex="k" /> とすると、
            </p>
            <MathTex tex="mg = k\delta \implies k = \frac{mg}{\delta}" display />
          </>
        ),
        warningBox: {
          title: '問2-2との違いに注意',
          content: (
            <p>
              本問は「錘 W を付けたことで増えたたわみ <MathTex tex="\delta" />」なので <MathTex tex="k = mg/\delta" />。一方、問2-2は「円板 M 自身によるたわみ <MathTex tex="\delta" />」なので <MathTex tex="k = Mg/\delta" /> となる。問題文の主語を必ず確認する。
            </p>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 中心 S から重心 G までの距離 r を求める',
        color: 'blue',
        content: (
          <div className="space-y-2">
            <p>
              円板の中心 S から重心 G までの距離を <MathTex tex="r" /> とすると、G 周りの質量モーメントのつり合いより、
            </p>
            <MathTex tex="Mr = m(h - r) \implies (M + m)r = mh \implies r = \frac{m}{M + m}h" display />
            <div className="bg-slate-50 rounded-xl p-2 border border-slate-200 flex justify-center">
              <DiagramDiscSGW discLabel="C (M)" weightLabel="W (m)" distLabel="h" />
            </div>
          </div>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 危険速度 ω_c を求める',
        color: 'purple',
        content: (
          <>
            <p>
              回転体の全質量は <MathTex tex="M + m" />、軸剛性は <MathTex tex="k = mg/\delta" /> であるから、危険速度 <MathTex tex="\omega_c" /> は、
            </p>
            <MathTex
              tex="\omega_c = \sqrt{\frac{k}{M + m}} = \sqrt{\frac{mg}{(M + m)\delta}}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 4',
        title: '(4) 重心 G の円運動半径 R を求める',
        color: 'emerald',
        content: (
          <>
            <p>
              <MathTex tex="\eta = \omega / \omega_c" /> とすると、重心 G の定常応答は <MathTex tex="x_G = \frac{1}{1-\eta^2}r\cos\omega t" />、<MathTex tex="y_G = \frac{1}{1-\eta^2}r\sin\omega t" /> である。よって円運動の半径 <MathTex tex="R" />（注：問2-4の偏心量 <MathTex tex="R" /> とは別記号）は、
            </p>
            <MathTex
              tex="R = \sqrt{x_G^2 + y_G^2} = \left|\frac{1}{1 - \eta^2}\,r\right|"
              display
            />
            <p>
              ここで <MathTex tex="\omega = \sqrt{g/\delta}" /> より、
            </p>
            <MathTex
              tex="\eta^2 = \frac{\omega^2}{\omega_c^2} = \frac{g/\delta}{mg/\{(M+m)\delta\}} = \frac{M + m}{m}"
              display
            />
            <MathTex
              tex="1 - \eta^2 = 1 - \frac{M + m}{m} = -\frac{M}{m}"
              display
            />
            <p>したがって、</p>
            <MathTex
              tex="R = \left|\frac{1}{-M/m} \cdot \frac{m}{M + m}h\right| = \frac{m^2}{M(M + m)}h"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="k = \dfrac{mg}{\delta}\,[\mathrm{N/m}]" />
        </div>
        <div>
          (2) <MathTex tex="r = \dfrac{m}{M + m}h\,[\mathrm{m}]" />
        </div>
        <div>
          (3) <MathTex tex="\omega_c = \sqrt{\dfrac{mg}{(M + m)\delta}}\,[\mathrm{rad/s}]" />
        </div>
        <div>
          (4) <MathTex tex="R = \dfrac{m^2}{M(M + m)}h\,[\mathrm{m}]" />
        </div>
      </div>
    ),
    answerNote: '配布解答集 p.2〜3 に準拠。(4) で求めているのは「円板中心 S」ではなく「重心 G」の円運動半径である点に注意。',
  },
  {
    id: 'q4-2',
    numberBadge: '期末 問2-2',
    title: '円板の重力たわみと運動方程式の導出',
    typeTags: ['運動方程式', '危険速度', '静たわみ'],
    sourceNote: '期末問題集 問2-2（図2-2）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-2のように、回転可能な軸 O–O′ に偏心のない質量 <MathTex tex="M" /> の円板の中心 S を取り付けたところ、軸は円板の重力により変位 <MathTex tex="\delta" /> だけたわんだ。重力加速度を <MathTex tex="g" /> とし、以下の問いに答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この軸の円板中心 S における剛性を <MathTex tex="M, \delta, g" /> を用いて表せ。</li>
          <li>
            円板の中心 S から距離 <MathTex tex="d" /> だけ離れたところに、質量 <MathTex tex="m" /> のおもりを取り付けた。このとき、円板の中心 S とおもりを取り付けた円板の重心 G の距離を求めよ。
          </li>
          <li>
            円板の中心 S の座標を <MathTex tex="(x_S, y_S)" /> とし、円板におもりを取り付けた状態でこの軸を角速度 <MathTex tex="\omega" /> で回転させたときの円板の運動方程式を表せ。
          </li>
          <li>この回転軸の危険速度を求めよ。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_2 />,
    diagramCaption: '図2-2：円板自身の重力で δ たわむ回転軸 O–O′',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 軸の剛性 k を求める',
        color: 'navy',
        content: (
          <>
            <p>円板 C（質量 <MathTex tex="M" />）の重力と軸の復元力のつり合いより、</p>
            <MathTex tex="k\delta = Mg \implies k = \frac{Mg}{\delta}" display />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 中心 S から重心 G までの距離 r を求める',
        color: 'blue',
        content: (
          <>
            <p>
              おもりは中心 S から距離 <MathTex tex="d" />（問2-1の <MathTex tex="h" /> に相当）にあるので、G 周りの質量モーメントつり合いより、
            </p>
            <MathTex tex="Mr = m(d - r) \implies r = \frac{md}{M + m}" display />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 重心 G の運動方程式から中心 S の運動方程式へ変換する',
        color: 'purple',
        content: (
          <>
            <p>
              おもりを含めた円板全体の重心座標を <MathTex tex="(x_G, y_G)" /> とすると、復元力は軸のたわみ（円板中心 S の座標）に比例して働くため、<MathTex tex="x" /> 方向の運動方程式は、
            </p>
            <MathTex tex="(M + m)\ddot{x}_G + \frac{Mg}{\delta}x_S = 0" display />
            <p>
              <MathTex tex="t = 0" /> で SG が <MathTex tex="x" /> 軸正方向を向くとすると、S と G の幾何関係は、
            </p>
            <MathTex
              tex="x_G = x_S + \frac{md}{M + m}\cos\omega t,\qquad y_G = y_S + \frac{md}{M + m}\sin\omega t"
              display
            />
            <p>
              <MathTex tex="x_G" /> を2回微分して代入する。
            </p>
            <MathTex
              tex="(M + m)\left(\ddot{x}_S - \frac{md}{M + m}\omega^2\cos\omega t\right) + \frac{Mg}{\delta}x_S = 0"
              display
            />
            <MathTex
              tex="\therefore (M + m)\ddot{x}_S + \frac{Mg}{\delta}x_S = md\omega^2\cos\omega t"
              display
            />
            <p>
              <MathTex tex="y" /> 方向も同様に整理すると、
            </p>
            <MathTex
              tex="(M + m)\ddot{y}_S + \frac{Mg}{\delta}y_S = md\omega^2\sin\omega t"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 4',
        title: '(4) 危険速度 ω_c を求める',
        color: 'emerald',
        content: (
          <>
            <p>
              有効質量が <MathTex tex="M + m" />、軸剛性が <MathTex tex="Mg/\delta" /> であるから、
            </p>
            <MathTex
              tex="\omega_c = \sqrt{\frac{Mg/\delta}{M + m}} = \sqrt{\frac{Mg}{(M + m)\delta}}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="k = \dfrac{Mg}{\delta}" />
        </div>
        <div>
          (2) <MathTex tex="r = \dfrac{md}{M + m}" />
        </div>
        <div>
          (3){' '}
          <MathTex tex="(M + m)\ddot{x}_S + \dfrac{Mg}{\delta}x_S = md\omega^2\cos\omega t,\quad (M + m)\ddot{y}_S + \dfrac{Mg}{\delta}y_S = md\omega^2\sin\omega t" />
        </div>
        <div>
          (4) <MathTex tex="\omega_c = \sqrt{\dfrac{Mg}{(M + m)\delta}}" />
        </div>
      </div>
    ),
    answerNote: '配布解答集 p.3 に準拠。問2-1 (3) と異なり分子が Mg になっている点に注意。',
  },
  {
    id: 'q4-3',
    numberBadge: '期末 問2-3',
    title: '静たわみからの数値計算（剛性・偏心・危険速度・円運動半径）',
    typeTags: ['数値計算', '危険速度', '振幅'],
    sourceNote: '期末問題集 問2-3（図2-3）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-3のように、質量の無視できる回転軸 O–O′ に、偏心が生じないように質量 <MathTex tex="2.0\,[\mathrm{kg}]" /> の円板 C を取り付けたところ、円板の取り付け点 S において、回転軸は重力により <MathTex tex="0.49\,[\mathrm{mm}]" /> だけたわんだ。このとき、次の問いに答えよ。なお、重力加速度は <MathTex tex="9.8\,[\mathrm{m/s^2}]" /> とせよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            回転軸 O–O′ の、回転軸に垂直な方向の剛性（ばね定数）を求めよ。なお、単位は <MathTex tex="[\mathrm{N/m}]" /> として答えよ。
          </li>
        </ol>
        <p>
          次に、円板の取り付け点 S から距離 <MathTex tex="0.1\,[\mathrm{m}]" /> だけ離れた位置に質量 <MathTex tex="0.040\,[\mathrm{kg}]" /> の錘を取り付け、偏心を生じさせた。このとき、以下の問に答えよ。
        </p>
        <ol start={2} className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            錘を取り付けた円板の重心 G と、点 S との間の距離を求めよ。なお、単位は <MathTex tex="[\mathrm{mm}]" /> として答えよ。
          </li>
          <li>
            この回転軸の危険速度を求めよ。なお、単位は <MathTex tex="[\mathrm{rad/s}]" /> として答えよ。
          </li>
          <li>
            この軸を回転速度 <MathTex tex="120\,[\mathrm{rad/s}]" /> で回転させたときの、点 S の円運動の半径を求めよ。単位は <MathTex tex="[\mathrm{mm}]" /> とせよ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_3 />,
    diagramCaption: '図2-3：M = 2.0 kg, δ = 0.49 mm, m = 0.040 kg の回転軸モデル',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 軸の剛性 k を求める（mm → m に換算）',
        color: 'navy',
        content: (
          <>
            <p>
              たわみ <MathTex tex="\delta = 0.49\,\mathrm{mm} = 0.49 \times 10^{-3}\,\mathrm{m}" /> と円板の重力 <MathTex tex="Mg" /> のつり合いより、
            </p>
            <MathTex
              tex="2.0 \times 9.8 = k \times 0.49 \times 10^{-3} \implies k = 4.0 \times 10^4\,\mathrm{N/m}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 中心 S から重心 G までの距離 r を求める',
        color: 'blue',
        content: (
          <>
            <p>
              <MathTex tex="h = 0.1\,\mathrm{m}" />、<MathTex tex="M = 2.0\,\mathrm{kg}" />、<MathTex tex="m = 0.040\,\mathrm{kg}" /> として、
            </p>
            <MathTex
              tex="2.0 \times r = 0.040 \times (h - r) \implies r = \frac{0.040}{2.0 + 0.040} \times 0.1 \times 1000 \approx 1.96\,\mathrm{mm}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 危険速度 ω_c を求める',
        color: 'purple',
        content: (
          <MathTex
            tex="\omega_c = \sqrt{\frac{4.0 \times 10^4}{2.0 + 0.040}} = 140.028\cdots \approx 140\,\mathrm{rad/s}"
            display
          />
        ),
      },
      {
        stepLabel: 'STEP 4',
        title: '(4) 120 rad/s 回転時の点 S の円運動半径 R_S を求める',
        color: 'emerald',
        content: (
          <>
            <p>
              点 S の応答は <MathTex tex="x_S = \frac{\eta^2}{1-\eta^2}r\cos\omega t" />、<MathTex tex="y_S = \frac{\eta^2}{1-\eta^2}r\sin\omega t" /> であるから、半径 <MathTex tex="R_S" />（問2-1の重心半径と区別）は、
            </p>
            <MathTex
              tex="\eta = \frac{120}{140.028\cdots} = 0.85697\cdots"
              display
            />
            <MathTex
              tex="R_S = \left|\frac{\eta^2}{1 - \eta^2}\,r\right| = \frac{(0.85697\cdots)^2}{1 - (0.85697\cdots)^2} \times 1.9608\cdots = 5.4217\cdots \approx 5.42\,\mathrm{mm}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="k = 4.0 \times 10^4\,[\mathrm{N/m}]" />
        </div>
        <div>
          (2) <MathTex tex="r = 1.96\,[\mathrm{mm}]" />
        </div>
        <div>
          (3) <MathTex tex="\omega_c = 140\,[\mathrm{rad/s}]" />
        </div>
        <div>
          (4) <MathTex tex="R_S = 5.42\,[\mathrm{mm}]" />
        </div>
      </div>
    ),
    answerNote: '配布解答集 p.4 に準拠。途中丸めの 140, 0.86, 1.96 をそのまま代入しても 5.42 mm に一致（厳密値 5.4217 mm）。',
  },
  {
    id: 'q4-4',
    numberBadge: '期末 問2-4',
    title: '2つの対称なおもりによるふれまわりの相殺条件',
    typeTags: ['運動方程式', '重ね合わせ', 'つり合い'],
    sourceNote: '期末問題集 問2-4（図2-4）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-4(a)のように質量 <MathTex tex="M" /> の円板の中心 S を、軸剛性（ばね定数）<MathTex tex="K" /> の回転軸に取り付けた。この円板の重心 G は中心 S から距離 <MathTex tex="R" /> だけ離れている。この円板に図2-4(b)のように、直線 SG と直線 SA のなす角が <MathTex tex="\phi" />、SA 間の距離が <MathTex tex="r" /> となる点 A に質量 <MathTex tex="m" /> のおもりを取り付け、さらに直線 SG に関して点 A と線対称となる点 B にも質量 <MathTex tex="m" /> のおもりを取り付けた。このとき、以下の問いに答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            円板の中心 S の変位を <MathTex tex="(x_s, y_s)" /> とし、<MathTex tex="x_s, y_s" /> に関する運動方程式を導出せよ。
          </li>
          <li>この回転体の危険速度を求めよ。</li>
          <li>
            この回転体のふれまわりの振幅を求めよ。必要であれば以下の公式を用いること。
            <MathTex
              tex="\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta,\qquad \cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta"
              display
            />
          </li>
          <li>
            円板のふれまわりの振幅が <MathTex tex="0" /> となるための条件を <MathTex tex="M, m, R, r, \phi" /> を用いて表せ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_4 />,
    diagramLayout: 'stacked',
    diagramCaption: '図2-4：(a) 偏心円板モデル、(b) 軸方向から見た G・A・B の位置関係',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 3つの遠心力を合成して運動方程式を立てる',
        color: 'navy',
        content: (
          <>
            <p>
              回転体全体の質量は <MathTex tex="M + 2m" />。円板自身（角度 <MathTex tex="\omega t" />、距離 <MathTex tex="R" />）とおもり A（角度 <MathTex tex="\omega t + \phi" />、距離 <MathTex tex="r" />）・おもり B（角度 <MathTex tex="\omega t - \phi" />、距離 <MathTex tex="r" />）による遠心力がそれぞれ加振力として働くので、
            </p>
            <MathTex
              tex="\begin{cases} (M + 2m)\ddot{x}_s + Kx_s = MR\omega^2\cos\omega t + mr\omega^2\cos(\omega t + \phi) + mr\omega^2\cos(\omega t - \phi) \\ (M + 2m)\ddot{y}_s + Ky_s = MR\omega^2\sin\omega t + mr\omega^2\sin(\omega t + \phi) + mr\omega^2\sin(\omega t - \phi) \end{cases}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 重ね合わせの強制振動解から危険速度 ω_n を求める',
        color: 'blue',
        content: (
          <>
            <p>
              各調和外力による強制振動解の重ね合わせより、
            </p>
            <MathTex
              tex="x_s = \frac{MR\omega^2\cos\omega t + mr\omega^2\cos(\omega t + \phi) + mr\omega^2\cos(\omega t - \phi)}{K - (M + 2m)\omega^2}"
              display
            />
            <MathTex
              tex="y_s = \frac{MR\omega^2\sin\omega t + mr\omega^2\sin(\omega t + \phi) + mr\omega^2\sin(\omega t - \phi)}{K - (M + 2m)\omega^2}"
              display
            />
            <p>
              分母が 0 になって振幅が発散する条件 <MathTex tex="K - (M + 2m)\omega^2 = 0" /> より、危険速度は、
            </p>
            <MathTex tex="\omega_n = \sqrt{\frac{K}{M + 2m}}" display />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 加法定理でまとめてふれまわり振幅を求める',
        color: 'purple',
        content: (
          <>
            <p>
              加法定理より <MathTex tex="\cos(\omega t + \phi) + \cos(\omega t - \phi) = 2\cos\omega t\cos\phi" />、および <MathTex tex="\sin(\omega t + \phi) + \sin(\omega t - \phi) = 2\sin\omega t\cos\phi" />（sin の項が打ち消し合う）となるため、
            </p>
            <MathTex
              tex="x_s = \frac{(MR + 2mr\cos\phi)\omega^2}{K - (M + 2m)\omega^2}\cos\omega t,\qquad y_s = \frac{(MR + 2mr\cos\phi)\omega^2}{K - (M + 2m)\omega^2}\sin\omega t"
              display
            />
            <p>したがって、ふれまわりの振幅は、</p>
            <MathTex
              tex="\sqrt{x_s^2 + y_s^2} = \left|\frac{MR\omega^2 + 2mr\omega^2\cos\phi}{K - (M + 2m)\omega^2}\right|"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 4',
        title: '(4) 振幅が 0 となる条件を整理する',
        color: 'emerald',
        content: (
          <>
            <p>
              <MathTex tex="\omega \neq 0" /> のもとで分子が 0 になればよいので、
            </p>
            <MathTex
              tex="MR\omega^2 + 2mr\omega^2\cos\phi = 0 \implies MR + 2mr\cos\phi = 0"
              display
            />
            <p className="text-xs text-slate-600">
              ※ <MathTex tex="\cos\phi = -MR/(2mr) < 0" /> より、2つのおもり A・B は重心 G の反対側（<MathTex tex="90^\circ < \phi \le 180^\circ" />）に配置する必要がある。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1){' '}
          <MathTex tex="\begin{cases}(M+2m)\ddot{x}_s + Kx_s = MR\omega^2\cos\omega t + mr\omega^2\{\cos(\omega t+\phi)+\cos(\omega t-\phi)\}\\(M+2m)\ddot{y}_s + Ky_s = MR\omega^2\sin\omega t + mr\omega^2\{\sin(\omega t+\phi)+\sin(\omega t-\phi)\}\end{cases}" />
        </div>
        <div>
          (2) <MathTex tex="\omega_n = \sqrt{\dfrac{K}{M + 2m}}" />
        </div>
        <div>
          (3) <MathTex tex="\left|\dfrac{MR\omega^2 + 2mr\omega^2\cos\phi}{K - (M + 2m)\omega^2}\right|" />
        </div>
        <div>
          (4) <MathTex tex="MR + 2mr\cos\phi = 0" />
        </div>
      </div>
    ),
    answerNote: '配布解答集 p.4〜5 に準拠。(3) の分母は K − (M+2m)ω² で、(2) の危険速度と整合する。',
  },
  {
    id: 'q4-5',
    numberBadge: '期末 問2-5',
    title: '逆位相のふれまわり観測値から危険速度・軸剛性を逆算',
    typeTags: ['逆算', '位相判定', '危険速度'],
    sourceNote: '期末問題集 問2-5（図2-5）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          半径 <MathTex tex="0.1\,\mathrm{m}" />、質量 <MathTex tex="2.0\,\mathrm{kg}" /> の偏心のない円板の中心を、滑らかに回転可能な回転軸に取り付け、円板の外周に <MathTex tex="0.01\,\mathrm{kg}" /> の小さな重りを取り付けた。回転軸を <MathTex tex="320\,\mathrm{rad/s}" /> で回転させたところ、円板の中心には半径 <MathTex tex="1.93\,\mathrm{mm}" /> のふれまわりが生じ、そのときの錘と円板中心の位置関係は図2-5のようであった。回転軸の質量や重力は無視できるものとして以下の問いに答えよ。有効数字は 3 桁とせよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この回転体（錘を取り付けた円板）の静不釣り合いはいくらか。</li>
          <li>錘を取り付けた円板の重心と円板の中心の間の距離はいくらか。</li>
          <li>この回転軸の危険速度を求めよ。</li>
          <li>回転軸の剛性はいくらか。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_5 />,
    diagramCaption: '図2-5：320 rad/s 回転時の錘と円板中心の逆位相関係',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 静不つり合い U を求める',
        color: 'navy',
        content: (
          <>
            <p>
              円板自身には偏心がないため、静不つり合いは外周の錘のみによって生じる。
            </p>
            <MathTex
              tex="U = 0.01\,\mathrm{kg} \times 0.1\,\mathrm{m} = 1.00 \times 10^{-3}\,\mathrm{kg \cdot m}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 円板中心から重心までの距離 r を求める',
        color: 'blue',
        content: (
          <MathTex
            tex="0.01 \times (0.1 - r) = 2.0\,r \implies r = \frac{0.001}{2.01} = 4.9751\cdots \times 10^{-4}\,\mathrm{m} \approx 4.98 \times 10^{-4}\,\mathrm{m}"
            display
          />
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 位相関係から η² を求め、危険速度 ω_n を逆算する',
        color: 'purple',
        content: (
          <>
            <p>
              図2-5より、錘（＝重心の向き）と円板中心 S が原点 O を挟んで<strong>反対側（逆位相）</strong>にあるため、回転速度 <MathTex tex="320\,\mathrm{rad/s}" /> は危険速度 <MathTex tex="\omega_n" /> より高い（<MathTex tex="\eta > 1" />）。したがって <MathTex tex="1 - \eta^2 < 0" /> であり、
            </p>
            <MathTex
              tex="-\frac{\eta^2}{1 - \eta^2}\,r = 1.93 \times 10^{-3}"
              display
            />
            <p>
              <MathTex tex="r = 4.9751\cdots \times 10^{-4}\,\mathrm{m}" /> を代入して解くと、
            </p>
            <MathTex
              tex="\frac{\eta^2}{\eta^2 - 1} = \frac{1.93 \times 10^{-3}}{4.9751\cdots \times 10^{-4}} = 3.8793\cdots \implies \eta^2 = 1.3473\cdots \approx 1.35"
              display
            />
            <p>（なお <MathTex tex="\eta = \sqrt{1.3473\cdots} \approx 1.16" />。）これより危険速度 <MathTex tex="\omega_n" /> は、</p>
            <MathTex
              tex="\left(\frac{320}{\omega_n}\right)^2 = 1.3473\cdots \implies \omega_n = 275.69\cdots \approx 276\,\mathrm{rad/s}"
              display
            />
          </>
        ),
        warningBox: {
          title: '配布解答（原本 p.5）の誤記注記',
          content: (
            <p>
              配布解答では途中式で <MathTex tex="\eta = 1.35" /> と誤記していますが、正しくは <MathTex tex="\eta^2 \approx 1.35" />（<MathTex tex="\eta \approx 1.16" />）です。次行では <MathTex tex="(320/\omega_n)^2 = 1.35" /> として正しく計算されており、最終結果 <MathTex tex="\omega_n = 276\,\mathrm{rad/s}" /> は正確です。
            </p>
          ),
        },
      },
      {
        stepLabel: 'STEP 4',
        title: '(4) 回転軸の剛性 K を求める',
        color: 'emerald',
        content: (
          <>
            <p>
              全質量は <MathTex tex="2.0 + 0.01 = 2.01\,\mathrm{kg}" /> であるから、
            </p>
            <MathTex
              tex="\sqrt{\frac{K}{2.01}} = 275.69\cdots \implies K = 2.01 \times (275.69\cdots)^2 = 1.5277\cdots \times 10^5 \approx 1.53 \times 10^5\,\mathrm{N/m}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="1.00 \times 10^{-3}\,\mathrm{kg \cdot m}" />
        </div>
        <div>
          (2) <MathTex tex="4.98 \times 10^{-4}\,\mathrm{m}" />（<MathTex tex="0.498\,\mathrm{mm}" />）
        </div>
        <div>
          (3) <MathTex tex="276\,\mathrm{rad/s}" />
        </div>
        <div>
          (4) <MathTex tex="1.53 \times 10^5\,\mathrm{N/m}" />
        </div>
      </div>
    ),
    answerNote: '配布解答集 p.5 の (2) は単位 [m] を省略して「4.98×10⁻⁴」と表記、(3) は途中式に「η = 1.35」（正しくは η² ≈ 1.35）の誤記あり。丸め値 ωₙ = 276 を代入しても K = 1.531×10⁵ ≈ 1.53×10⁵ N/m で一致。',
  },
  {
    id: 'q4-6',
    numberBadge: '期末 問2-6',
    title: 'ラグランジュ方程式による偏心小球の運動方程式と剛性同定',
    typeTags: ['ラグランジュ', '危険速度', '剛性同定'],
    sourceNote: '期末問題集 問2-6（図2-6）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-6のように、<MathTex tex="z" /> 軸周りに回転する回転軸に質量 <MathTex tex="m" /> の小球 A を長さ <MathTex tex="d" /> の棒を介して取り付けた。棒と軸の結合点における軸の剛性を <MathTex tex="k" /> とし、以下の問いに答えよ。なお、回転軸と棒の質量、小球の慣性モーメント、重力はいずれも無視できるものとする。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            小球の座標を <MathTex tex="(x, y)" /> とし、この系のポテンシャルエネルギを <MathTex tex="x, y, m, k, d, \omega" /> を用いて表せ。
          </li>
          <li>
            小球の座標 <MathTex tex="(x, y)" /> に関する運動方程式を求めよ。
          </li>
          <li>この系の危険速度を求めよ。</li>
          <li>
            <MathTex tex="m = 20\,\mathrm{g}" />、<MathTex tex="d = 5\,\mathrm{mm}" /> としてこの系を <MathTex tex="100\,\mathrm{rad/s}" /> で回転させたとき、小球の回転半径は <MathTex tex="10\,\mathrm{mm}" /> であった。この系を <MathTex tex="200\,\mathrm{rad/s}" /> で回転させたときの小球の回転半径はいくらか。なお、この系の危険速度は <MathTex tex="100\,\mathrm{rad/s}" /> よりも高いものとする。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_6 />,
    diagramCaption: '図2-6：回転軸・結合点剛性 k・長さ d の棒・小球 A（質量 m）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) ポテンシャルエネルギ U を小球座標 (x, y) で表す',
        color: 'navy',
        content: (
          <>
            <p>
              棒と軸の結合点の座標を <MathTex tex="(x_S, y_S)" /> とすると、小球の座標 <MathTex tex="(x, y)" /> との関係は <MathTex tex="x = x_S + d\cos\omega t" />、<MathTex tex="y = y_S + d\sin\omega t" />。軸の弾性エネルギは結合点のたわみで決まるので、
            </p>
            <MathTex
              tex="U = \frac{1}{2}k(x_S^2 + y_S^2) = \frac{1}{2}k\left\{(x - d\cos\omega t)^2 + (y - d\sin\omega t)^2\right\}"
              display
            />
            <MathTex
              tex="= \frac{1}{2}k\left\{x^2 + y^2 + d^2 - 2d(x\cos\omega t + y\sin\omega t)\right\}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) ラグランジュ方程式から運動方程式を導出する',
        color: 'blue',
        content: (
          <>
            <p>
              運動エネルギは <MathTex tex="T = \frac{1}{2}m(\dot{x}^2 + \dot{y}^2)" />。ラグランジアン <MathTex tex="L = T - U" /> をラグランジュ方程式に適用すると、
            </p>
            <MathTex
              tex="\begin{cases} m\ddot{x} + kx = kd\cos\omega t \\ m\ddot{y} + ky = kd\sin\omega t \end{cases}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 危険速度 ω_n を求める',
        color: 'purple',
        content: (
          <MathTex tex="\omega_n = \sqrt{\frac{k}{m}}" display />
        ),
      },
      {
        stepLabel: 'STEP 4',
        title: '(4) 100 rad/s の条件から k を同定し、200 rad/s の回転半径を求める',
        color: 'emerald',
        content: (
          <>
            <p>
              小球（＝重心）の回転半径は <MathTex tex="R = \left|\frac{d}{1-\eta^2}\right|" />。<MathTex tex="m = 0.02\,\mathrm{kg}" />、<MathTex tex="\omega_1 = 100\,\mathrm{rad/s}" /> より、
            </p>
            <MathTex
              tex="\eta_1^2 = \frac{100^2}{\omega_n^2} = \frac{10000\,m}{k} = \frac{10000 \times 0.02}{k} = \frac{200}{k}"
              display
            />
            <p>
              回転半径 <MathTex tex="0.01\,\mathrm{m}" />、<MathTex tex="d = 0.005\,\mathrm{m}" /> を代入すると、
            </p>
            <MathTex
              tex="0.01 = \left|\frac{0.005}{1 - 200/k}\right| \implies \left|1 - \frac{200}{k}\right| = 0.5 \implies k = 400,\; 133.3\cdots\,\mathrm{N/m}"
              display
            />
            <p>
              「危険速度 <MathTex tex="\omega_n > 100\,\mathrm{rad/s}" />」すなわち <MathTex tex="\eta_1^2 < 1" />（<MathTex tex="k > 200\,\mathrm{N/m}" />）より、<MathTex tex="k = 400\,\mathrm{N/m}" />（<MathTex tex="\omega_n \approx 141.4\,\mathrm{rad/s}" />）を採用する。よって <MathTex tex="\omega_2 = 200\,\mathrm{rad/s}" /> のとき、
            </p>
            <MathTex
              tex="R_2 = \left|\frac{0.005}{1 - 200^2 \times 0.02 / 400}\right| = \left|\frac{0.005}{1 - 2}\right| = 0.005\,\mathrm{m} = 5\,\mathrm{mm}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="U = \dfrac{1}{2}k\{x^2 + y^2 + d^2 - 2d(x\cos\omega t + y\sin\omega t)\}" />
        </div>
        <div>
          (2){' '}
          <MathTex tex="m\ddot{x} + kx = kd\cos\omega t,\quad m\ddot{y} + ky = kd\sin\omega t" />
        </div>
        <div>
          (3) <MathTex tex="\omega_n = \sqrt{\dfrac{k}{m}}" />
        </div>
        <div>
          (4) <MathTex tex="5\,\mathrm{mm}" />
        </div>
      </div>
    ),
    answerNote: '配布解答集 p.6 に準拠。絶対値を外す際に k = 400 と 133.3 の2解が出るため、「危険速度が 100 rad/s より高い」条件で一意に絞り込むのがポイント。',
  },
  {
    id: 'q4-7',
    numberBadge: '期末 問2-7',
    title: '円柱回転体の2面修正（長さ 0.4 m）',
    typeTags: ['2面修正', '動つり合わせ', 'ベクトル'],
    sourceNote: '期末問題集 問2-7（図2-7）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          長さ <MathTex tex="0.4\,\mathrm{m}" /> の偏心のない円柱状の回転体の内部に、質量 <MathTex tex="m_1 = 0.01\,\mathrm{kg}" /> と <MathTex tex="m_2 = 0.03\,\mathrm{kg}" /> の質点を埋め込んだ。その位置は図2-7に示すとおりであり、<MathTex tex="r_1 = 0.02\,\mathrm{m}" />、<MathTex tex="\theta_1 = 60\,\mathrm{deg}" />、<MathTex tex="r_2 = 0.01\,\mathrm{m}" />、<MathTex tex="\theta_2 = 150\,\mathrm{deg}" /> である。この円柱の両端面に錘を付加することにより回転体の釣り合わせを行う。付加する錘の質量をいずれも <MathTex tex="m = 0.005\,\mathrm{kg}" /> とするとき、端面 A および B のそれぞれどの位置に錘を付加すればよいか。回転軸の中心からの距離（<MathTex tex="r_A" /> および <MathTex tex="r_B" />）と <MathTex tex="x" /> 軸に対する角度（<MathTex tex="\theta_A" /> および <MathTex tex="\theta_B" />）として答えよ。距離の単位は <MathTex tex="\mathrm{m}" />、角度の単位は <MathTex tex="\mathrm{deg}" />、有効数字は 3 桁とせよ。
        </p>
      </div>
    ),
    diagram: <Diagram2_7 />,
    diagramLayout: 'stacked',
    diagramCaption: '図2-7：A–m₁–m₂–B の軸方向距離は 0.1 m, 0.2 m, 0.1 m（全長 0.4 m）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '不つり合いベクトル U₁, U₂ の x, y 成分を計算する',
        color: 'navy',
        content: (
          <>
            <p>
              <MathTex tex="m_1 r_1 = 0.01 \times 0.02 = 2.00 \times 10^{-4}\,\mathrm{kg\cdot m}" />、<MathTex tex="m_2 r_2 = 0.03 \times 0.01 = 3.00 \times 10^{-4}\,\mathrm{kg\cdot m}" /> より、
            </p>
            <MathTex
              tex="\mathbf{U}_1 = m_1 r_1 \begin{bmatrix}\cos 60^\circ \\ \sin 60^\circ\end{bmatrix} = \begin{bmatrix}1.000 \times 10^{-4} \\ 1.7321 \times 10^{-4}\end{bmatrix}\mathrm{kg\cdot m}"
              display
            />
            <MathTex
              tex="\mathbf{U}_2 = m_2 r_2 \begin{bmatrix}\cos 150^\circ \\ \sin 150^\circ\end{bmatrix} = \begin{bmatrix}-2.5981 \times 10^{-4} \\ 1.500 \times 10^{-4}\end{bmatrix}\mathrm{kg\cdot m}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '端面 A 周りのモーメントつり合いから r_B, θ_B を求める',
        color: 'blue',
        content: (
          <>
            <p>
              修正錘質量を <MathTex tex="m_A = m_B = m = 0.005\,\mathrm{kg}" /> とする。端面 A からの距離は <MathTex tex="m_1" /> が <MathTex tex="0.1\,\mathrm{m}" />、<MathTex tex="m_2" /> が <MathTex tex="0.3\,\mathrm{m}" />、端面 B が <MathTex tex="0.4\,\mathrm{m}" /> なので、
            </p>
            <MathTex
              tex="0.1\,\mathbf{U}_1 + 0.3\,\mathbf{U}_2 + 0.4\,m_B\begin{bmatrix}r_B\cos\theta_B \\ r_B\sin\theta_B\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
              display
            />
            <MathTex
              tex="\begin{bmatrix}r_B\cos\theta_B \\ r_B\sin\theta_B\end{bmatrix} = -\frac{1}{0.4 \times 0.005}(0.1\,\mathbf{U}_1 + 0.3\,\mathbf{U}_2) = \begin{bmatrix}3.3971 \times 10^{-2} \\ -3.1160 \times 10^{-2}\end{bmatrix}\mathrm{m}"
              display
            />
            <p>
              第4象限（<MathTex tex="x > 0, y < 0" />）に注意して極座標へ変換する。
            </p>
            <MathTex
              tex="r_B = \sqrt{(3.3971)^2 + (-3.1160)^2} \times 10^{-2} = 4.6098 \times 10^{-2} \approx 4.61 \times 10^{-2}\,\mathrm{m}"
              display
            />
            <MathTex
              tex="\theta_B = \arctan\!\left(\frac{-3.1160}{3.3971}\right) = -42.529^\circ \approx -42.5\,\mathrm{deg}\quad (\text{または } 317\,\mathrm{deg})"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '端面 B 周りのモーメントつり合いから r_A, θ_A を求める',
        color: 'emerald',
        content: (
          <div className="space-y-2">
            <p>
              端面 B からの距離は <MathTex tex="m_1" /> が <MathTex tex="0.3\,\mathrm{m}" />、<MathTex tex="m_2" /> が <MathTex tex="0.1\,\mathrm{m}" />、端面 A が <MathTex tex="0.4\,\mathrm{m}" /> なので、
            </p>
            <MathTex
              tex="0.3\,\mathbf{U}_1 + 0.1\,\mathbf{U}_2 + 0.4\,m_A\begin{bmatrix}r_A\cos\theta_A \\ r_A\sin\theta_A\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
              display
            />
            <MathTex
              tex="\begin{bmatrix}r_A\cos\theta_A \\ r_A\sin\theta_A\end{bmatrix} = -\frac{1}{0.4 \times 0.005}(0.3\,\mathbf{U}_1 + 0.1\,\mathbf{U}_2) = \begin{bmatrix}-2.0096 \times 10^{-3} \\ -3.3481 \times 10^{-2}\end{bmatrix}\mathrm{m}"
              display
            />
            <p>
              <MathTex tex="x < 0, y < 0" /> より<strong>第3象限</strong>にあるため、<MathTex tex="\arctan(y/x)" /> から <MathTex tex="180^\circ" /> を引く（<MathTex tex="\operatorname{atan2}" /> を用いる）。
            </p>
            <MathTex
              tex="r_A = \sqrt{(-0.20096)^2 + (-3.3481)^2} \times 10^{-2} = 3.3541 \times 10^{-2} \approx 3.35 \times 10^{-2}\,\mathrm{m}"
              display
            />
            <MathTex
              tex="\theta_A = \operatorname{atan2}(-3.3481,\,-0.20096) = -93.435^\circ \approx -93.4\,\mathrm{deg}\quad (\text{または } 267\,\mathrm{deg})"
              display
            />
            <div className="bg-slate-50 rounded-xl p-2 border border-slate-200 flex justify-center">
              <Diagram2_7Vectors />
            </div>
          </div>
        ),
        warningBox: {
          title: '厳密値と配布解答の丸め差（0.1 deg）について',
          content: (
            <p>
              厳密計算では <MathTex tex="\theta_A = -93.435^\circ" /> となるため、有効数字 3 桁では <strong><MathTex tex="-93.4\,\mathrm{deg}" /></strong>（<MathTex tex="360^\circ - 93.435^\circ = 266.565^\circ \approx 267\,\mathrm{deg}" />）が正確です。配布解答（p.7）では <MathTex tex="\theta_A = -93.5\,\mathrm{deg}" />（または <MathTex tex="267\,\mathrm{deg}" />）と記載されています（途中丸め差による <MathTex tex="0.1\,\mathrm{deg}" /> の違い）。また問題文では共通記号 <MathTex tex="m = 0.005\,\mathrm{kg}" /> ですが、配布解答途中式では <MathTex tex="m_A, m_B" /> を使用しています。
            </p>
          ),
        },
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          <MathTex tex="r_A = 3.35 \times 10^{-2}\,\mathrm{m},\quad \theta_A = -93.4\,\mathrm{deg}\;\;(\text{または } 267\,\mathrm{deg})" />
        </div>
        <div>
          <MathTex tex="r_B = 4.61 \times 10^{-2}\,\mathrm{m},\quad \theta_B = -42.5\,\mathrm{deg}\;\;(\text{または } 317\,\mathrm{deg})" />
        </div>
      </div>
    ),
    answerNote: '配布解答集 p.6〜7 では θ_A = −93.5 deg（または 267 deg）と表記。厳密値 −93.435° を有効数字3桁で丸めると −93.4 deg。検算：静不つり合い・偶不つり合い残差ともに 10⁻¹⁹ 以下。',
  },
  {
    id: 'q4-8',
    numberBadge: '期末 問2-8',
    title: '円柱回転体の2面修正（長さ 0.8 m）',
    typeTags: ['2面修正', '動つり合わせ', 'ベクトル'],
    sourceNote: '期末問題集 問2-8（図2-8）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          長さ <MathTex tex="0.8\,\mathrm{m}" /> の偏心のない円柱状の回転体の内部に、質量 <MathTex tex="m_1 = 0.02\,\mathrm{kg}" /> と <MathTex tex="m_2 = 0.01\,\mathrm{kg}" /> の質点を埋め込んだ。その位置は図2-8に示すとおりであり、<MathTex tex="r_1 = 0.04\,\mathrm{m}" />、<MathTex tex="\theta_1 = 90\,\mathrm{deg}" />、<MathTex tex="r_2 = 0.03\,\mathrm{m}" />、<MathTex tex="\theta_2 = 180\,\mathrm{deg}" /> である。この円柱の両端面に錘を付加することにより回転体の釣り合わせを行う。付加する錘の質量をいずれも <MathTex tex="m = 0.006\,\mathrm{kg}" /> とするとき、端面 A および B のそれぞれどの位置に錘を付加すればよいか。回転軸の中心からの距離（<MathTex tex="r_A" /> および <MathTex tex="r_B" />）と <MathTex tex="x" /> 軸に対する角度（<MathTex tex="\theta_A" /> および <MathTex tex="\theta_B" />）として答えよ。距離の単位は <MathTex tex="\mathrm{m}" />、角度の単位は <MathTex tex="\mathrm{deg}" />、有効数字は 3 桁とせよ。
        </p>
      </div>
    ),
    diagram: <Diagram2_8 />,
    diagramLayout: 'stacked',
    diagramCaption: '図2-8：A–m₁–m₂–B の軸方向距離は 0.3 m, 0.3 m, 0.2 m（全長 0.8 m）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '不つり合いベクトル U₁, U₂ の x, y 成分を計算する',
        color: 'navy',
        content: (
          <>
            <p>
              <MathTex tex="\theta_1 = 90^\circ" />（<MathTex tex="y" /> 軸正方向）、<MathTex tex="\theta_2 = 180^\circ" />（<MathTex tex="x" /> 軸負方向）なので、三角関数がきれいになり計算ミスを防ぎやすい。
            </p>
            <MathTex
              tex="\mathbf{U}_1 = 0.02 \times 0.04 \begin{bmatrix}0 \\ 1\end{bmatrix} = \begin{bmatrix}0 \\ 8.00 \times 10^{-4}\end{bmatrix}\mathrm{kg\cdot m},\qquad \mathbf{U}_2 = 0.01 \times 0.03 \begin{bmatrix}-1 \\ 0\end{bmatrix} = \begin{bmatrix}-3.00 \times 10^{-4} \\ 0\end{bmatrix}\mathrm{kg\cdot m}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '端面 A 周りのモーメントつり合いから r_B, θ_B を求める',
        color: 'blue',
        content: (
          <>
            <p>
              <MathTex tex="m_A = m_B = m = 0.006\,\mathrm{kg}" />。端面 A からの距離は <MathTex tex="m_1" /> が <MathTex tex="0.3\,\mathrm{m}" />、<MathTex tex="m_2" /> が <MathTex tex="0.6\,\mathrm{m}" />、端面 B が <MathTex tex="0.8\,\mathrm{m}" /> なので、
            </p>
            <MathTex
              tex="0.3\,\mathbf{U}_1 + 0.6\,\mathbf{U}_2 + 0.8\,m_B\begin{bmatrix}r_B\cos\theta_B \\ r_B\sin\theta_B\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
              display
            />
            <MathTex
              tex="\begin{bmatrix}r_B\cos\theta_B \\ r_B\sin\theta_B\end{bmatrix} = -\frac{1}{0.8 \times 0.006}\begin{bmatrix}-1.80 \times 10^{-4} \\ 2.40 \times 10^{-4}\end{bmatrix} = \begin{bmatrix}3.75 \times 10^{-2} \\ -5.00 \times 10^{-2}\end{bmatrix}\mathrm{m}"
              display
            />
            <p>
              3 : 4 : 5 の比になっているので、<MathTex tex="r_B = 6.25 \times 10^{-2}\,\mathrm{m}" />（厳密値）。第4象限なので、
            </p>
            <MathTex
              tex="\theta_B = \arctan\!\left(\frac{-5.00}{3.75}\right) = -53.130^\circ \approx -53.1\,\mathrm{deg}\quad (\text{または } 307\,\mathrm{deg})"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '端面 B 周りのモーメントつり合いから r_A, θ_A を求める',
        color: 'emerald',
        content: (
          <div className="space-y-2">
            <p>
              端面 B からの距離は <MathTex tex="m_1" /> が <MathTex tex="0.5\,\mathrm{m}" />、<MathTex tex="m_2" /> が <MathTex tex="0.2\,\mathrm{m}" />、端面 A が <MathTex tex="0.8\,\mathrm{m}" /> なので、
            </p>
            <MathTex
              tex="0.5\,\mathbf{U}_1 + 0.2\,\mathbf{U}_2 + 0.8\,m_A\begin{bmatrix}r_A\cos\theta_A \\ r_A\sin\theta_A\end{bmatrix} = \begin{bmatrix}0 \\ 0\end{bmatrix}"
              display
            />
            <MathTex
              tex="\begin{bmatrix}r_A\cos\theta_A \\ r_A\sin\theta_A\end{bmatrix} = -\frac{1}{0.8 \times 0.006}\begin{bmatrix}-0.60 \times 10^{-4} \\ 4.00 \times 10^{-4}\end{bmatrix} = \begin{bmatrix}1.25 \times 10^{-2} \\ -8.3333 \times 10^{-2}\end{bmatrix}\mathrm{m}"
              display
            />
            <MathTex
              tex="r_A = \sqrt{(1.25)^2 + (-8.3333)^2} \times 10^{-2} = 8.4266 \times 10^{-2} \approx 8.43 \times 10^{-2}\,\mathrm{m}"
              display
            />
            <MathTex
              tex="\theta_A = \arctan\!\left(\frac{-8.3333}{1.25}\right) = -81.469^\circ \approx -81.5\,\mathrm{deg}\quad (\text{または } 279\,\mathrm{deg})"
              display
            />
            <div className="bg-slate-50 rounded-xl p-2 border border-slate-200 flex justify-center">
              <Diagram2_8Vectors />
            </div>
          </div>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          <MathTex tex="r_A = 8.43 \times 10^{-2}\,\mathrm{m},\quad \theta_A = -81.5\,\mathrm{deg}\;\;(\text{または } 279\,\mathrm{deg})" />
        </div>
        <div>
          <MathTex tex="r_B = 6.25 \times 10^{-2}\,\mathrm{m},\quad \theta_B = -53.1\,\mathrm{deg}\;\;(\text{または } 307\,\mathrm{deg})" />
        </div>
      </div>
    ),
    answerNote: '配布解答集 p.7 に完全一致（m_A = m_B = m = 0.006 kg）。検算：静不つり合い・偶不つり合い残差ともに 10⁻¹⁹ 以下。',
  },
  {
    id: 'q4-9',
    numberBadge: '期末 問2-9',
    title: 'おもり追加時の危険速度と2質量による静・偶不つり合い除去',
    typeTags: ['危険速度', '静不つり合い', '偶不つり合い'],
    sourceNote: '期末問題集 問2-9（図2-9）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-9(a)のように、<MathTex tex="z" /> 軸周りに回転する回転軸に質量 <MathTex tex="10\,\mathrm{g}" /> のおもりを長さ <MathTex tex="10\,\mathrm{mm}" /> の棒を介して取り付けたとき、回転体の危険速度は <MathTex tex="6.0\,\mathrm{rad/s}" /> であった。この回転軸に、図2-9(b)のように、おもりの反対側に質量 <MathTex tex="30\,\mathrm{g}" /> のおもりを <MathTex tex="5.0\,\mathrm{mm}" /> の棒を介してさらに取り付けた。このとき、以下の問いに答えよ。なお、回転軸と棒の質量は無視できるものとする。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>図2-9(b)の回転体の危険速度はいくらになるか。</li>
        </ol>
        <p>
          次に、図2-9(c)のように、回転軸上の、おもり A, B の取り付け点から等距離（<MathTex tex="d" /> とする）となる位置に、質量 <MathTex tex="m_1" /> および <MathTex tex="m_2" /> の2つのおもりを取り付け、釣り合わせを行う。このとき、以下の問いに答えよ。なお、<MathTex tex="d" /> は <MathTex tex="10\,\mathrm{mm}" /> に比べてじゅうぶんに大きいものとする。
        </p>
        <ol start={2} className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            静不釣り合いがなくなるための <MathTex tex="m_1" /> と <MathTex tex="m_2" /> に関する条件を求めよ。
          </li>
          <li>
            静不釣り合い、偶不釣り合いを共に除去するためには、<MathTex tex="m_1, m_2" /> をそれぞれ何 <MathTex tex="\mathrm{g}" /> にすればよいか。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_9 />,
    diagramLayout: 'stacked',
    diagramCaption: '図2-9：(a) Aのみ、(b) 反対側に B 追加、(c) 等距離 d に m₁ (5.0 mm), m₂ (10 mm) を付加',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 軸剛性 k を同定し、図2-9(b) の危険速度 ω₂ を求める',
        color: 'navy',
        content: (
          <>
            <p>
              図2-9(a) より、質量 <MathTex tex="10\,\mathrm{g} = 0.01\,\mathrm{kg}" /> での危険速度が <MathTex tex="6.0\,\mathrm{rad/s}" /> なので、軸剛性を <MathTex tex="k\,[\mathrm{N/m}]" /> とすると、
            </p>
            <MathTex
              tex="\sqrt{\frac{k}{0.01}} = 6.0 \implies \sqrt{k} = 0.60 \quad (k = 0.36\,\mathrm{N/m})"
              display
            />
            <p>
              図2-9(b) では全質量が <MathTex tex="0.01 + 0.03 = 0.04\,\mathrm{kg}" /> となる。危険速度は<strong>偏心量によらず全質量と剛性のみで決まる</strong>ため、
            </p>
            <MathTex
              tex="\omega_2 = \sqrt{\frac{k}{0.01 + 0.03}} = \frac{0.60}{\sqrt{0.04}} = 3.0\,\mathrm{rad/s}"
              display
            />
          </>
        ),
        warningBox: {
          title: '配布解答（原本 p.8）の誤記注記',
          content: (
            <p>
              配布解答では途中式で <MathTex tex="\therefore k = 0.60" />、次行でも分子を <MathTex tex="k" /> と誤記していますが、正しくは <strong><MathTex tex="\sqrt{k} = 0.60" /></strong>（<MathTex tex="k = 0.36\,\mathrm{N/m}" />）です。計算値 <MathTex tex="0.60 / \sqrt{0.04} = 3.0\,\mathrm{rad/s}" /> は正確です。
            </p>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 静不つり合いが 0 になる条件を立てる',
        color: 'blue',
        content: (
          <>
            <p>
              図2-9(c) の <MathTex tex="y" /> 軸正方向（おもり A・<MathTex tex="m_1" />・<MathTex tex="m_2" /> の側）を正として、4つの錘の静不つり合い（質量×半径）の総和を 0 にする。
            </p>
            <MathTex
              tex="10 \times 10 - 30 \times 5.0 + 5.0\,m_1 + 10\,m_2 = 0"
              display
            />
            <MathTex
              tex="5.0\,m_1 + 10\,m_2 = 50 \implies m_1 + 2m_2 = 10\,\mathrm{g}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) m₁ 周りのモーメントつり合いから偶不つり合いを除去する',
        color: 'emerald',
        content: (
          <>
            <p>
              おもり <MathTex tex="m_1" /> の取り付け位置を基準にモーメントのつり合いを立てる。A・B までの距離は <MathTex tex="d" />、<MathTex tex="m_2" /> までの距離は <MathTex tex="2d" /> であり、
            </p>
            <MathTex
              tex="(10 \times 10 - 30 \times 5.0)\,d + (10\,m_2)(2d) = 0 \implies -50\,d + 20\,m_2\,d = 0"
              display
            />
            <MathTex tex="\therefore m_2 = 2.5\,\mathrm{g}" display />
            <p>これを (2) の式へ代入すると、</p>
            <MathTex tex="m_1 = 10 - 2 \times 2.5 = 5.0\,\mathrm{g}" display />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="3.0\,\mathrm{rad/s}" />
        </div>
        <div>
          (2) <MathTex tex="m_1 + 2m_2 = 10\,\mathrm{g}" />
        </div>
        <div>
          (3) <MathTex tex="m_1 = 5.0\,\mathrm{g},\quad m_2 = 2.5\,\mathrm{g}" />
        </div>
      </div>
    ),
    answerNote: '配布解答集 p.8 に準拠。(1) 途中式の k = 0.60 は √k = 0.60 の誤記（k = 0.36 N/m）。最終結果は正確。',
  },
  {
    id: 'q4-10',
    numberBadge: '期末 問2-10',
    title: '質量変更時の危険速度と非対称配置の2半径動つり合わせ',
    typeTags: ['危険速度', '静不つり合い', '偶不つり合い'],
    sourceNote: '期末問題集 問2-10（図2-10）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図2-10(a)のように、<MathTex tex="z" /> 軸周りに回転する回転軸に質量 <MathTex tex="4.00\,\mathrm{g}" /> のおもり A を長さ <MathTex tex="5.00\,\mathrm{mm}" /> の棒を介して取り付けたとき、回転体の危険速度は <MathTex tex="10.0\,\mathrm{rad/s}" /> であった。このとき、以下の問いに答えよ。なお、回転軸と棒の質量は無視できるものとする。また、有効数字は 3 桁として解答せよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>おもり A の質量を <MathTex tex="9.00\,\mathrm{g}" /> に変えた場合、図2-10(a)の回転体の危険速度はいくらになるか。</li>
        </ol>
        <p>
          次に、おもり A の質量を <MathTex tex="4.00\,\mathrm{g}" /> に戻し、図2-10(b)のように、回転軸上の、おもり A の取り付け点から <MathTex tex="150\,\mathrm{mm}" /> および <MathTex tex="250\,\mathrm{mm}" /> となる位置に、<MathTex tex="3.00\,\mathrm{g}" /> および <MathTex tex="2.00\,\mathrm{g}" /> の2つのおもりを長さ <MathTex tex="r_1" /> および <MathTex tex="r_2" /> の軽い棒を介してそれぞれ取り付け、釣り合わせを行う。このとき、以下の問いに答えよ。なお、<MathTex tex="r_1" /> および <MathTex tex="r_2" /> は <MathTex tex="150\,\mathrm{mm}" /> に比べてじゅうぶんに小さいものとする。
        </p>
        <ol start={2} className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            静不釣り合いがなくなるための <MathTex tex="r_1" /> と <MathTex tex="r_2" /> に関する条件を求めよ。
          </li>
          <li>
            静不釣り合い、偶不釣り合いを共に除去するためには、<MathTex tex="r_1, r_2" /> をそれぞれ何 <MathTex tex="\mathrm{mm}" /> にすればよいか。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram2_10 />,
    diagramLayout: 'stacked',
    diagramCaption: '図2-10：(a) おもり A のみ、(b) 150 mm と 250 mm の位置に 3.00 g・2.00 g を付加（原本図の寸法誤記に注意）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 軸剛性 k を同定し、9.00 g に変更した危険速度を求める',
        color: 'navy',
        content: (
          <>
            <p>
              <MathTex tex="m_{A1} = 4.00\,\mathrm{g} = 0.004\,\mathrm{kg}" /> で <MathTex tex="\omega_1 = 10.0\,\mathrm{rad/s}" /> なので、軸剛性を <MathTex tex="k\,[\mathrm{N/m}]" /> とすると、
            </p>
            <MathTex
              tex="\sqrt{\frac{k}{0.004}} = 10.0 \implies \sqrt{k} = 0.63246\cdots \approx 0.6325 \quad (k = 0.400\,\mathrm{N/m})"
              display
            />
            <p>
              質量を <MathTex tex="9.00\,\mathrm{g} = 0.009\,\mathrm{kg}" /> に変えると、
            </p>
            <MathTex
              tex="\omega_2 = \sqrt{\frac{k}{0.009}} = \frac{0.63246\cdots}{\sqrt{0.009}} = 6.6667\cdots \approx 6.67\,\mathrm{rad/s}"
              display
            />
          </>
        ),
        warningBox: {
          title: '配布解答（原本 p.8）の誤記注記',
          content: (
            <p>
              配布解答では途中式で <MathTex tex="\therefore k = 0.6325" />、次行でも分子を <MathTex tex="k" /> と誤記していますが、正しくは <strong><MathTex tex="\sqrt{k} \approx 0.6325" /></strong>（<MathTex tex="k = 0.400\,\mathrm{N/m}" />）です。最終結果 <MathTex tex="6.67\,\mathrm{rad/s}" /> は正確です（比を使えば <MathTex tex="10.0 \times \sqrt{4/9} = 20/3 \approx 6.67\,\mathrm{rad/s}" /> と即算可能）。
            </p>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 静不つり合いが 0 になる条件を立てる',
        color: 'blue',
        content: (
          <>
            <p>
              おもり A の側（<MathTex tex="+y" /> 向き）を正、修正おもり 2 個の側（<MathTex tex="-y" /> 向き）を負として、静不つり合いの総和を 0 にする。
            </p>
            <MathTex
              tex="5.00 \times 4.00 - 3.00\,r_1 - 2.00\,r_2 = 0 \implies 3r_1 + 2r_2 = 20\,\mathrm{g\cdot mm}"
              display
            />
            <p className="text-xs text-slate-600">
              ※ 係数の 3, 2 が質量 <MathTex tex="[\mathrm{g}]" /> を表す表記（配布解答準拠）。<MathTex tex="r_1, r_2" /> を <MathTex tex="[\mathrm{mm}]" /> で代入すれば右辺 <MathTex tex="20\,\mathrm{g\cdot mm}" /> と整合する。
            </p>
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 3.00 g おもり周りのモーメントつり合いから r₁, r₂ を求める',
        color: 'emerald',
        content: (
          <>
            <p>
              <MathTex tex="3.00\,\mathrm{g}" /> の取り付け位置から A までの距離は <MathTex tex="150\,\mathrm{mm}" />、<MathTex tex="2.00\,\mathrm{g}" /> までの距離は <MathTex tex="150 + 250 = 400\,\mathrm{mm}" /> なので、
            </p>
            <MathTex
              tex="5.00 \times 4.00 \times 150 - 2.00\,r_2 \times (150 + 250) = 0 \implies 3000 - 800\,r_2 = 0"
              display
            />
            <MathTex tex="\therefore r_2 = 3.75\,\mathrm{mm}" display />
            <p>これを (2) の条件式へ代入して、</p>
            <MathTex
              tex="r_1 = \frac{20 - 2 \times 3.75}{3} = \frac{12.5}{3} = 4.1666\cdots \approx 4.17\,\mathrm{mm}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-1.5 text-sm sm:text-base">
        <div>
          (1) <MathTex tex="6.67\,\mathrm{rad/s}" />
        </div>
        <div>
          (2) <MathTex tex="3r_1 + 2r_2 = 20\,\mathrm{g\cdot mm}" />
        </div>
        <div>
          (3) <MathTex tex="r_1 = 4.17\,\mathrm{mm},\quad r_2 = 3.75\,\mathrm{mm}" />
        </div>
      </div>
    ),
    answerNote: '配布解答集 p.8 に準拠。(1) の途中式 k = 0.6325 は √k = 0.6325 の誤記（k = 0.400 N/m）。また問題文本文は「150 mm および 250 mm」だが、原本の図2-10(b) の寸法ラベルは両方とも d と誤記されている点に注意。',
  },
];
