import type { FlowchartStep, ProblemItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';
import {
  Diagram5_1Answer,
  Diagram5_1Problem,
  Diagram5_2,
  Diagram5_3,
  Diagram5_4,
  Diagram5_5,
  Diagram5_6,
  Diagram6_1Answer,
  Diagram6_1Problem,
} from '../components/diagrams/Chapter6Diagrams';

/**
 * 第6章 解法フロー（2自由度系の強制振動・動吸振器）
 * 準拠資料：2026年度 機械力学および演習 第14回補足資料、期末問題集 第5〜6章・配布解答集、期末試験参考資料
 */
export const CH6_FLOWCHART_STEPS: FlowchartStep[] = [
  {
    stepNumber: 1,
    title: '運動方程式の立式と行列形式への整理',
    description: (
      <>
        自由体図またはラグランジュの運動方程式から2自由度系の運動方程式を導き、質量行列 <MathTex tex="M" />・剛性行列 <MathTex tex="K" />・外力ベクトル <MathTex tex="\boldsymbol{F}" /> の行列形式で整理する。可動壁の強制変位がある系では、壁の変位項を右辺へ移項して等価外力ベクトルとみなす。
      </>
    ),
    formulas: [
      {
        label: '調和外力を受ける2自由度系の運動方程式',
        tex: 'M\\ddot{\\boldsymbol{x}} + K\\boldsymbol{x} = \\boldsymbol{F}\\cos\\omega t \\quad (\\text{または } \\sin\\omega t)',
      },
    ],
    checkPoints: [
      '各外力の向きと変位座標の正の向きを照合し、外力ベクトルの符号（±）を必ず確認する。',
      '転がり円柱が混在する系では、回転角の正の向き（時計回り／反時計回り）と並進変位の符号関係に注意する。',
    ],
    accentColor: 'navy',
  },
  {
    stepNumber: 2,
    title: '固有角振動数・固有モードの算出',
    description: (
      <>
        <MathTex tex="\lambda = \omega^2" /> とおき、振動数方程式 <MathTex tex="\det(K - \lambda M) = 0" /> を解いて第1次・第2次固有角振動数 <MathTex tex="\omega_1 < \omega_2" /> を求める。続いて <MathTex tex="(K - \omega_i^2 M)\boldsymbol{X}^{(i)} = \boldsymbol{0}" /> の上段式から各固有モード比 <MathTex tex="X_2^{(i)} / X_1^{(i)}" /> を算出する。
      </>
    ),
    formulas: [
      {
        label: '振動数方程式（固有値問題）',
        tex: '\\det\\left(K - \\lambda M\\right) = 0 \\qquad (\\lambda = \\omega^2)',
      },
    ],
    checkPoints: [
      '対角行列でない質量行列 M（動的連成系）では、非対角項にも −λM₁₂ が入る点を見落とさない。',
      '求めたモードベクトルが下段式も同時に満たすか代入検算する。',
    ],
    accentColor: 'blue',
  },
  {
    stepNumber: 3,
    title: '定常応答・共振曲線・反共振条件の特定',
    description: (
      <>
        定常解 <MathTex tex="\boldsymbol{x} = \boldsymbol{X}\cos\omega t" /> を代入して動的剛性行列 <MathTex tex="D(\omega) = K - \omega^2 M" /> の逆行列から振幅ベクトル <MathTex tex="\boldsymbol{X}" /> を求める。分母 <MathTex tex="\det D(\omega) = 0" /> が共振（<MathTex tex="\omega = \omega_1, \omega_2" />）、分子の各成分が 0 となる角振動数がその座標の反共振となる。
      </>
    ),
    formulas: [
      {
        label: '定常振幅ベクトル（2×2 逆行列）',
        tex: '\\begin{bmatrix}X_1\\\\X_2\\end{bmatrix} = \\frac{1}{\\Delta}\\begin{bmatrix}d_{22} & -d_{12}\\\\-d_{21} & d_{11}\\end{bmatrix}\\begin{bmatrix}F_1\\\\F_2\\end{bmatrix},\\quad \\Delta = d_{11}d_{22} - d_{12}d_{21}',
      },
    ],
    checkPoints: [
      '分子が ω を含まない定数となる座標では反共振は生じない。',
      '共振点（Δ = 0）を通過するたびに符号が反転し、位相遅れが 0° ⇄ 180° に変化する。反共振点（分子 = 0）を通過するときも符号が反転する。',
    ],
    accentColor: 'purple',
  },
  {
    stepNumber: 4,
    title: '定点理論による動吸振器の最適同調・最適減衰設計',
    description: (
      <>
        主系（<MathTex tex="m_1, k_1" />）に付加系（<MathTex tex="m_2, k, c" />）を取り付けた粘性減衰付き動吸振器では、すべての減衰比 <MathTex tex="\zeta" /> の共振曲線が必ず通る2つの定点 P・Q を用いる。P と Q の高さを揃える「最適同調」と、P・Q で極大をとらせる「最適減衰」の公式で <MathTex tex="k" /> と <MathTex tex="c" /> を設計する。
      </>
    ),
    formulas: [
      {
        label: '最適同調条件・最適減衰条件（第14回補足資料 p.13）',
        tex: '\\nu_2 = \\frac{1}{1+\\mu}\\nu_1,\\qquad \\zeta_{\\mathrm{opt}} = \\frac{c_{\\mathrm{opt}}}{2m_2\\nu_1} = \\sqrt{\\frac{3\\mu}{8(1+\\mu)^3}}',
      },
    ],
    checkPoints: [
      '質量比 μ = m₂/m₁、主系固有角振動数 ν₁ = √(k₁/m₁)、付加系固有角振動数 ν₂ = √(k/m₂) を混同しない。',
      '第14回補足資料および配布解答では、最適減衰係数 c_opt の定義に「付加系の質量 m₂」と「主系の固有角振動数 ν₁」を用いる（2m₂ν₁）。',
    ],
    accentColor: 'emerald',
  },
];

/**
 * 第6章 演習問題全11問（期末問題集 問5-1〜問5-10、問6-1）
 */
export const CH6_PROBLEMS: ProblemItem[] = [
  {
    id: 'q6-1',
    numberBadge: '期末 問5-1',
    title: '2自由度強制振動系の共振曲線と位相遅れ図',
    typeTags: ['共振曲線', '位相遅れ', '反共振', '作図'],
    sourceNote: '期末問題集 問5-1（図5-1）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        図5-1(a)の2自由度振動系の共振曲線（物体1および物体2それぞれについて、外力の振動数を横軸に、振幅倍率および位相遅れを縦軸にとりプロットした図5-1(b)のような図）の概形を図示しなさい。なお、第1次及び第2次固有角振動数を <MathTex tex="\omega_1" /> および <MathTex tex="\omega_2" />、<MathTex tex="\sqrt{k_1/m_1}" /> を <MathTex tex="\nu_1" />、<MathTex tex="\sqrt{k_2/m_2}" /> を <MathTex tex="\nu_2" /> として、図中に適宜記入すること。
      </p>
    ),
    diagram: <Diagram5_1Problem />,
    diagramCaption: '図5-1(a)：下から固定床・k₁・m₁（外力 P₀cosωt）・k₂・m₂ の2自由度系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '運動方程式と振幅倍率の式を導出する',
        color: 'navy',
        content: (
          <>
            <p>
              上向きを正として物体1の変位を <MathTex tex="x_1" />、物体2の変位を <MathTex tex="x_2" /> とすると、運動方程式は次式で表される。
            </p>
            <MathTex
              tex="\begin{bmatrix}m_1 & 0\\0 & m_2\end{bmatrix}\begin{bmatrix}\ddot{x}_1\\\ddot{x}_2\end{bmatrix} + \begin{bmatrix}k_1+k_2 & -k_2\\-k_2 & k_2\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix} = \begin{bmatrix}P_0\\0\end{bmatrix}\cos\omega t"
              display
            />
            <p>
              定常解を <MathTex tex="x_1 = X_1\cos\omega t,\; x_2 = X_2\cos\omega t" /> とおき、静的たわみ <MathTex tex="X_{\mathrm{st}} = P_0 / k_1" />、<MathTex tex="\nu_1 = \sqrt{k_1/m_1}" />、<MathTex tex="\nu_2 = \sqrt{k_2/m_2}" /> を用いて無次元化すると、振幅倍率は次式となる。
            </p>
            <MathTex
              tex="\frac{X_1}{X_{\mathrm{st}}} = \frac{1 - (\omega/\nu_2)^2}{\left(1 - \omega^2/\omega_1^2\right)\left(1 - \omega^2/\omega_2^2\right)},\qquad \frac{X_2}{X_{\mathrm{st}}} = \frac{1}{\left(1 - \omega^2/\omega_1^2\right)\left(1 - \omega^2/\omega_2^2\right)}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '共振点・反共振点と大小関係を確認する',
        color: 'blue',
        content: (
          <>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <MathTex tex="\omega = 0" /> のとき：<MathTex tex="X_1/X_{\mathrm{st}} = 1,\; X_2/X_{\mathrm{st}} = 1" />（静的釣合位置からスタート）。
              </li>
              <li>
                分母 <MathTex tex="= 0" /> すなわち <MathTex tex="\omega = \omega_1, \omega_2" /> で、物体1・物体2とも共振し振幅倍率は無限大に発散する。
              </li>
              <li>
                分子 <MathTex tex="1 - (\omega/\nu_2)^2 = 0" /> すなわち <MathTex tex="\omega = \nu_2" /> のとき、<strong>物体1のみ振幅が 0（反共振）</strong>となる。物体2の分子は定数 <MathTex tex="1" /> なので 0 にはならず、2つの共振ピークの間に極小値をとる。
              </li>
              <li>
                <MathTex tex="\omega \to \infty" /> のとき：分子より分母の次数が高いため、両物体とも振幅倍率は <MathTex tex="0" /> に漸近する。
              </li>
            </ul>
            <p className="mt-2">
              質量比 <MathTex tex="\mu = m_2/m_1 > 0" /> を用いると、振動数方程式の左辺は <MathTex tex="f(\lambda) = (\nu_1^2 - \lambda)(\nu_2^2 - \lambda) - \mu\nu_2^2\lambda" /> となり、<MathTex tex="f(\nu_2^2) = -\mu\nu_2^4 < 0" /> より必ず <MathTex tex="\omega_1 < \nu_2 < \omega_2" /> が成り立つ。
            </p>
          </>
        ),
        warningBox: {
          title: '問題文の ν₁ の扱いについて',
          content: (
            <>
              問題文には「<MathTex tex="\nu_1, \nu_2" /> を図中に適宜記入すること」とありますが、配布解答図（p.20）では反共振点である <MathTex tex="\nu_2" /> と共振点 <MathTex tex="\omega_1, \omega_2" /> のみが記入され、<MathTex tex="\nu_1" /> は省略されています（<MathTex tex="\omega_1 < \nu_1 < \omega_2" /> ですが、<MathTex tex="\nu_1" /> と <MathTex tex="\nu_2" /> の大小はパラメータに依存します）。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 3',
        title: '区間ごとの符号から位相遅れを決める',
        color: 'purple',
        content: (
          <div className="space-y-1.5">
            <p>
              不減衰系では、外力 <MathTex tex="P_0\cos\omega t" /> に対して振幅 <MathTex tex="X_i > 0" /> なら位相遅れ <MathTex tex="0^\circ" />（同相）、<MathTex tex="X_i < 0" /> なら <MathTex tex="180^\circ" />（逆相）となる。
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>質量 <MathTex tex="m_1" /></strong>：
                <MathTex tex="0 \le \omega < \omega_1" /> は <MathTex tex="0^\circ" />（正/正）→ <MathTex tex="\omega_1 < \omega < \nu_2" /> は <MathTex tex="180^\circ" />（正/負）→ <MathTex tex="\nu_2 < \omega < \omega_2" /> は <MathTex tex="0^\circ" />（負/負）→ <MathTex tex="\omega > \omega_2" /> は <MathTex tex="180^\circ" />（負/正）。
              </li>
              <li>
                <strong>質量 <MathTex tex="m_2" /></strong>：分子は常に正なので、
                <MathTex tex="0 \le \omega < \omega_1" /> は <MathTex tex="0^\circ" /> → <MathTex tex="\omega_1 < \omega < \omega_2" /> は <MathTex tex="180^\circ" /> → <MathTex tex="\omega > \omega_2" /> は <MathTex tex="0^\circ" />。
              </li>
            </ul>
          </div>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-2">
        <p className="text-xs sm:text-sm font-semibold text-navy-900">
          共振曲線（振幅倍率）および位相遅れ図の概形（配布解答集 p.20 準拠）：
        </p>
        <div className="bg-white rounded-xl p-2 border border-emerald-200">
          <Diagram5_1Answer />
        </div>
      </div>
    ),
    answerNote:
      'グラフの曲線は代表パラメータ（μ = 1, ν₁ = ν₂）で厳密プロットしています。質量 m₁ の ν₂ における白丸は反共振（振幅 0）を示し、ここで位相遅れは 180° → 0° へ反転します。',
  },
  {
    id: 'q6-2',
    numberBadge: '期末 問5-2',
    title: '両端固定の2質点系における逆向き調和外力と反共振',
    typeTags: ['運動方程式', '行列形式', '反共振'],
    sourceNote: '期末問題集 問5-2（図5-2）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          質量 <MathTex tex="3m" /> の質点1と質量 <MathTex tex="2m" /> の質点2をばね定数 <MathTex tex="k, 2k, 3k" /> のばねで図5-2に示すように接続し、2つの質点に <MathTex tex="F_0\cos\omega t" /> の強制外力を互いに逆向きに加える。このとき、以下の問に答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>運動方程式を導出し、行列形式で表せ。</li>
          <li>
            質点1が全く振動しなくなる角振動数 <MathTex tex="\omega" /> を求めよ。
          </li>
          <li>
            質点2が全く振動しなくなる角振動数 <MathTex tex="\omega" /> を求めよ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram5_2 />,
    diagramCaption: '図5-2：左右壁と中央ばね 2k で連結された 3m・2m の系（逆向き外力）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 力のつり合いから運動方程式を行列形式にする',
        color: 'navy',
        content: (
          <>
            <p>
              図5-2の矢印の向きより、質点1には左向きに <MathTex tex="-F_0\cos\omega t" />、質点2には右向きに <MathTex tex="+F_0\cos\omega t" /> が作用する。変位 <MathTex tex="x_1, x_2" />（右向き正）について力のつり合いを立てると、
            </p>
            <MathTex
              tex="\begin{cases} 3m\ddot{x}_1 + kx_1 - 2k(x_2 - x_1) + F_0\cos\omega t = 0 \\ 2m\ddot{x}_2 + 2k(x_2 - x_1) + 3kx_2 - F_0\cos\omega t = 0 \end{cases}"
              display
            />
            <p>外力項を右辺に移項して行列形式に整理する。</p>
            <MathTex
              tex="\begin{bmatrix}3m & 0\\0 & 2m\end{bmatrix}\begin{bmatrix}\ddot{x}_1\\\ddot{x}_2\end{bmatrix} + \begin{bmatrix}3k & -2k\\-2k & 5k\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix} = \begin{bmatrix}-1\\1\end{bmatrix}F_0\cos\omega t"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '定常解を代入して振幅 X₁, X₂ を求める',
        color: 'blue',
        content: (
          <>
            <p>
              定常解を <MathTex tex="\begin{bmatrix}x_1\\x_2\end{bmatrix} = \begin{bmatrix}X_1\\X_2\end{bmatrix}\cos\omega t" /> と仮定して代入し、<MathTex tex="\cos\omega t" /> を除くと、
            </p>
            <MathTex
              tex="\begin{bmatrix}3k - 3m\omega^2 & -2k\\-2k & 5k - 2m\omega^2\end{bmatrix}\begin{bmatrix}X_1\\X_2\end{bmatrix} = \begin{bmatrix}-1\\1\end{bmatrix}F_0"
              display
            />
            <p>左辺行列の行列式を <MathTex tex="\Delta" /> とおくと、逆行列により次式が得られる。</p>
            <MathTex
              tex="\begin{bmatrix}X_1\\X_2\end{bmatrix} = \frac{1}{\Delta}\begin{bmatrix}5k - 2m\omega^2 & 2k\\2k & 3k - 3m\omega^2\end{bmatrix}\begin{bmatrix}-1\\1\end{bmatrix}F_0 = \frac{F_0}{\Delta}\begin{bmatrix}-3k + 2m\omega^2\\k - 3m\omega^2\end{bmatrix}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(2)(3) 反共振条件（分子 = 0）を解き、分母 ≠ 0 を確認する',
        color: 'emerald',
        content: (
          <>
            <p>
              質点1が全く振動しない条件は <MathTex tex="-3k + 2m\omega^2 = 0" /> より <MathTex tex="\omega = \sqrt{3k/(2m)}" />（このとき <MathTex tex="\Delta = -7k^2 \neq 0" />）。
            </p>
            <p>
              質点2が全く振動しない条件は <MathTex tex="k - 3m\omega^2 = 0" /> より <MathTex tex="\omega = \sqrt{k/(3m)}" />（このとき <MathTex tex="\Delta = \frac{14}{3}k^2 \neq 0" />）。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-2">
        <p className="text-sm font-semibold text-navy-900">(1)</p>
        <MathTex
          tex="\begin{bmatrix}3m & 0\\0 & 2m\end{bmatrix}\begin{bmatrix}\ddot{x}_1\\\ddot{x}_2\end{bmatrix} + \begin{bmatrix}3k & -2k\\-2k & 5k\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix} = \begin{bmatrix}-1\\1\end{bmatrix}F_0\cos\omega t"
          display
        />
        <p className="text-sm font-semibold text-navy-900">
          (2) 質点1が振動しない角振動数：<MathTex tex="\omega = \sqrt{\dfrac{3k}{2m}}" />
        </p>
        <p className="text-sm font-semibold text-navy-900">
          (3) 質点2が振動しない角振動数：<MathTex tex="\omega = \sqrt{\dfrac{k}{3m}}" />
        </p>
      </div>
    ),
    answerNote: '配布解答集 p.20〜21 と完全一致。外力符号を反転（[1, −1]ᵀ）させても振幅が0になる角振動数自体は変わりません。',
  },
  {
    id: 'q6-3',
    numberBadge: '期末 問5-3',
    title: '片端固定2質点系の固有モードと床強制変位による反共振',
    typeTags: ['固有振動数', '固有モード', '強制変位', '反共振'],
    sourceNote: '期末問題集 問5-3（図5-3）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          質量 <MathTex tex="3m" /> の質点 A と質量 <MathTex tex="2m" /> の質点 B を、ばね定数 <MathTex tex="3k" /> と <MathTex tex="k" /> のばねで図5-3のように接続した。質点 A, B の変位をそれぞれ <MathTex tex="x_1, x_2" /> とし、以下の問に答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の運動方程式を行列形式で表せ。</li>
          <li>この系の固有振動数を全て求めよ。</li>
          <li>(2)で求めた固有振動数に対する固有モードベクトルをそれぞれ求めよ。</li>
          <li>
            床と壁全体に左右方向に振幅 <MathTex tex="A_0" />、振動数 <MathTex tex="\omega" /> の正弦波状の強制変位（<MathTex tex="A_0\sin\omega t" />）を与えるとき、質点 A に反共振が生じる振動数 <MathTex tex="\omega" /> はいくらか。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram5_3 />,
    diagramCaption: '図5-3：左壁から 3k・質点 A(3m)・k・質点 B(2m) の片端固定2自由度系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 運動方程式を行列形式で立てる',
        color: 'navy',
        content: (
          <>
            <p>
              質点 A には左のばね <MathTex tex="3k" /> から <MathTex tex="-3kx_1" />、右のばね <MathTex tex="k" /> から <MathTex tex="k(x_2 - x_1)" /> が働き、質点 B にはばね <MathTex tex="k" /> から <MathTex tex="-k(x_2 - x_1)" /> が働く。したがって、
            </p>
            <MathTex
              tex="\begin{bmatrix}3m & 0\\0 & 2m\end{bmatrix}\begin{bmatrix}\ddot{x}_1\\\ddot{x}_2\end{bmatrix} + \begin{bmatrix}4k & -k\\-k & k\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix} = \begin{bmatrix}0\\0\end{bmatrix}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 振動数方程式から固有角振動数を求める',
        color: 'blue',
        content: (
          <>
            <p>
              <MathTex tex="\lambda = \omega^2" /> とおくと、振動数方程式は次のようになる。
            </p>
            <MathTex
              tex="\det(K - \lambda M) = \det\begin{bmatrix}4k - 3m\lambda & -k\\-k & k - 2m\lambda\end{bmatrix} = 6m^2\lambda^2 - 11mk\lambda + 3k^2 = (3m\lambda - k)(2m\lambda - 3k) = 0"
              display
            />
            <p>
              よって <MathTex tex="\lambda_1 = k/(3m),\; \lambda_2 = 3k/(2m)" /> となり、固有角振動数は次式となる。
            </p>
            <MathTex tex="\omega_1 = \sqrt{\frac{k}{3m}},\qquad \omega_2 = \sqrt{\frac{3k}{2m}}" display />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 固有モードベクトルを求める',
        color: 'purple',
        content: (
          <>
            <p>
              <MathTex tex="(K - \omega_i^2 M)\boldsymbol{X}^{(i)} = \boldsymbol{0}" /> の上段式 <MathTex tex="(4k - 3m\omega_i^2)X_1^{(i)} - kX_2^{(i)} = 0" /> にそれぞれ代入する。
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <MathTex tex="\omega_1^2 = k/(3m)" /> のとき：<MathTex tex="3kX_1^{(1)} - kX_2^{(1)} = 0 \implies X_1^{(1)} : X_2^{(1)} = 1 : 3" />（同相モード）。
              </li>
              <li>
                <MathTex tex="\omega_2^2 = 3k/(2m)" /> のとき：<MathTex tex="-\frac{1}{2}kX_1^{(2)} - kX_2^{(2)} = 0 \implies X_1^{(2)} : X_2^{(2)} = 2 : -1" />（逆相モード）。
              </li>
            </ul>
          </>
        ),
      },
      {
        stepLabel: 'STEP 4',
        title: '(4) 強制変位を与えたときの質点 A の反共振条件',
        color: 'emerald',
        content: (
          <>
            <p>
              壁に <MathTex tex="x_0 = A_0\sin\omega t" /> の強制変位を与えると、質点 A に繋がるばね <MathTex tex="3k" /> の伸びが <MathTex tex="x_1 - x_0" /> となるため、右辺に等価外力 <MathTex tex="\begin{bmatrix}3kA_0\\0\end{bmatrix}\sin\omega t" /> が現れる（床は滑らかで水平方向の力を伝えない）。
            </p>
            <MathTex
              tex="\begin{bmatrix}X_1\\X_2\end{bmatrix} = \frac{1}{\Delta}\begin{bmatrix}k - 2m\omega^2 & k\\k & 4k - 3m\omega^2\end{bmatrix}\begin{bmatrix}3kA_0\\0\end{bmatrix} = \frac{3kA_0}{\Delta}\begin{bmatrix}k - 2m\omega^2\\k\end{bmatrix}"
              display
            />
            <p>
              したがって <MathTex tex="X_1 = 0" /> となる条件は <MathTex tex="k - 2m\omega^2 = 0" />（付加系 B + ばね <MathTex tex="k" /> の固有角振動数と一致）より <MathTex tex="\omega = \sqrt{k/(2m)}" /> となる。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-2">
        <p className="text-sm font-semibold text-navy-900">(1)</p>
        <MathTex
          tex="\begin{bmatrix}3m & 0\\0 & 2m\end{bmatrix}\begin{bmatrix}\ddot{x}_1\\\ddot{x}_2\end{bmatrix} + \begin{bmatrix}4k & -k\\-k & k\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix} = \begin{bmatrix}0\\0\end{bmatrix}"
          display
        />
        <p className="text-sm font-semibold text-navy-900">
          (2) <MathTex tex="\omega_1 = \sqrt{\dfrac{k}{3m}},\quad \omega_2 = \sqrt{\dfrac{3k}{2m}}" />
        </p>
        <p className="text-sm font-semibold text-navy-900">
          (3) <MathTex tex="\omega_1" /> に対して <MathTex tex="\begin{bmatrix}1\\3\end{bmatrix}" />、<MathTex tex="\omega_2" /> に対して <MathTex tex="\begin{bmatrix}2\\-1\end{bmatrix}" />
        </p>
        <p className="text-sm font-semibold text-navy-900">
          (4) 質点 A の反共振振動数：<MathTex tex="\omega = \sqrt{\dfrac{k}{2m}}" />
        </p>
      </div>
    ),
    answerNote: '配布解答集 p.21 と完全一致。問題文の「固有振動数」は配布解答では角振動数 ω₁, ω₂ で解答しています。',
  },
  {
    id: 'q6-4',
    numberBadge: '期末 問5-4',
    title: 'ばねと壁の間に付加系を挿入した2自由度系の反共振',
    typeTags: ['運動方程式', '共振', '反共振'],
    sourceNote: '期末問題集 問5-4（図5-4）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図5-4(a)のように、ばね定数 <MathTex tex="k_1" /> のばねで壁と接続された質量 <MathTex tex="m_1" /> の物体 A に、<MathTex tex="F_0\cos\omega t" /> の強制外力を加える。このとき、以下の問に答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            強制外力による物体の振動振幅が無限大となる強制外力の角振動数 <MathTex tex="\omega" /> を、<MathTex tex="m_1" /> と <MathTex tex="k_1" /> を用いて表せ。
          </li>
        </ol>
        <p className="text-sm">
          次に、この系のばねと壁の間に図5-4(b)のようにばね定数 <MathTex tex="k_2" /> のばねと質量 <MathTex tex="m_2" /> の物体 B を加えた場合について、以下の問に答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm" start={2}>
          <li>この系の運動方程式を導出し、行列形式で示せ。</li>
          <li>
            物体 A が全く振動しなくなる外力の角振動数 <MathTex tex="\omega" /> を求めよ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram5_4 />,
    diagramLayout: 'stacked',
    diagramCaption: '図5-4：(a) 元の1自由度系、(b) 壁とばね k₁ の間に B(m₂)・k₂ を追加した2自由度系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 1自由度系の共振角振動数を求める',
        color: 'navy',
        content: (
          <p>
            不減衰1自由度系 <MathTex tex="m_1\ddot{x}_1 + k_1 x_1 = F_0\cos\omega t" /> において、振動振幅が無限大となる（共振する）のは外力の角振動数 <MathTex tex="\omega" /> が系の固有角振動数と一致するときなので、
            <MathTex tex="\omega = \sqrt{k_1 / m_1}" /> である。
          </p>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 2自由度系の運動方程式を導出する',
        color: 'blue',
        content: (
          <>
            <p>
              物体 A の変位を <MathTex tex="x_1" />、物体 B の変位を <MathTex tex="x_2" />（ともに右向き正）とすると、各物体の力のつり合いは次のようになる。
            </p>
            <MathTex
              tex="\begin{cases} m_1\ddot{x}_1 + k_1(x_1 - x_2) = F_0\cos\omega t \\ m_2\ddot{x}_2 + k_2 x_2 - k_1(x_1 - x_2) = 0 \end{cases}"
              display
            />
            <p>行列形式に整理する（行の順は <MathTex tex="x_1, x_2" />）。</p>
            <MathTex
              tex="\begin{bmatrix}m_1 & 0\\0 & m_2\end{bmatrix}\begin{bmatrix}\ddot{x}_1\\\ddot{x}_2\end{bmatrix} + \begin{bmatrix}k_1 & -k_1\\-k_1 & k_1+k_2\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix} = \begin{bmatrix}F_0\cos\omega t\\0\end{bmatrix}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 物体 A の反共振条件 X₁ = 0 を解く',
        color: 'emerald',
        content: (
          <>
            <p>
              特解を <MathTex tex="x_1 = X_1\cos\omega t,\; x_2 = X_2\cos\omega t" /> とおいて代入すると、
            </p>
            <MathTex
              tex="\begin{bmatrix}k_1 - m_1\omega^2 & -k_1\\-k_1 & k_1 + k_2 - m_2\omega^2\end{bmatrix}\begin{bmatrix}X_1\\X_2\end{bmatrix} = \begin{bmatrix}F_0\\0\end{bmatrix}"
              display
            />
            <p>
              逆行列より <MathTex tex="X_1 = \dfrac{1}{\Delta}\left(k_1 + k_2 - m_2\omega^2\right)F_0" /> となる。したがって <MathTex tex="X_1 = 0" /> となる条件は <MathTex tex="k_1 + k_2 - m_2\omega^2 = 0" /> より、
            </p>
            <MathTex tex="\omega = \sqrt{\frac{k_1 + k_2}{m_2}}" display />
            <p className="text-xs text-slate-600">
              物理的には、物体 A を静止させたときに物体 B がばね <MathTex tex="k_1, k_2" /> の並列ばねに支えられて単振動する固有角振動数に一致する。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-2">
        <p className="text-sm font-semibold text-navy-900">
          (1) <MathTex tex="\omega = \sqrt{\dfrac{k_1}{m_1}}" />
        </p>
        <p className="text-sm font-semibold text-navy-900">(2)</p>
        <MathTex
          tex="\begin{bmatrix}m_1 & 0\\0 & m_2\end{bmatrix}\begin{bmatrix}\ddot{x}_1\\\ddot{x}_2\end{bmatrix} + \begin{bmatrix}k_1 & -k_1\\-k_1 & k_1+k_2\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix} = \begin{bmatrix}F_0\cos\omega t\\0\end{bmatrix}"
          display
        />
        <p className="text-sm font-semibold text-navy-900">
          (3) <MathTex tex="\omega = \sqrt{\dfrac{k_1 + k_2}{m_2}}" />
        </p>
      </div>
    ),
    answerNote: '配布解答集 p.21〜22 と完全一致。',
  },
  {
    id: 'q6-5',
    numberBadge: '期末 問5-5',
    title: '可動壁で加振される台車と振り子小球の2自由度系',
    typeTags: ['ラグランジュ', '強制変位', '反共振', '動吸振器'],
    sourceNote: '期末問題集 問5-5（図5-5）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図5-5のような2自由度振動系について考える。台車 A はばねを介して壁と連結されており、台車の重心と小球 B が質量の無視できる棒により連結されている。小球は台車の重心を中心に滑らかに回転可能である。壁に <MathTex tex="x_0 = X_0\sin\omega t" /> の強制変位を与えるとき、以下の問に答えよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>
            この系の運動エネルギ <MathTex tex="T" /> とポテンシャルエネルギ <MathTex tex="U" /> を求めよ。なお、<MathTex tex="\theta" /> は微小であると仮定し、小球の鉛直上下方向の運動エネルギは考慮しなくて良い。また、このとき、小球の水平方向の変位は <MathTex tex="x + l\theta" /> と表されることに注意せよ。
          </li>
          <li>この系の運動方程式を導出し、行列形式で表せ。</li>
          <li>強制変位を与えない場合の、この系の自由振動の振動数方程式を求めよ。（固有振動数は求めなくてよい。）</li>
          <li>強制変位を加えた場合に、台車が全く振動しなくなる強制変位の振動数を求めよ。</li>
          <li>(4)のような現象は何と呼ばれるか、また、このような現象を利用した振動抑制装置を何と呼ぶか、それぞれ答えなさい。</li>
        </ol>
      </div>
    ),
    diagram: <Diagram5_5 />,
    diagramCaption: '図5-5：可動壁 x₀ = X₀sinωt にばね k で連結された台車 A(m₁) と振り子小球 B(m₂)',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 運動エネルギ T とポテンシャルエネルギ U を表す',
        color: 'navy',
        content: (
          <>
            <p>
              小球 B の水平変位が <MathTex tex="x + l\theta" /> であるから水平速度は <MathTex tex="\dot{x} + l\dot{\theta}" />。鉛直方向の運動エネルギは無視できるので、
            </p>
            <MathTex
              tex="T = \frac{1}{2}m_1\dot{x}^2 + \frac{1}{2}m_2\left(\dot{x} + l\dot{\theta}\right)^2"
              display
            />
            <p>
              ばねの伸びは <MathTex tex="x - x_0" />、小球 B の基準位置（<MathTex tex="\theta = 0" />）からの上昇高さは <MathTex tex="l(1 - \cos\theta)" /> なので、
            </p>
            <MathTex
              tex="U = \frac{1}{2}k(x - x_0)^2 + m_2 gl(1 - \cos\theta)"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) ラグランジュ方程式で立式し微小角近似する',
        color: 'blue',
        content: (
          <>
            <p>
              ラグランジアン <MathTex tex="L = T - U" /> を一般化座標 <MathTex tex="x, \theta" /> に関するラグランジュ方程式へ代入すると、
            </p>
            <MathTex
              tex="\begin{cases} m_1\ddot{x} + m_2(\ddot{x} + l\ddot{\theta}) + k(x - x_0) = 0 \\ m_2 l(\ddot{x} + l\ddot{\theta}) + m_2 gl\sin\theta = 0 \end{cases}"
              display
            />
            <p>
              <MathTex tex="\sin\theta \approx \theta" /> と近似し、<MathTex tex="x_0 = X_0\sin\omega t" /> を右辺へ移項して行列形式に整理する。
            </p>
            <MathTex
              tex="\begin{bmatrix}m_1+m_2 & m_2 l\\m_2 l & m_2 l^2\end{bmatrix}\begin{bmatrix}\ddot{x}\\\ddot{\theta}\end{bmatrix} + \begin{bmatrix}k & 0\\0 & m_2 gl\end{bmatrix}\begin{bmatrix}x\\\theta\end{bmatrix} = \begin{bmatrix}kX_0\sin\omega t\\0\end{bmatrix}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 自由振動の振動数方程式を整理する',
        color: 'purple',
        content: (
          <>
            <p>
              <MathTex tex="\det(K - \omega^2 M) = 0" /> を展開すると、
            </p>
            <MathTex
              tex="\left\{k - (m_1+m_2)\omega^2\right\}\left(m_2 gl - m_2 l^2\omega^2\right) - \left(-m_2 l\omega^2\right)^2 = 0"
              display
            />
            <p>
              <MathTex tex="m_2 l^2\omega^4" /> の項の係数は <MathTex tex="(m_1+m_2)m_2 l^2 - m_2^2 l^2 = m_1 m_2 l^2" /> となるので、両辺を <MathTex tex="m_1 m_2 l^2" /> で割って整理すると次式を得る。
            </p>
            <MathTex
              tex="\omega^4 - \left\{\frac{k}{m_1} + \frac{m_1+m_2}{m_1}\cdot\frac{g}{l}\right\}\omega^2 + \frac{kg}{m_1 l} = 0"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 4',
        title: '(4)(5) 台車の反共振条件と用語',
        color: 'emerald',
        content: (
          <>
            <p>
              定常解を <MathTex tex="x = X\sin\omega t,\; \theta = \Theta\sin\omega t" /> と仮定して代入すると、
            </p>
            <MathTex
              tex="\begin{bmatrix}X\\\Theta\end{bmatrix} = \frac{1}{\Delta}\begin{bmatrix}m_2 gl - m_2 l^2\omega^2 & m_2 l\omega^2\\m_2 l\omega^2 & k - (m_1+m_2)\omega^2\end{bmatrix}\begin{bmatrix}kX_0\\0\end{bmatrix} = \frac{kX_0}{\Delta}\begin{bmatrix}m_2 gl - m_2 l^2\omega^2\\m_2 l\omega^2\end{bmatrix}"
              display
            />
            <p>
              台車が振動しない条件は <MathTex tex="X = 0 \implies m_2 gl - m_2 l^2\omega^2 = 0" /> より <MathTex tex="\omega = \sqrt{g/l}" />（単振り子の固有角振動数に一致）。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-2">
        <p className="text-sm font-semibold text-navy-900">
          (1) <MathTex tex="T = \dfrac{1}{2}m_1\dot{x}^2 + \dfrac{1}{2}m_2(\dot{x}+l\dot{\theta})^2,\quad U = \dfrac{1}{2}k(x-x_0)^2 + m_2 gl(1-\cos\theta)" />
        </p>
        <p className="text-sm font-semibold text-navy-900">(2)</p>
        <MathTex
          tex="\begin{bmatrix}m_1+m_2 & m_2 l\\m_2 l & m_2 l^2\end{bmatrix}\begin{bmatrix}\ddot{x}\\\ddot{\theta}\end{bmatrix} + \begin{bmatrix}k & 0\\0 & m_2 gl\end{bmatrix}\begin{bmatrix}x\\\theta\end{bmatrix} = \begin{bmatrix}kX_0\sin\omega t\\0\end{bmatrix}"
          display
        />
        <p className="text-sm font-semibold text-navy-900">
          (3) <MathTex tex="\omega^4 - \left\{\dfrac{k}{m_1} + \dfrac{m_1+m_2}{m_1}\cdot\dfrac{g}{l}\right\}\omega^2 + \dfrac{kg}{m_1 l} = 0" />
        </p>
        <p className="text-sm font-semibold text-navy-900">
          (4) <MathTex tex="\omega = \sqrt{\dfrac{g}{l}}" />
        </p>
        <p className="text-sm font-semibold text-navy-900">
          (5) 現象：<strong>反共振</strong> ／ 振動抑制装置：<strong>動吸振器（ダイナミックダンパ）</strong>
        </p>
      </div>
    ),
    answerNote: '配布解答集 p.22〜23 と完全一致。',
  },
  {
    id: 'q6-6',
    numberBadge: '期末 問5-6',
    title: '転がり円柱の上端ばね加振と振り子小球の2自由度系',
    typeTags: ['転がり', 'ラグランジュ', '振幅比', '反共振'],
    sourceNote: '期末問題集 問5-6（図5-6）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          図5-6のように、水平な床に置かれた質量 <MathTex tex="2m" /> の円柱 A の上端が、可動壁とばね定数 <MathTex tex="k" /> のばねで繋がれている。質量 <MathTex tex="m" /> の小球 B が円柱 A の中心から長さ <MathTex tex="l" /> の軽い糸でつるされている。可動壁に <MathTex tex="X_0\cos\omega t" /> の強制変位を与えるとき、円柱 A の回転角を <MathTex tex="\theta_1" />、小球 B の振れ角を <MathTex tex="\theta_2" />（いずれも反時計回りを正）として、以下の問に答えよ。なお、<MathTex tex="\theta_1, \theta_2" /> は微小であるものとし、円柱は床に対して滑らずに転がるものとする。また、質量 <MathTex tex="M" />、半径 <MathTex tex="R" /> の円柱の重心周りの慣性モーメントは <MathTex tex="MR^2/2" /> であり、重力加速度は <MathTex tex="g" /> とせよ。
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の運動方程式を導出せよ。</li>
          <li>
            強制変位によって生じる円柱 A と小球 B の振動の振幅比（<MathTex tex="|\theta_2| / |\theta_1|" />）を <MathTex tex="\omega" /> の関数として求めよ。
          </li>
          <li>
            円柱 A は動かず小球 B だけが振れるような挙動となる壁の振動数 <MathTex tex="\omega" /> を求めよ。
          </li>
        </ol>
      </div>
    ),
    diagram: <Diagram5_6 />,
    diagramCaption: '図5-6：円柱 A(2m, r) 上端のばね加振と振り子小球 B(m)（θ₁, θ₂ とも反時計回り正）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '幾何学的拘束条件と各点の水平変位（符号に注意）',
        color: 'navy',
        content: (
          <>
            <p>
              円柱 A の回転角 <MathTex tex="\theta_1" /> は<strong>反時計回りが正</strong>なので、床に対して滑らずに転がると、円柱中心の右向き変位 <MathTex tex="x_1" /> は負になり <MathTex tex="x_1 = -r\theta_1" /> となる。
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                円柱 A 上端の右向き変位：<MathTex tex="x_{\mathrm{top}} = x_1 - r\theta_1 = -2r\theta_1" />
              </li>
              <li>
                小球 B の右向き変位（微小角近似）：<MathTex tex="x_2 = -r\theta_1 + l\theta_2" />
              </li>
              <li>
                ばねの伸び：<MathTex tex="-2r\theta_1 - X_0\cos\omega t" />
              </li>
            </ul>
          </>
        ),
        warningBox: {
          title: '配布解答集 p.23 の表記について',
          content: (
            <>
              配布解答集 p.23 の <MathTex tex="U" /> の途中式は <MathTex tex="\frac{1}{2}k(x_1 - r\theta_1 - X_0\cos\omega t)^2" /> を経由して <MathTex tex="\frac{1}{2}k(-2r\theta_1 - X_0\cos\omega t)^2" /> としています（<MathTex tex="x_1 = -r\theta_1" /> を代入した最終式は同じ）。また、糸の長さは問題文が <MathTex tex="l" />、解答集では筆記体の <MathTex tex="\ell" /> を混用しています。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '(1) エネルギ T, U とラグランジュ方程式',
        color: 'blue',
        content: (
          <>
            <p>
              円柱の慣性モーメントは <MathTex tex="I_1 = \frac{1}{2}(2m)r^2 = mr^2" />。並進・回転および小球 B の水平運動エネルギを合計すると、
            </p>
            <MathTex
              tex="T = \frac{1}{2}(2m)(-r\dot{\theta}_1)^2 + \frac{1}{2}(mr^2)\dot{\theta}_1^2 + \frac{1}{2}m(-r\dot{\theta}_1 + l\dot{\theta}_2)^2 = \frac{1}{2}(3mr^2)\dot{\theta}_1^2 + \frac{1}{2}m(-r\dot{\theta}_1 + l\dot{\theta}_2)^2"
              display
            />
            <MathTex
              tex="U = \frac{1}{2}k(-2r\theta_1 - X_0\cos\omega t)^2 + mgl(1 - \cos\theta_2)"
              display
            />
            <p>
              <MathTex tex="L = T - U" /> をラグランジュ方程式に代入し、<MathTex tex="\sin\theta_2 \approx \theta_2" /> で線形化すると（<MathTex tex="\partial U/\partial\theta_1 = 4kr^2\theta_1 + 2krX_0\cos\omega t" /> の右辺移項に注意）、
            </p>
            <MathTex
              tex="\begin{bmatrix}4mr^2 & -mrl\\-mrl & ml^2\end{bmatrix}\begin{bmatrix}\ddot{\theta}_1\\\ddot{\theta}_2\end{bmatrix} + \begin{bmatrix}4kr^2 & 0\\0 & mgl\end{bmatrix}\begin{bmatrix}\theta_1\\\theta_2\end{bmatrix} = \begin{bmatrix}-2krX_0\\0\end{bmatrix}\cos\omega t"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(2)(3) 振幅比 |θ₂|/|θ₁| と円柱 A の反共振条件',
        color: 'emerald',
        content: (
          <>
            <p>
              定常解を <MathTex tex="\theta_1 = X_1\cos\omega t,\; \theta_2 = X_2\cos\omega t" /> とおいて代入し、逆行列を掛けると、
            </p>
            <MathTex
              tex="\begin{bmatrix}X_1\\X_2\end{bmatrix} = \frac{-2krX_0}{\Delta}\begin{bmatrix}mgl - ml^2\omega^2\\-mrl\omega^2\end{bmatrix}"
              display
            />
            <p>
              よって振幅比は <MathTex tex="\dfrac{|X_2|}{|X_1|} = \left|\dfrac{-mrl\omega^2}{mgl - ml^2\omega^2}\right| = \left|\dfrac{r\omega^2}{g - l\omega^2}\right|" />。
            </p>
            <p>
              円柱 A が動かない条件は <MathTex tex="X_1 = 0 \implies mgl - ml^2\omega^2 = 0" /> より <MathTex tex="\omega = \sqrt{g/l}" />。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-2">
        <p className="text-sm font-semibold text-navy-900">(1)</p>
        <MathTex
          tex="\begin{bmatrix}4mr^2 & -mrl\\-mrl & ml^2\end{bmatrix}\begin{bmatrix}\ddot{\theta}_1\\\ddot{\theta}_2\end{bmatrix} + \begin{bmatrix}4kr^2 & 0\\0 & mgl\end{bmatrix}\begin{bmatrix}\theta_1\\\theta_2\end{bmatrix} = \begin{bmatrix}-2krX_0\\0\end{bmatrix}\cos\omega t"
          display
        />
        <p className="text-sm font-semibold text-navy-900">
          (2) <MathTex tex="\dfrac{|\theta_2|}{|\theta_1|} = \left|\dfrac{r\omega^2}{g - l\omega^2}\right|" />
        </p>
        <p className="text-sm font-semibold text-navy-900">
          (3) <MathTex tex="\omega = \sqrt{\dfrac{g}{l}}" />
        </p>
      </div>
    ),
    answerNote: '配布解答集 p.23〜24 と完全一致。',
  },
  {
    id: 'q6-7',
    numberBadge: '期末 問5-7',
    title: '数値行列の固有値・固有モードと反共振振動数（対角質量行列）',
    typeTags: ['固有値', '固有モード', '反共振', '数値計算'],
    sourceNote: '期末問題集 問5-7',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          運動方程式が次式のように表される系について、以下の問に答えよ。有効数字は3桁とせよ。
        </p>
        <MathTex
          tex="\begin{bmatrix}2 & 0\\0 & 5\end{bmatrix}\begin{bmatrix}\ddot{x}_1\\\ddot{x}_2\end{bmatrix} + \begin{bmatrix}98 & -60\\-60 & 200\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix} = \begin{bmatrix}0\\P_0\end{bmatrix}\cos\omega t"
          display
        />
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の第1次および第2次固有角振動数を求めよ。</li>
          <li>各固有角振動数に対する固有モードベクトルを求めよ。</li>
          <li>
            変位 <MathTex tex="x_1, x_2" /> のうち、反共振が生じるものについて、その外力の角振動数 <MathTex tex="\omega" /> を求めよ。
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 特性方程式を解いて固有角振動数を求める',
        color: 'navy',
        content: (
          <>
            <p>
              <MathTex tex="\lambda = \omega^2" /> とおくと <MathTex tex="-M\lambda + K = \begin{bmatrix}98 - 2\lambda & -60\\-60 & 200 - 5\lambda\end{bmatrix}" />。
            </p>
            <MathTex
              tex="\det(-M\lambda + K) = (98 - 2\lambda)(200 - 5\lambda) - (-60)^2 = 10\lambda^2 - 890\lambda + 16000 = 10(\lambda - 25)(\lambda - 64) = 0"
              display
            />
            <p>
              よって <MathTex tex="\lambda_1 = 25,\; \lambda_2 = 64" /> より、<MathTex tex="\omega_1 = 5,\; \omega_2 = 8" />（単位：rad/s）。
            </p>
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 各固有モードベクトルを求める',
        color: 'blue',
        content: (
          <>
            <p>
              上段式 <MathTex tex="(98 - 2\lambda)X_1 - 60X_2 = 0" /> に <MathTex tex="\lambda_1 = 25, \lambda_2 = 64" /> を代入する。
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <MathTex tex="\omega_1 = 5" />：<MathTex tex="48X_1^{(1)} - 60X_2^{(1)} = 0 \implies \dfrac{X_2^{(1)}}{X_1^{(1)}} = \dfrac{4}{5}" /> → <MathTex tex="\begin{bmatrix}5\\4\end{bmatrix}" />
              </li>
              <li>
                <MathTex tex="\omega_2 = 8" />：<MathTex tex="-30X_1^{(2)} - 60X_2^{(2)} = 0 \implies \dfrac{X_2^{(2)}}{X_1^{(2)}} = -\dfrac{1}{2}" /> → <MathTex tex="\begin{bmatrix}2\\-1\end{bmatrix}" />
              </li>
            </ul>
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 反共振が生じる変位と角振動数を特定する',
        color: 'emerald',
        content: (
          <>
            <MathTex
              tex="\begin{bmatrix}X_1\\X_2\end{bmatrix} = (-M\omega^2 + K)^{-1}\begin{bmatrix}0\\P_0\end{bmatrix} = \frac{1}{\Delta}\begin{bmatrix}200 - 5\omega^2 & 60\\60 & 98 - 2\omega^2\end{bmatrix}\begin{bmatrix}0\\P_0\end{bmatrix} = \frac{P_0}{10(\omega^2 - 25)(\omega^2 - 64)}\begin{bmatrix}60\\98 - 2\omega^2\end{bmatrix}"
              display
            />
            <p>
              <MathTex tex="X_1" /> の分子は定数 <MathTex tex="60P_0" /> のため反共振は生じない。<MathTex tex="X_2 = 0" /> となるのは <MathTex tex="98 - 2\omega^2 = 0 \implies \omega^2 = 49 \implies \omega = 7" />（<MathTex tex="\omega_1 = 5 < 7 < 8 = \omega_2" /> で分母 <MathTex tex="\neq 0" />）。
            </p>
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-2">
        <p className="text-sm font-semibold text-navy-900">
          (1) <MathTex tex="\omega_1 = 5,\quad \omega_2 = 8" />
        </p>
        <p className="text-sm font-semibold text-navy-900">
          (2) <MathTex tex="\omega_1" /> に対して <MathTex tex="\begin{bmatrix}5\\4\end{bmatrix}" />、<MathTex tex="\omega_2" /> に対して <MathTex tex="\begin{bmatrix}2\\-1\end{bmatrix}" />
        </p>
        <p className="text-sm font-semibold text-navy-900">
          (3) <strong><MathTex tex="x_2" /></strong> に反共振が生じ、<MathTex tex="\omega = 7" />
        </p>
      </div>
    ),
    answerNote: '配布解答集 p.24〜25 と完全一致（配布解答では「x₂」の明記と単位 rad/s が省略されています）。',
  },
  {
    id: 'q6-8',
    numberBadge: '期末 問5-8',
    title: '非対角質量行列の固有値・固有モードと強制振動振幅（ω = 2）',
    typeTags: ['固有値', '固有モード', '強制振幅', '動的連成'],
    sourceNote: '期末問題集 問5-8',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>運動方程式が次式のように表される系について、以下の問に答えよ。</p>
        <MathTex
          tex="\begin{bmatrix}9 & -3\\-3 & 4\end{bmatrix}\begin{bmatrix}\ddot{x}_1\\\ddot{x}_2\end{bmatrix} + \begin{bmatrix}117 & -57\\-57 & 61\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix} = \begin{bmatrix}0\\180\end{bmatrix}\cos 2t"
          display
        />
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の第1次および第2次固有角振動数を求めよ。</li>
          <li>各固有角振動数に対する固有モードベクトルを求めよ。</li>
          <li>
            <MathTex tex="x_1" /> および <MathTex tex="x_2" /> の強制振動振幅を求めよ。
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 動的連成を含む振動数方程式を解く',
        color: 'navy',
        content: (
          <>
            <p>
              非対角項にも <MathTex tex="-\lambda M_{12} = +3\lambda" /> が入る点に注意する。
            </p>
            <MathTex
              tex="-M\lambda + K = \begin{bmatrix}117 - 9\lambda & -57 + 3\lambda\\-57 + 3\lambda & 61 - 4\lambda\end{bmatrix}"
              display
            />
            <MathTex
              tex="\det(-M\lambda + K) = (117 - 9\lambda)(61 - 4\lambda) - (-57 + 3\lambda)^2 = 27\lambda^2 - 675\lambda + 3888 = 27(\lambda - 9)(\lambda - 16) = 0"
              display
            />
            <p>
              よって <MathTex tex="\lambda = 9, 16" /> より <MathTex tex="\omega_1 = 3,\; \omega_2 = 4" />。
            </p>
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 固有モードベクトルを求める',
        color: 'blue',
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <MathTex tex="\lambda_1 = 9" />（<MathTex tex="\omega_1 = 3" />）：上段式 <MathTex tex="36X_1^{(1)} - 30X_2^{(1)} = 0 \implies \dfrac{X_2^{(1)}}{X_1^{(1)}} = \dfrac{6}{5}" /> → <MathTex tex="\begin{bmatrix}5\\6\end{bmatrix}" />
            </li>
            <li>
              <MathTex tex="\lambda_2 = 16" />（<MathTex tex="\omega_2 = 4" />）：上段式 <MathTex tex="-27X_1^{(2)} - 9X_2^{(2)} = 0 \implies \dfrac{X_2^{(2)}}{X_1^{(2)}} = -3" /> → <MathTex tex="\begin{bmatrix}1\\-3\end{bmatrix}" />
            </li>
          </ul>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 加振角振動数 ω = 2 を代入して連立方程式を解く',
        color: 'emerald',
        content: (
          <>
            <p>
              <MathTex tex="x_1 = X_1\cos 2t,\; x_2 = X_2\cos 2t" /> と仮定して代入し、<MathTex tex="\omega^2 = 4" /> を入れると、
            </p>
            <MathTex
              tex="\begin{bmatrix}117 - 9\cdot 4 & -57 + 3\cdot 4\\-57 + 3\cdot 4 & 61 - 4\cdot 4\end{bmatrix}\begin{bmatrix}X_1\\X_2\end{bmatrix} = \begin{bmatrix}81 & -45\\-45 & 45\end{bmatrix}\begin{bmatrix}X_1\\X_2\end{bmatrix} = \begin{bmatrix}0\\180\end{bmatrix}"
              display
            />
            <p>
              行列式は <MathTex tex="\Delta = 81\cdot 45 - (-45)^2 = 1620" />。逆行列より、
            </p>
            <MathTex
              tex="\begin{bmatrix}X_1\\X_2\end{bmatrix} = \frac{1}{1620}\begin{bmatrix}45 & 45\\45 & 81\end{bmatrix}\begin{bmatrix}0\\180\end{bmatrix} = \frac{180}{1620}\begin{bmatrix}45\\81\end{bmatrix} = \frac{1}{9}\begin{bmatrix}45\\81\end{bmatrix} = \begin{bmatrix}5\\9\end{bmatrix}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-2">
        <p className="text-sm font-semibold text-navy-900">
          (1) <MathTex tex="\omega_1 = 3,\quad \omega_2 = 4" />
        </p>
        <p className="text-sm font-semibold text-navy-900">
          (2) <MathTex tex="\omega_1" /> に対して <MathTex tex="\begin{bmatrix}5\\6\end{bmatrix}" />、<MathTex tex="\omega_2" /> に対して <MathTex tex="\begin{bmatrix}1\\-3\end{bmatrix}" />
        </p>
        <p className="text-sm font-semibold text-navy-900">
          (3) <MathTex tex="\begin{bmatrix}X_1\\X_2\end{bmatrix} = \begin{bmatrix}5\\9\end{bmatrix}" />（<MathTex tex="X_1 = 5,\; X_2 = 9" />）
        </p>
      </div>
    ),
    answerNote: '配布解答集 p.25〜26 と完全一致。',
  },
  {
    id: 'q6-9',
    numberBadge: '期末 問5-9',
    title: '非対角質量行列と逆向き外力 [P₀, −P₀]ᵀ による両座標の反共振',
    typeTags: ['固有値', '固有モード', '反共振', '符号注意'],
    sourceNote: '期末問題集 問5-9',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          運動方程式が次式のように表される系について、以下の問に答えよ。有効数字は3桁とせよ。
        </p>
        <MathTex
          tex="\begin{bmatrix}2 & 1\\1 & 2\end{bmatrix}\begin{bmatrix}\ddot{x}_1\\\ddot{x}_2\end{bmatrix} + \begin{bmatrix}40 & -20\\-20 & 50\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix} = \begin{bmatrix}P_0\\-P_0\end{bmatrix}\cos\omega t"
          display
        />
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の第1次および第2次固有角振動数を求めよ。</li>
          <li>各固有角振動数に対する固有モードベクトルを求めよ。</li>
          <li>
            変位 <MathTex tex="x_1" /> および <MathTex tex="x_2" /> について、反共振が生じる外力の振動数 <MathTex tex="\omega" /> をそれぞれ求めよ。
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 解の公式で固有角振動数を求める',
        color: 'navy',
        content: (
          <>
            <MathTex
              tex="-M\lambda + K = \begin{bmatrix}40 - 2\lambda & -20 - \lambda\\-20 - \lambda & 50 - 2\lambda\end{bmatrix}"
              display
            />
            <MathTex
              tex="\det(-M\lambda + K) = (40 - 2\lambda)(50 - 2\lambda) - (-20 - \lambda)^2 = 3\lambda^2 - 220\lambda + 1600 = 0"
              display
            />
            <MathTex
              tex="\lambda = \frac{220 \pm \sqrt{220^2 - 4\cdot 3\cdot 1600}}{2\cdot 3} = \frac{220 \pm \sqrt{29200}}{6} \approx 8.1867,\; 65.1467"
              display
            />
            <p>
              平方根をとると <MathTex tex="\omega_1 \approx 2.861 \to 2.86\,\mathrm{rad/s}" />、<MathTex tex="\omega_2 \approx 8.071 \to 8.07\,\mathrm{rad/s}" />。
            </p>
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 各固有モードベクトルを求める',
        color: 'blue',
        content: (
          <>
            <p>
              上段式 <MathTex tex="(40 - 2\lambda)X_1 + (-20 - \lambda)X_2 = 0" /> に各 <MathTex tex="\lambda" /> を代入する（非丸め値で計算）。
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <MathTex tex="\lambda_1 \approx 8.1867" />：<MathTex tex="23.627 X_1^{(1)} - 28.187 X_2^{(1)} = 0 \implies \dfrac{X_2^{(1)}}{X_1^{(1)}} \approx 0.8382 \to 0.838" />
              </li>
              <li>
                <MathTex tex="\lambda_2 \approx 65.1467" />：<MathTex tex="-90.293 X_1^{(2)} - 85.147 X_2^{(2)} = 0 \implies \dfrac{X_2^{(2)}}{X_1^{(2)}} \approx -1.0604 \to -1.06" />
              </li>
            </ul>
            <p className="text-xs text-slate-600 mt-1">
              ※配布解答集 p.26 では丸め後の <MathTex tex="\lambda_1 = 8.19,\; \lambda_2 = 65.1" /> を使って計算しており、また途中式で変数名が <MathTex tex="X^{(i)}, Y^{(i)}" /> に置き換わっていますが、有効数字3桁の答は完全に一致します。
            </p>
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 外力符号 [P₀, −P₀]ᵀ に注意して反共振振動数を求める',
        color: 'amber',
        content: (
          <>
            <p>
              問題集 p.14 の外力ベクトルは <MathTex tex="\begin{bmatrix}P_0\\-P_0\end{bmatrix}" /> である。余因子行列を掛けると、
            </p>
            <MathTex
              tex="\begin{bmatrix}X_1\\X_2\end{bmatrix} = \frac{1}{\Delta}\begin{bmatrix}50 - 2\omega^2 & 20 + \omega^2\\20 + \omega^2 & 40 - 2\omega^2\end{bmatrix}\begin{bmatrix}P_0\\-P_0\end{bmatrix} = \frac{P_0}{3(\omega^2 - \omega_1^2)(\omega^2 - \omega_2^2)}\begin{bmatrix}30 - 3\omega^2\\-20 + 3\omega^2\end{bmatrix}"
              display
            />
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <MathTex tex="x_1" /> の反共振：<MathTex tex="30 - 3\omega^2 = 0 \implies \omega = \sqrt{10} \approx 3.16\,\mathrm{rad/s}" />
              </li>
              <li>
                <MathTex tex="x_2" /> の反共振：<MathTex tex="-20 + 3\omega^2 = 0 \implies \omega = \sqrt{\dfrac{20}{3}} \approx 2.58\,\mathrm{rad/s}" />
              </li>
            </ul>
          </>
        ),
        warningBox: {
          title: '外力ベクトルのマイナス符号を見落とさない！',
          content: (
            <>
              問題集 p.14 および解答集 p.27 はともに <MathTex tex="\begin{bmatrix}P_0\\-P_0\end{bmatrix}" /> です。もし <MathTex tex="\begin{bmatrix}P_0\\P_0\end{bmatrix}" /> と誤読すると分子が <MathTex tex="\begin{bmatrix}70-\omega^2\\60-\omega^2\end{bmatrix}" /> となり、全く異なる値（<MathTex tex="\sqrt{70}, \sqrt{60}" />）になってしまうため注意してください。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <div className="space-y-2">
        <p className="text-sm font-semibold text-navy-900">
          (1) <MathTex tex="\omega_1 = 2.86\,\mathrm{rad/s},\quad \omega_2 = 8.07\,\mathrm{rad/s}" />
        </p>
        <p className="text-sm font-semibold text-navy-900">
          (2) <MathTex tex="\omega_1" /> に対して <MathTex tex="\begin{bmatrix}1\\0.838\end{bmatrix}" />、<MathTex tex="\omega_2" /> に対して <MathTex tex="\begin{bmatrix}1\\-1.06\end{bmatrix}" />
        </p>
        <p className="text-sm font-semibold text-navy-900">
          (3) <MathTex tex="x_1:\; \omega = \sqrt{10} \approx 3.16\,\mathrm{rad/s}" />、<MathTex tex="x_2:\; \omega = \sqrt{\dfrac{20}{3}} \approx 2.58\,\mathrm{rad/s}" />
        </p>
      </div>
    ),
    answerNote: '問題集 p.14・配布解答集 p.26〜27 と完全一致（外力符号 [P₀, −P₀]ᵀ を厳密照合済）。',
  },
  {
    id: 'q6-10',
    numberBadge: '期末 問5-10',
    title: '非対角質量行列と逆向き外力 [80, −80]ᵀ の強制振動振幅（ω = 3）',
    typeTags: ['固有値', '固有モード', '強制振幅', '動的連成'],
    sourceNote: '期末問題集 問5-10',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>運動方程式が次式のように表される系について、以下の問に答えよ。</p>
        <MathTex
          tex="\begin{bmatrix}7 & -1\\-1 & 1\end{bmatrix}\begin{bmatrix}\ddot{x}_1\\\ddot{x}_2\end{bmatrix} + \begin{bmatrix}100 & -40\\-40 & 22\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix} = \begin{bmatrix}80\\-80\end{bmatrix}\cos 3t"
          display
        />
        <ol className="list-decimal pl-5 space-y-1 text-sm">
          <li>この系の第1次および第2次固有角振動数を求めよ。</li>
          <li>各固有角振動数に対する固有モードベクトルを求めよ。</li>
          <li>
            <MathTex tex="x_1" /> および <MathTex tex="x_2" /> の強制振動振幅を求めよ。
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 固有角振動数を求める',
        color: 'navy',
        content: (
          <>
            <MathTex
              tex="-M\lambda + K = \begin{bmatrix}100 - 7\lambda & -40 + \lambda\\-40 + \lambda & 22 - \lambda\end{bmatrix}"
              display
            />
            <MathTex
              tex="\det(-M\lambda + K) = (100 - 7\lambda)(22 - \lambda) - (-40 + \lambda)^2 = 6\lambda^2 - 174\lambda + 600 = 6(\lambda - 4)(\lambda - 25) = 0"
              display
            />
            <p>
              よって <MathTex tex="\lambda = 4, 25" /> より <MathTex tex="\omega_1 = 2,\; \omega_2 = 5" />。
            </p>
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 固有モードベクトルを求める',
        color: 'blue',
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <MathTex tex="\lambda_1 = 4" />（<MathTex tex="\omega_1 = 2" />）：上段式 <MathTex tex="72X_1^{(1)} - 36X_2^{(1)} = 0 \implies \dfrac{X_2^{(1)}}{X_1^{(1)}} = 2" /> → <MathTex tex="\begin{bmatrix}1\\2\end{bmatrix}" />
            </li>
            <li>
              <MathTex tex="\lambda_2 = 25" />（<MathTex tex="\omega_2 = 5" />）：上段式 <MathTex tex="-75X_1^{(2)} - 15X_2^{(2)} = 0 \implies \dfrac{X_2^{(2)}}{X_1^{(2)}} = -5" /> → <MathTex tex="\begin{bmatrix}1\\-5\end{bmatrix}" />
            </li>
          </ul>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(3) 加振角振動数 ω = 3 を代入して振幅ベクトルを求める',
        color: 'emerald',
        content: (
          <>
            <p>
              <MathTex tex="\omega^2 = 9" /> を代入すると、
            </p>
            <MathTex
              tex="\begin{bmatrix}100 - 7\cdot 9 & -40 + 9\\-40 + 9 & 22 - 9\end{bmatrix}\begin{bmatrix}X_1\\X_2\end{bmatrix} = \begin{bmatrix}37 & -31\\-31 & 13\end{bmatrix}\begin{bmatrix}X_1\\X_2\end{bmatrix} = \begin{bmatrix}80\\-80\end{bmatrix}"
              display
            />
            <p>
              行列式は <MathTex tex="\Delta = 37\cdot 13 - (-31)^2 = 481 - 961 = -480" />。逆行列より、
            </p>
            <MathTex
              tex="\begin{bmatrix}X_1\\X_2\end{bmatrix} = \frac{1}{-480}\begin{bmatrix}13 & 31\\31 & 37\end{bmatrix}\begin{bmatrix}80\\-80\end{bmatrix} = \frac{1}{-6}\begin{bmatrix}13 - 31\\31 - 37\end{bmatrix} = \frac{1}{-6}\begin{bmatrix}-18\\-6\end{bmatrix} = \begin{bmatrix}3\\1\end{bmatrix}"
              display
            />
          </>
        ),
      },
    ],
    answerContent: (
      <div className="space-y-2">
        <p className="text-sm font-semibold text-navy-900">
          (1) <MathTex tex="\omega_1 = 2,\quad \omega_2 = 5" />
        </p>
        <p className="text-sm font-semibold text-navy-900">
          (2) <MathTex tex="\omega_1" /> に対して <MathTex tex="\begin{bmatrix}1\\2\end{bmatrix}" />、<MathTex tex="\omega_2" /> に対して <MathTex tex="\begin{bmatrix}1\\-5\end{bmatrix}" />
        </p>
        <p className="text-sm font-semibold text-navy-900">
          (3) <MathTex tex="\begin{bmatrix}X_1\\X_2\end{bmatrix} = \begin{bmatrix}3\\1\end{bmatrix}" />（<MathTex tex="X_1 = 3,\; X_2 = 1" />）
        </p>
      </div>
    ),
    answerNote: '配布解答集 p.27〜28 と完全一致。',
  },
  {
    id: 'q6-11',
    numberBadge: '期末 問6-1',
    title: '定点理論による粘性減衰付き動吸振器の最適同調・最適減衰設計',
    typeTags: ['動吸振器', '定点理論', '最適同調', '最適減衰'],
    sourceNote: '期末問題集 問6-1（図6-1）／ 第14回補足資料 p.12〜13',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        図6-1のような、質量 <MathTex tex="100\,\mathrm{kg}" />、ばね定数 <MathTex tex="3600\,\mathrm{N/m}" /> の主系に対し、質量 <MathTex tex="20\,\mathrm{kg}" /> の錘で粘性減衰付き動吸振器を構成する。定点理論により最適同調、最適減衰となるためのばね定数 <MathTex tex="k" /> および粘性減衰係数 <MathTex tex="c" /> の値を求めよ。
      </p>
    ),
    diagram: <Diagram6_1Problem />,
    diagramCaption: '図6-1：主系（100 kg, 3600 N/m）に付加系（20 kg, k, c）を載せた動吸振器',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '質量比 μ と主系固有角振動数 ν₁ を求める',
        color: 'navy',
        content: (
          <>
            <p>
              主系のパラメータを <MathTex tex="m_1 = 100\,\mathrm{kg},\; k_1 = 3600\,\mathrm{N/m}" />、付加系の質量を <MathTex tex="m_2 = 20\,\mathrm{kg}" /> とおくと、
            </p>
            <MathTex
              tex="\mu = \frac{m_2}{m_1} = \frac{20}{100} = 0.2,\qquad \nu_1 = \sqrt{\frac{k_1}{m_1}} = \sqrt{\frac{3600}{100}} = 6\,\mathrm{rad/s}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(1) 定点理論の最適同調条件からばね定数 k を求める',
        color: 'blue',
        content: (
          <>
            <p>
              第14回補足資料 p.13 の最適同調条件（2つの定点 P, Q の高さを等しくする条件）より、付加系の固有角振動数 <MathTex tex="\nu_2 = \sqrt{k / m_2}" /> は次式を満たす。
            </p>
            <MathTex
              tex="\nu_2 = \frac{1}{1 + \mu}\nu_1 = \frac{1}{1 + 0.2}\times 6 = 5\,\mathrm{rad/s}"
              display
            />
            <p>したがって、</p>
            <MathTex
              tex="\sqrt{\frac{k}{20}} = 5 \implies k = 20 \times 25 = 500\,\mathrm{N/m}"
              display
            />
          </>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: '(2) 定点理論の最適減衰条件から粘性減衰係数 c を求める',
        color: 'emerald',
        content: (
          <>
            <p>
              第14回補足資料 p.13 より、定点 P, Q で共振曲線が極大をとる最適減衰比 <MathTex tex="\zeta_{\mathrm{opt}}" /> は次式で与えられる。
            </p>
            <MathTex
              tex="\zeta_{\mathrm{opt}} = \frac{c_{\mathrm{opt}}}{2m_2\nu_1} = \sqrt{\frac{3\mu}{8(1 + \mu)^3}}"
              display
            />
            <p>数値を代入して丁寧に計算すると、根号内は完全平方数となる。</p>
            <MathTex
              tex="\frac{3\mu}{8(1+\mu)^3} = \frac{3\times 0.2}{8\times (1.2)^3} = \frac{0.6}{8\times 1.728} = \frac{0.6}{13.824} = \frac{600}{13824} = \frac{25}{576} = \left(\frac{5}{24}\right)^2"
              display
            />
            <MathTex
              tex="c = 2m_2\nu_1\sqrt{\frac{3\mu}{8(1+\mu)^3}} = 2\times 20\times 6\times \frac{5}{24} = 240\times \frac{5}{24} = 50\,\mathrm{Ns/m}"
              display
            />
          </>
        ),
        warningBox: {
          title: '質量 m₂ と固有角振動数 ν₁ の組み合わせに注意',
          content: (
            <>
              第14回補足資料 p.13 では <MathTex tex="\zeta_{\mathrm{opt}} = c_{\mathrm{opt}} / (2m_2\nu_1)" /> と定義されています（分母は <strong>付加系質量 <MathTex tex="m_2 = 20\,\mathrm{kg}" /></strong> と <strong>主系固有角振動数 <MathTex tex="\nu_1 = 6\,\mathrm{rad/s}" /></strong>）。主系質量 <MathTex tex="m_1" /> や付加系固有角振動数 <MathTex tex="\nu_2" /> を入れないよう注意してください。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <div className="space-y-2">
        <p className="text-sm font-semibold text-navy-900">
          最適同調ばね定数：<MathTex tex="k = 500\,\mathrm{N/m}" />
        </p>
        <p className="text-sm font-semibold text-navy-900">
          最適粘性減衰係数：<MathTex tex="c = 50\,\mathrm{Ns/m}" />
        </p>
      </div>
    ),
    answerNote: '配布解答集 p.28 および第14回補足資料 p.13 と完全一致。',
    supplementaryAnswer: (
      <div className="space-y-2">
        <p className="text-xs font-semibold text-slate-700">
          【参考】本問（<MathTex tex="\mu = 0.2" />）における定点理論の共振曲線（定点 P・Q をすべての減衰比の曲線が通過）：
        </p>
        <div className="bg-white rounded-xl p-2 border border-slate-200">
          <Diagram6_1Answer />
        </div>
      </div>
    ),
  },
];
