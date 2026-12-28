import type { GlossaryItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';

/**
 * 第7章 重要用語・基礎公式 一問一答カード一覧（全21問）
 * - 語句暗記（glossary）: [7-1]〜[7-9]（9問）
 * - 基礎計算（calculation）: [7-10]〜[7-16]（7問）
 * - 参考資料・分類確認（table）: [7-17]〜[7-21]（5問）
 */
export const CH7_GLOSSARY_ITEMS: GlossaryItem[] = [
  // =========================================================================
  // Section A: 語句暗記（glossary：9問）
  // =========================================================================
  {
    id: 'g7-1',
    code: '[7-1]',
    unitTag: 'モデル化',
    itemKind: 'glossary',
    question:
      '機械力学における「機械」の定義と、動的挙動を調べるための力学モデル化のアプローチを答えよ。',
    answer: (
      <div className="space-y-1.5">
        <p>
          <strong>機械の定義：</strong>
          「入力（エネルギ）」を変換し、我々に役立つ運動を「出力」として提供するもの。
        </p>
        <p>
          <strong>力学モデル化：</strong>
          実際の機械を、<strong>剛体</strong>と結合要素（
          <strong>ばね</strong>・<strong>ダンパ</strong>など）からなる簡潔な力学系（力学モデル）に置き換え、運動方程式を立式・求解して動的挙動の特徴を把握する。
        </p>
      </div>
    ),
    keywords: ['入力と出力', '剛体', 'ばね', 'ダンパ', '力学モデル', '運動方程式'],
    explanation: (
      <p>
        例として自動車のサスペンションでは、車体・ホイールを剛体質量、スプリングやタイヤの弾性をばね、ショックアブソーバを粘性ダンパに抽出し、上下振動のみに着目した最もシンプルなモデル（
        <MathTex tex="1/4" /> 車体モデル）で表す。
      </p>
    ),
    sourceRef: '講義 第1回 補足資料 p.2〜4, p.7〜8',
  },
  {
    id: 'g7-2',
    code: '[7-2]',
    unitTag: 'モデル化',
    itemKind: 'glossary',
    question: (
      <span>
        ラグランジュの運動方程式に現れる「ラグランジアン <MathTex tex="L" />」と「散逸エネルギ{' '}
        <MathTex tex="D_{\text{dis}}" />（資料表記 <MathTex tex="D" />）」の定義を答えよ。
      </span>
    ),
    answer: (
      <div className="space-y-2">
        <MathTex
          display
          tex="L = T - U, \qquad D = \frac{1}{2} c \dot{x}^2"
        />
        <p className="text-sm text-slate-700">
          （一般化座標ベクトル <MathTex tex="\mathbf{q}" />、運動エネルギ{' '}
          <MathTex tex="T" />、ポテンシャルエネルギ <MathTex tex="U" />、粘性減衰係数{' '}
          <MathTex tex="c" />、ダッシュポットの伸縮速度 <MathTex tex="\dot{x}" />）
        </p>
        <MathTex
          display
          tex="\frac{\mathrm{d}}{\mathrm{d}t}\!\left(\frac{\partial L}{\partial \dot{\mathbf{q}}}\right) + \frac{\partial D}{\partial \dot{\mathbf{q}}} - \frac{\partial L}{\partial \mathbf{q}} = \mathbf{Q}_{nc}"
        />
      </div>
    ),
    keywords: ['L = T - U', '運動エネルギ', 'ポテンシャルエネルギ', '散逸エネルギ', '一般化非保存力'],
    explanation: (
      <p>
        <MathTex tex="\mathbf{Q}_{nc}" /> は減衰力以外の非保存力（外力など）を表す。
        従属変数（例：滑らずに転がる円板の回転角 <MathTex tex="\theta" />）は拘束条件で消去し、独立な一般化座標のみを{' '}
        <MathTex tex="\mathbf{q}" /> に含める。
        <strong>記号注意：</strong>
        事前配布資料では、散逸エネルギの <MathTex tex="D" /> と衝撃力の力積の{' '}
        <MathTex tex="D" /> が同じ文字で表記されるため、文脈で区別すること。
      </p>
    ),
    sourceRef: '中間・期末試験参考資料（事前版）p.1／講義 第2回 補足資料 p.3〜4',
  },
  {
    id: 'g7-3',
    code: '[7-3]',
    unitTag: '1自由度自由',
    itemKind: 'glossary',
    question: (
      <span>
        1自由度自由振動系における「不減衰」「不足減衰（減衰振動）」「臨界減衰」「過減衰」の減衰比{' '}
        <MathTex tex="\zeta" /> の条件と応答の特徴を答えよ。
      </span>
    ),
    answer: (
      <ul className="space-y-1 text-sm sm:text-base">
        <li>
          <strong>不減衰（<MathTex tex="\zeta = 0" />）：</strong>
          振幅が減衰せず、固有角振動数 <MathTex tex="\omega_n" /> で単振動を続ける。
        </li>
        <li>
          <strong>不足減衰・減衰振動（<MathTex tex="0 < \zeta < 1" />）：</strong>
          <strong>振動しながら</strong>平衡点へ漸近する。
        </li>
        <li>
          <strong>臨界減衰（<MathTex tex="\zeta = 1" />）：</strong>
          <strong>振動しないで平衡点へ最も早く漸近</strong>する。
        </li>
        <li>
          <strong>過減衰（<MathTex tex="\zeta > 1" />）：</strong>
          <strong>振動しないで</strong>平衡点へ漸近する（臨界減衰より遅い）。
        </li>
      </ul>
    ),
    keywords: ['ζ = 0', '0 < ζ < 1', 'ζ = 1', 'ζ > 1', '振動しないで最も早く漸近'],
    explanation: (
      <p>
        特性方程式 <MathTex tex="m\lambda^2 + c\lambda + k = 0" /> の判別式{' '}
        <MathTex tex="c^2 - 4mk" /> の符号は <MathTex tex="\zeta^2 - 1" /> と一致する。
        なお、講義第5回スライドでは <MathTex tex="0 < \zeta < 1" /> を「減衰振動」と表記している。
      </p>
    ),
    sourceRef: '講義 第5回 補足資料 p.3〜4',
  },
  {
    id: 'g7-4',
    code: '[7-4]',
    unitTag: '1自由度自由',
    itemKind: 'glossary',
    question: (
      <span>
        減衰自由振動の「対数減衰率 <MathTex tex="\delta_{\text{log}}" />（問題集表記{' '}
        <MathTex tex="\delta" />）」の定義式と、減衰比 <MathTex tex="\zeta" /> との関係式を答えよ。
      </span>
    ),
    answer: (
      <div className="space-y-2">
        <p>
          1周期 <MathTex tex="T_d" /> ごとの連続する正のピーク振幅を{' '}
          <MathTex tex="x_i,\; x_{i+1}" /> とすると、
        </p>
        <MathTex
          display
          tex="\delta = \ln\!\left(\frac{x_i}{x_{i+1}}\right) = \zeta\omega_n T_d = \frac{2\pi\zeta}{\sqrt{1-\zeta^2}}"
        />
        <MathTex
          display
          tex="\zeta = \frac{\delta}{\sqrt{(2\pi)^2 + \delta^2}} \qquad \left(\zeta \ll 1\ \text{のとき}\ \zeta \approx \frac{\delta}{2\pi}\right)"
        />
      </div>
    ),
    keywords: ['隣接ピーク比の自然対数', '2πζ / √(1-ζ²)', 'δ / √((2π)²+δ²)', '微小減衰近似'],
    explanation: (
      <p>
        自由振動波形から減衰比を実験的に推定する基本式。
        <MathTex tex="n" /> 周期後のピーク振幅比なら{' '}
        <MathTex tex="\delta = \frac{1}{n}\ln(x_i / x_{i+n})" />。
        <strong>記号注意：</strong>
        回転体の静たわみにも同じ <MathTex tex="\delta" /> が使われるため、添字や文脈で区別すること。
      </p>
    ),
    sourceRef: '中間問題集 問2-7・問2-11・問4-3／同解答 p.6, p.9, p.18〜19',
  },
  {
    id: 'g7-5',
    code: '[7-5]',
    unitTag: '1自由度強制',
    itemKind: 'glossary',
    question: (
      <span>
        調和外力振動における「共振」の条件と、共振点（<MathTex tex="\omega = \omega_n" />）での位相遅れ{' '}
        <MathTex tex="\varphi" /> の値を答えよ。
      </span>
    ),
    answer: (
      <div className="space-y-1.5">
        <p>
          <strong>共振条件：</strong>
          振動数比 <MathTex tex="\eta = \dfrac{\omega}{\omega_n} = 1" />（外力角振動数{' '}
          <MathTex tex="\omega" /> が系の不減衰固有角振動数 <MathTex tex="\omega_n" /> に一致する）。
        </p>
        <p>
          <strong>位相遅れ：</strong>
          減衰比 <MathTex tex="\zeta > 0" /> の値にかかわらず、
          <MathTex tex="\eta = 1" /> では必ず{' '}
          <MathTex tex="\varphi = \dfrac{\pi}{2}\ (= 90^\circ)" /> となる。
        </p>
      </div>
    ),
    keywords: ['η = 1', 'ω = ωn', '位相差 90°（π/2）', '同位相から逆位相へ変化'],
    explanation: (
      <p>
        位相遅れ <MathTex tex="\tan\varphi = \dfrac{2\eta\zeta}{1-\eta^2}" /> において{' '}
        <MathTex tex="\eta = 1" /> とすると分母が 0 となり <MathTex tex="\varphi = \pi/2" />。
        不減衰系（<MathTex tex="\zeta = 0" />）では振幅倍率が無限大に発散し、
        <MathTex tex="\eta < 1" /> で同位相（<MathTex tex="0" />）、
        <MathTex tex="\eta > 1" /> で逆位相（<MathTex tex="\pi" />）になる。
      </p>
    ),
    sourceRef: '講義 第5回 補足資料 p.6／講義 第6回 補足資料 p.4',
  },
  {
    id: 'g7-6',
    code: '[7-6]',
    unitTag: '1自由度強制',
    itemKind: 'glossary',
    question: (
      <span>
        振動力の伝達率 <MathTex tex="T_f" /> の定義式と、防振効果（
        <MathTex tex="T_f < 1" />）を得るための振動数比 <MathTex tex="\eta" /> の条件を答えよ。
      </span>
    ),
    answer: (
      <div className="space-y-2">
        <MathTex
          display
          tex="T_f = \frac{|F|}{|P|} = \frac{\sqrt{1 + (2\zeta\eta)^2}}{\sqrt{(1-\eta^2)^2 + (2\zeta\eta)^2}}"
        />
        <p>
          <strong>防振条件（<MathTex tex="T_f < 1" />）：</strong>
          減衰比 <MathTex tex="\zeta" /> の値にかかわらず{' '}
          <MathTex tex="\eta > \sqrt{2}" />（すなわち <MathTex tex="\omega > \sqrt{2}\,\omega_n" />）。
        </p>
      </div>
    ),
    keywords: ['Tf = |F|/|P|', 'η > √2', 'ω > √2 ωn', '減衰増で防振悪化'],
    explanation: (
      <p>
        <MathTex tex="T_f^2 = 1" /> を解くと <MathTex tex="\eta = 0" /> および{' '}
        <MathTex tex="\eta = \sqrt{2}" />（全曲線が <MathTex tex="(\sqrt{2}, 1)" /> を通る）。
        <strong>重要：</strong>
        <MathTex tex="\eta > \sqrt{2}" /> の防振領域では、減衰比 <MathTex tex="\zeta" /> を大きくすると逆に{' '}
        <MathTex tex="T_f" /> が大きくなり防振効果が低下する。
      </p>
    ),
    sourceRef: '講義 第8回 補足資料 p.3／期末試験参考資料（事前公開版）p.2',
  },
  {
    id: 'g7-7',
    code: '[7-7]',
    unitTag: '回転体',
    itemKind: 'glossary',
    question:
      '回転軸の「危険速度」と、危険速度を超えて十分に高速で回転させたときに生じる「自動調心作用」を説明せよ。',
    answer: (
      <div className="space-y-1.5">
        <p>
          <strong>危険速度：</strong>
          回転体の固有角振動数 <MathTex tex="\omega_n = \sqrt{k/M}" /> に一致する回転角速度{' '}
          <MathTex tex="\omega = \omega_n" />（<MathTex tex="\eta = 1" />）。ふれまわりの振幅が無限大に発散する。
        </p>
        <p>
          <strong>自動調心作用：</strong>
          <MathTex tex="\omega \gg \omega_n" />（<MathTex tex="\eta \gg 1" />）では円板重心{' '}
          <MathTex tex="G" /> の振幅倍率が 0 に近づき、重心 <MathTex tex="G" /> が回転軸心{' '}
          <MathTex tex="O" /> に近づいて安定に回転する現象。
        </p>
      </div>
    ),
    keywords: ['ω = ωn', '振幅発散', '自動調心作用', '重心Gの振幅→0', '円板中心Sの振幅→r'],
    explanation: (
      <div className="space-y-1">
        <p>
          偏心量 <MathTex tex="r" />（<MathTex tex="SG = r" />）に対する振幅倍率は、
          円板中心 <MathTex tex="|OS|/r = |\eta^2/(1-\eta^2)| \to 1" />、
          重心 <MathTex tex="|OG|/r = |1/(1-\eta^2)| \to 0" />（<MathTex tex="\eta \to \infty" />）。
        </p>
        <p>
          <strong>記号注意：</strong>
          ここでは <MathTex tex="r" /> は偏心量（円板半径ではない）。
        </p>
      </div>
    ),
    sourceRef: '講義 第9回 補足資料1 p.3〜4／期末試験参考資料（事前公開版）p.2',
  },
  {
    id: 'g7-8',
    code: '[7-8]',
    unitTag: '回転体',
    itemKind: 'glossary',
    question:
      '回転体の「静不つり合い」と「偶不つり合い」の違いと、両方を除去する「2面修正」の考え方を答えよ。',
    answer: (
      <div className="space-y-2">
        <p>
          <strong>静不つり合い：</strong>
          不つり合いベクトル <MathTex tex="M_i\mathbf{R}_i" /> の総和（合力）が 0 でない状態（静的にも偏って静止する）。
        </p>
        <p>
          <strong>偶不つり合い：</strong>
          合力は 0 でも、軸方向の距離差により回転時に軸を傾けるモーメント（偶力）の総和が 0 でない状態。
        </p>
        <p>
          <strong>2面修正（動つり合わせ）：</strong>
          距離 <MathTex tex="l" /> だけ離れた2つの修正面（面1・面2）に修正おもりベクトル{' '}
          <MathTex tex="\mathbf{U}_1,\; \mathbf{U}_2" /> を付け、力のつり合いとモーメントのつり合いを同時に 0 にする。
        </p>
        <MathTex
          display
          tex="\mathbf{U}_1 = -\frac{b M_1 \mathbf{R}_1 + d M_2 \mathbf{R}_2}{l}, \qquad \mathbf{U}_2 = -\frac{a M_1 \mathbf{R}_1 + c M_2 \mathbf{R}_2}{l}"
        />
      </div>
    ),
    keywords: ['合力が0でない', 'モーメントが0でない', '2面修正', '動つり合わせ', 'U1とU2'],
    explanation: (
      <p>
        面1から <MathTex tex="M_1, M_2" /> までの距離を <MathTex tex="a, c" />、面2から{' '}
        <MathTex tex="M_1, M_2" /> までの距離を <MathTex tex="b, d" />（修正面間に挟まれる場合{' '}
        <MathTex tex="a+b=l,\; c+d=l" />）とし、それぞれ面2・面1周りのモーメントのつり合いから{' '}
        <MathTex tex="\mathbf{U}_1,\; \mathbf{U}_2" /> を求める。
      </p>
    ),
    sourceRef: '期末試験参考資料（事前公開版）p.2／期末問題集 問2-7〜問2-10',
  },
  {
    id: 'g7-9',
    code: '[7-9]',
    unitTag: '動吸振器',
    itemKind: 'glossary',
    question:
      '「反共振」「動吸振器（ダイナミックダンパ）」の意味と、減衰付き動吸振器における「定点理論」の2つの設計条件を答えよ。',
    answer: (
      <div className="space-y-1.5">
        <p>
          <strong>反共振：</strong>
          特定の加振角振動数で、加振されている主系の振動振幅が 0（または極小）になる現象。
        </p>
        <p>
          <strong>動吸振器：</strong>
          反共振の特性を利用し、主系（<MathTex tex="m_1, k_1" />）にばね <MathTex tex="k_2" />・質量{' '}
          <MathTex tex="m_2" />（必要に応じてダンパ <MathTex tex="c_2" />）の付加系を取り付けて主系の共振を抑える装置。
        </p>
        <p>
          <strong>定点理論の2条件（減衰比 <MathTex tex="\zeta" /> に依存しない2つの定点 P・Q を利用）：</strong>
        </p>
        <ol className="list-decimal list-inside text-sm sm:text-base pl-1 space-y-0.5">
          <li>
            <strong>最適同調：</strong>P点とQ点での共振曲線の高さ（振幅倍率）を等しくする。
          </li>
          <li>
            <strong>最適減衰：</strong>P点とQ点において共振曲線が極大をとるようにする。
          </li>
        </ol>
      </div>
    ),
    keywords: ['反共振', '動吸振器', 'ダイナミックダンパ', '定点理論', '最適同調', '最適減衰'],
    explanation: (
      <p>
        質量比 <MathTex tex="\mu = m_2/m_1" /> は許容される範囲で任意に設定する（通常はあまり大きくしたくない）。
        <MathTex tex="\zeta = 0" /> では反共振点で振幅 0 になる一方、その両側の2つの共振ピークが無限大に発散する。
        <MathTex tex="\zeta = \infty" /> では主系と付加系が一体化した1自由度系（質量{' '}
        <MathTex tex="m_1+m_2" />）になる。
      </p>
    ),
    sourceRef: '講義 第14回 補足資料 p.2〜3',
  },

  // =========================================================================
  // Section B: 基礎計算（calculation：7問）
  // =========================================================================
  {
    id: 'g7-10',
    code: '[7-10]',
    unitTag: 'モデル化',
    itemKind: 'calculation',
    question: (
      <span>
        床の上を滑らずに転がる均質な円柱（質量 <MathTex tex="m" />、半径 <MathTex tex="r" />
        、重心周りの慣性モーメント <MathTex tex="I_G = \frac{1}{2}mr^2" />）の、中心の水平変位{' '}
        <MathTex tex="x" /> に関する等価質量 <MathTex tex="m_{\text{eq}}" /> を求めよ。
      </span>
    ),
    answer: <MathTex display tex="m_{\text{eq}} = \frac{3}{2}m" />,
    keywords: ['等価質量 3m/2', '並進+回転エネルギ', '滑らない条件 x = rθ'],
    explanation: (
      <div className="space-y-1">
        <p>
          滑らない拘束条件より <MathTex tex="|\dot{x}| = r|\dot{\theta}|" />。系の運動エネルギ{' '}
          <MathTex tex="T" /> は、
        </p>
        <MathTex
          display
          tex="T = \frac{1}{2}m\dot{x}^2 + \frac{1}{2}\!\left(\frac{1}{2}mr^2\right)\!\left(\frac{\dot{x}}{r}\right)^2 = \frac{1}{2}\!\left(\frac{3}{2}m\right)\dot{x}^2"
        />
        <p>
          したがって、並進 <MathTex tex="m" /> と回転寄与 <MathTex tex="m/2" /> を合わせた{' '}
          <MathTex tex="m_{\text{eq}} = 3m/2" /> となる。
        </p>
      </div>
    ),
    sourceRef: '中間問題集 問1-4・問2-2・問2-8／講義 第2回 補足資料 p.5〜6',
  },
  {
    id: 'g7-11',
    code: '[7-11]',
    unitTag: '1自由度自由',
    itemKind: 'calculation',
    question: (
      <span>
        不減衰1自由度系 <MathTex tex="m\ddot{x} + kx = 0" /> の不減衰固有角振動数{' '}
        <MathTex tex="\omega_n" />、固有振動数 <MathTex tex="f_n" />、固有周期 <MathTex tex="T_n" />{' '}
        の公式と単位を答えよ。
      </span>
    ),
    answer: (
      <MathTex
        display
        tex="\omega_n = \sqrt{\frac{k}{m}}\ [\mathrm{rad/s}], \quad f_n = \frac{\omega_n}{2\pi} = \frac{1}{2\pi}\sqrt{\frac{k}{m}}\ [\mathrm{Hz}], \quad T_n = \frac{2\pi}{\omega_n} = 2\pi\sqrt{\frac{m}{k}}\ [\mathrm{s}]"
      />
    ),
    keywords: ['ωn = √(k/m)', 'rad/s', 'fn = ωn/(2π) [Hz]', 'Tn = 2π√(m/k) [s]'],
    explanation: (
      <p>
        <MathTex tex="\omega_n" /> の単位は <MathTex tex="\mathrm{rad/s}" /> であり、
        <MathTex tex="\mathrm{Hz}" />（1秒あたりの回数）と混同しないこと。
        等価質量 <MathTex tex="m_{\text{eq}}" />・等価剛性 <MathTex tex="k_{\text{eq}}" /> を持つ系では{' '}
        <MathTex tex="\omega_n = \sqrt{k_{\text{eq}}/m_{\text{eq}}}" /> とする。
      </p>
    ),
    sourceRef: '講義 第5回 補足資料 p.3, p.5／中間問題集 問2-1〜問2-6',
  },
  {
    id: 'g7-12',
    code: '[7-12]',
    unitTag: '1自由度自由',
    itemKind: 'calculation',
    question: (
      <span>
        減衰1自由度系 <MathTex tex="m\ddot{x} + c\dot{x} + kx = 0" /> における減衰比{' '}
        <MathTex tex="\zeta" /> と減衰固有角振動数 <MathTex tex="\omega_d" />（
        <MathTex tex="0 < \zeta < 1" />）の公式を答えよ。
      </span>
    ),
    answer: (
      <MathTex
        display
        tex="\zeta = \frac{c}{2\sqrt{mk}} = \frac{c}{2m\omega_n}\ \text{（無次元）}, \qquad \omega_d = \omega_n\sqrt{1-\zeta^2} = \sqrt{\frac{k}{m} - \left(\frac{c}{2m}\right)^2}\ [\mathrm{rad/s}]"
      />
    ),
    keywords: ['ζ = c / (2√(mk))', 'ωd = ωn√(1-ζ²)', '臨界減衰係数 2√(mk)', 'ωd < ωn'],
    explanation: (
      <p>
        臨界減衰係数 <MathTex tex="c_c = 2\sqrt{mk}" /> に対する実際の減衰係数{' '}
        <MathTex tex="c" /> の比が <MathTex tex="\zeta" />。
        必ず <MathTex tex="\omega_d < \omega_n" />（<MathTex tex="0 < \zeta < 1" />）となり、
        <MathTex tex="c" /> が増えるほど振動の角振動数は小さくなる。
        単位は <MathTex tex="\omega_d\ [\mathrm{rad/s}]" /> に注意（問題集解答 問2-7 の{' '}
        <MathTex tex="\mathrm{Hz}" /> 表記は誤植）。
      </p>
    ),
    sourceRef: '講義 第5回 補足資料 p.3／中間問題集 問2-7・問2-8・問2-14',
  },
  {
    id: 'g7-13',
    code: '[7-13]',
    unitTag: '1自由度強制',
    itemKind: 'calculation',
    question: (
      <span>
        減衰調和外力振動で振幅倍率 <MathTex tex="|x_f|/x_{st}" /> が最大（共振ピーク）となる角振動数{' '}
        <MathTex tex="\omega_{\text{peak}}" />、最大振幅倍率、およびピークが存在する{' '}
        <MathTex tex="\zeta" /> の条件を求めよ。
      </span>
    ),
    answer: (
      <div className="space-y-2">
        <MathTex
          display
          tex="\omega_{\text{peak}} = \omega_n\sqrt{1 - 2\zeta^2}, \qquad \left|\frac{x_f}{x_{st}}\right|_{\max} = \frac{1}{2\zeta\sqrt{1-\zeta^2}}"
        />
        <p className="text-sm text-slate-700">
          ピークが存在する条件：<MathTex tex="0 \le \zeta < \dfrac{1}{\sqrt{2}}" />（
          <MathTex tex="\approx 0.707" />）。
        </p>
      </div>
    ),
    keywords: ['ωn√(1-2ζ²)', '1/(2ζ√(1-ζ²))', 'ζ < 1/√2', 'ωpeak < ωd < ωn'],
    explanation: (
      <p>
        分母の根号内 <MathTex tex="f(\eta) = (1-\eta^2)^2 + (2\zeta\eta)^2" /> を{' '}
        <MathTex tex="\eta^2" /> で平方完成すると最小値点が{' '}
        <MathTex tex="\eta_{\text{peak}}^2 = 1 - 2\zeta^2" /> と求まる。
        3つの角振動数の大小関係は{' '}
        <MathTex tex="\omega_{\text{peak}} = \omega_n\sqrt{1-2\zeta^2} < \omega_d = \omega_n\sqrt{1-\zeta^2} < \omega_n" />。
        <MathTex tex="\zeta \ge 1/\sqrt{2}" /> では極大を持たず単調減少する。
      </p>
    ),
    sourceRef: '中間問題集 問3-4・問3-7／同解答 p.13〜14, p.16',
  },
  {
    id: 'g7-14',
    code: '[7-14]',
    unitTag: '1自由度強制',
    itemKind: 'calculation',
    question: (
      <span>
        静止している質量 <MathTex tex="m" /> の1自由度系に、時刻 <MathTex tex="t=0" />{' '}
        で極めて短時間に大きさ <MathTex tex="D" />（<MathTex tex="[\mathrm{N\cdot s}]" />
        ）の力積が加わった直後の初期条件と、減衰振動（<MathTex tex="0 < \zeta < 1" />）の変位応答{' '}
        <MathTex tex="x(t)" /> を答えよ。
      </span>
    ),
    answer: (
      <div className="space-y-2">
        <p>
          <strong>初期条件（力積が <MathTex tex="x" /> 正向きの場合）：</strong>
          <MathTex tex="\quad x(0) = 0, \qquad \dot{x}(0) = \dfrac{D}{m}" />
        </p>
        <MathTex
          display
          tex="x(t) = \frac{D}{m\omega_d} e^{-\zeta\omega_n t} \sin\omega_d t \qquad \left(\text{不減衰なら}\ x(t) = \frac{D}{m\omega_n}\sin\omega_n t\right)"
        />
      </div>
    ),
    keywords: ['x(0) = 0', 'ẋ(0) = D/m', 'D/(mωd) e^(-ζωnt) sin(ωdt)', '運動量と力積'],
    explanation: (
      <p>
        運動量変化 <MathTex tex="m\dot{x}(0) - 0 = \pm D" /> より初期速度が決まり、座標軸と力積の向きが逆なら{' '}
        <MathTex tex="\dot{x}(0) = -D/m" />（符号注意：問4-1・問4-2参照）。
        <strong>記号注意：</strong>
        ここでの <MathTex tex="D" /> は<strong>力積</strong>であり、ラグランジュ方程式の散逸エネルギ{' '}
        <MathTex tex="D" /> とは別物。
      </p>
    ),
    sourceRef: '期末試験参考資料（事前公開版）p.1／中間問題集 問4-1・問4-2／同解答 p.17〜18',
  },
  {
    id: 'g7-15',
    code: '[7-15]',
    unitTag: '回転体',
    itemKind: 'calculation',
    question: (
      <span>
        質量無視できる回転軸に単一円板（質量 <MathTex tex="M" />）を取り付けたところ、無回転時に重力{' '}
        <MathTex tex="Mg" /> による軸の静たわみが <MathTex tex="\delta_{\text{st}}" />（講義表記{' '}
        <MathTex tex="\delta" />）であった。この回転軸の危険速度 <MathTex tex="\omega_n" /> を求めよ。
      </span>
    ),
    answer: (
      <MathTex
        display
        tex="\omega_n = \sqrt{\frac{g}{\delta}}\ [\mathrm{rad/s}] \qquad \left(\text{回転数換算：}\ N = \frac{60}{2\pi}\omega_n = \frac{30}{\pi}\sqrt{\frac{g}{\delta}}\ [\mathrm{rpm}]\right)"
      />
    ),
    keywords: ['k = Mg/δ', 'ωn = √(g/δ)', '質量Mが消える', '静たわみδ [m]'],
    explanation: (
      <p>
        静的なつり合い <MathTex tex="k\delta = Mg" /> より剛性 <MathTex tex="k = Mg/\delta" /> を{' '}
        <MathTex tex="\omega_n = \sqrt{k/M}" /> に代入すると、質量 <MathTex tex="M" /> が約分される。
        計算時は静たわみ <MathTex tex="\delta" /> の単位を必ず <strong><MathTex tex="\mathrm{mm}" /> から <MathTex tex="\mathrm{m}" /></strong> に直すこと（例：問2-3では{' '}
        <MathTex tex="0.49\ \mathrm{mm} = 4.9\times 10^{-4}\ \mathrm{m}" />）。
        また、ここでの <MathTex tex="\delta" /> は対数減衰率ではなく<strong>静たわみ</strong>。
      </p>
    ),
    sourceRef: '講義 第9回 補足資料2 p.6／期末問題集 問2-1〜問2-3',
  },
  {
    id: 'g7-16',
    code: '[7-16]',
    unitTag: '動吸振器',
    itemKind: 'calculation',
    question: (
      <span>
        質量比 <MathTex tex="\mu \equiv m_2/m_1" />、主系固有角振動数{' '}
        <MathTex tex="\nu_1 \equiv \sqrt{k_1/m_1}" />、付加系固有角振動数{' '}
        <MathTex tex="\nu_2 \equiv \sqrt{k_2/m_2}" /> としたとき、定点理論による最適同調条件と最適減衰条件の公式を答えよ。
      </span>
    ),
    answer: (
      <div className="space-y-2">
        <p className="text-sm font-semibold text-slate-700">最適同調条件：</p>
        <MathTex
          display
          tex="\frac{\nu_2}{\nu_1} = \frac{1}{1+\mu} \quad\Longleftrightarrow\quad \nu_2 = \frac{1}{1+\mu}\nu_1"
        />
        <p className="text-sm font-semibold text-slate-700">最適減衰条件：</p>
        <MathTex
          display
          tex="\zeta_{\text{opt}} = \frac{c_{\text{opt}}}{2 m_2 \nu_1} = \sqrt{\frac{3\mu}{8(1+\mu)^3}}"
        />
      </div>
    ),
    keywords: ['ν2/ν1 = 1/(1+μ)', 'ζopt = copt/(2m2ν1)', '√(3μ/(8(1+μ)³))', '分母はν1'],
    explanation: (
      <p>
        <strong>超重要チェック：</strong>
        講義・事前配布資料での <MathTex tex="\zeta_{\text{opt}}" /> の定義は分母が{' '}
        <MathTex tex="2m_2\nu_2" /> ではなく <strong><MathTex tex="2m_2\nu_1" /></strong> である（問6-1 解答 p.28 でも{' '}
        <MathTex tex="c_{\text{opt}} = 2m_2\nu_1\zeta_{\text{opt}}" /> で計算）。
        また、最適ばね定数は <MathTex tex="k_2 = m_2\nu_2^2" /> から求める。
      </p>
    ),
    sourceRef: '講義 第14回 補足資料 p.3／期末試験参考資料（事前公開版）p.2／期末問題集 問6-1',
  },

  // =========================================================================
  // Section C: 参考資料・分類確認（table：5問）
  // =========================================================================
  {
    id: 'g7-17',
    code: '[7-17]',
    unitTag: '1自由度強制',
    itemKind: 'table',
    question:
      '試験の事前配布資料に掲載されている「微分方程式の形と解の仮定」6パターン（中間4種＋期末追加2種）を整理せよ。',
    answer: (
      <div className="overflow-x-auto -mx-1 px-1">
        <table className="w-full text-xs sm:text-sm border-collapse min-w-[460px]">
          <thead>
            <tr className="bg-slate-100 text-slate-800 border-b border-slate-300">
              <th className="text-left px-2.5 py-2 font-bold">区分</th>
              <th className="text-left px-2.5 py-2 font-bold">微分方程式の形</th>
              <th className="text-left px-2.5 py-2 font-bold">仮定する解</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="px-2.5 py-2 whitespace-nowrap font-semibold text-slate-700">中間・期末</td>
              <td className="px-2.5 py-2"><MathTex tex="A\ddot{x} + Bx = 0" /></td>
              <td className="px-2.5 py-2"><MathTex tex="x = a\cos\lambda t" /> または <MathTex tex="x = b\sin\lambda t" /></td>
            </tr>
            <tr>
              <td className="px-2.5 py-2 whitespace-nowrap font-semibold text-slate-700">中間・期末</td>
              <td className="px-2.5 py-2"><MathTex tex="A\ddot{x} + B\dot{x} + Cx = 0" /></td>
              <td className="px-2.5 py-2"><MathTex tex="x = ae^{\lambda t}" /></td>
            </tr>
            <tr>
              <td className="px-2.5 py-2 whitespace-nowrap font-semibold text-slate-700">中間・期末</td>
              <td className="px-2.5 py-2"><MathTex tex="A\ddot{x} + Bx = C\cos\omega t" /></td>
              <td className="px-2.5 py-2"><MathTex tex="x_f = X\cos\omega t" /></td>
            </tr>
            <tr>
              <td className="px-2.5 py-2 whitespace-nowrap font-semibold text-slate-700">中間・期末</td>
              <td className="px-2.5 py-2"><MathTex tex="A\ddot{x} + B\dot{x} + Cx = D\cos\omega t" /></td>
              <td className="px-2.5 py-2"><MathTex tex="x_f = X_1\cos\omega t + X_2\sin\omega t" /></td>
            </tr>
            <tr className="bg-purple-50/40">
              <td className="px-2.5 py-2 whitespace-nowrap font-semibold text-purple-800">期末追加</td>
              <td className="px-2.5 py-2">
                <MathTex tex="A\begin{bmatrix}\ddot{x}_1\\\ddot{x}_2\end{bmatrix} + B\begin{bmatrix}x_1\\x_2\end{bmatrix} = \begin{bmatrix}0\\0\end{bmatrix}" />
              </td>
              <td className="px-2.5 py-2">
                <MathTex tex="\begin{cases}x_1(t) = X_1\sin(\lambda t + \phi)\\x_2(t) = X_2\sin(\lambda t + \phi)\end{cases}" />
              </td>
            </tr>
            <tr className="bg-purple-50/40">
              <td className="px-2.5 py-2 whitespace-nowrap font-semibold text-purple-800">期末追加</td>
              <td className="px-2.5 py-2">
                <MathTex tex="A\begin{bmatrix}\ddot{x}_1\\\ddot{x}_2\end{bmatrix} + B\begin{bmatrix}x_1\\x_2\end{bmatrix} = \mathbf{F}_0\cos\omega t" />
              </td>
              <td className="px-2.5 py-2">
                <MathTex tex="\begin{bmatrix}x_1\\x_2\end{bmatrix} = \begin{bmatrix}X_1\\X_2\end{bmatrix}\cos\omega t" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
    keywords: ['解の仮定6パターン', '減衰あり強制はcos+sin', '不減衰強制はcosのみ', '順不同で配布'],
    explanation: (
      <p>
        試験当日の配布資料では<strong>式の記載順序が変わる</strong>と注意書きがある。
        減衰がある強制振動だけ <MathTex tex="\cos\omega t" /> と <MathTex tex="\sin\omega t" />{' '}
        の両方を仮定する点、外力が <MathTex tex="\sin\omega t" /> なら対応させて仮定する点に注意。
        （この表の係数 <MathTex tex="A,B,C,D" /> は微分方程式の定数係数。）
      </p>
    ),
    sourceRef: '中間試験参考資料（事前版）p.1／期末試験参考資料（事前公開版）p.1',
  },
  {
    id: 'g7-18',
    code: '[7-18]',
    unitTag: '1自由度自由',
    itemKind: 'table',
    question: (
      <span>
        事前配布資料では順不同に載っている減衰1自由度自由振動の一般解を、減衰比{' '}
        <MathTex tex="\zeta" /> の値ごとに分類して示せ。
      </span>
    ),
    answer: (
      <div className="overflow-x-auto -mx-1 px-1">
        <table className="w-full text-xs sm:text-sm border-collapse min-w-[440px]">
          <thead>
            <tr className="bg-slate-100 text-slate-800 border-b border-slate-300">
              <th className="text-left px-2.5 py-2 font-bold">条件・名称</th>
              <th className="text-left px-2.5 py-2 font-bold">一般解</th>
              <th className="text-left px-2.5 py-2 font-bold">備考</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="px-2.5 py-2 whitespace-nowrap font-semibold">
                <MathTex tex="\zeta > 1" /> 過減衰
              </td>
              <td className="px-2.5 py-2">
                <MathTex tex="x = Ae^{\lambda_1 t} + Be^{\lambda_2 t}" />
              </td>
              <td className="px-2.5 py-2 text-slate-600">
                <MathTex tex="\lambda_{1,2} = \frac{-c \pm \sqrt{c^2-4mk}}{2m}" />（相異なる2実根）
              </td>
            </tr>
            <tr>
              <td className="px-2.5 py-2 whitespace-nowrap font-semibold">
                <MathTex tex="\zeta = 1" /> 臨界減衰
              </td>
              <td className="px-2.5 py-2">
                <MathTex tex="x = (A + Bt)e^{-\omega_n\zeta t}" />
              </td>
              <td className="px-2.5 py-2 text-slate-600">
                重根 <MathTex tex="\lambda = -\omega_n" />（<MathTex tex="= -c/(2m)" />）
              </td>
            </tr>
            <tr>
              <td className="px-2.5 py-2 whitespace-nowrap font-semibold">
                <MathTex tex="0 < \zeta < 1" /> 減衰振動
              </td>
              <td className="px-2.5 py-2">
                <MathTex tex="x = e^{-\zeta\omega_n t}\{a\cos\omega_d t + b\sin\omega_d t\}" />
              </td>
              <td className="px-2.5 py-2 text-slate-600">
                <MathTex tex="Ze^{-\zeta\omega_n t}\sin(\omega_d t + \phi)" /> とも書ける
              </td>
            </tr>
            <tr className="bg-slate-50/60">
              <td className="px-2.5 py-2 whitespace-nowrap font-semibold">
                <MathTex tex="\zeta = 0" /> 不減衰
              </td>
              <td className="px-2.5 py-2">
                <MathTex tex="x = a\cos\omega_n t + b\sin\omega_n t" />
              </td>
              <td className="px-2.5 py-2 text-slate-600">単振動</td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
    keywords: ['過減衰 Ae^(λ1t)+Be^(λ2t)', '臨界減衰 (A+Bt)e^(-ωnζt)', '減衰振動 cos/sin', 'まずζを計算'],
    explanation: (
      <p>
        自由振動問題では最初に必ず <MathTex tex="\zeta = c/(2\sqrt{mk})" />{' '}
        を計算し、3つのケースのいずれに該当するかを判定してから一般解を選ぶ。
        任意定数 <MathTex tex="A, B" />（または <MathTex tex="a, b" />）は初期変位{' '}
        <MathTex tex="x(0)" /> と初期速度 <MathTex tex="\dot{x}(0)" /> から決める。
      </p>
    ),
    sourceRef: '講義 第5回 補足資料 p.3〜4／中間・期末試験参考資料（事前版）p.1',
  },
  {
    id: 'g7-19',
    code: '[7-19]',
    unitTag: 'モデル化',
    itemKind: 'table',
    question:
      '運動方程式・ラグランジュの式で頻出する「質点」「均質な円板・円柱」「均質な細い棒」の慣性モーメントの基準値を整理せよ。',
    answer: (
      <div className="overflow-x-auto -mx-1 px-1">
        <table className="w-full text-xs sm:text-sm border-collapse min-w-[430px]">
          <thead>
            <tr className="bg-slate-100 text-slate-800 border-b border-slate-300">
              <th className="text-left px-2.5 py-2 font-bold">物体</th>
              <th className="text-left px-2.5 py-2 font-bold">回転軸の位置</th>
              <th className="text-left px-2.5 py-2 font-bold">慣性モーメント</th>
              <th className="text-left px-2.5 py-2 font-bold">出典区分</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="px-2.5 py-2 font-semibold">質点（質量 <MathTex tex="m" />）</td>
              <td className="px-2.5 py-2">距離 <MathTex tex="l" /> の軸</td>
              <td className="px-2.5 py-2"><MathTex tex="I = ml^2" /></td>
              <td className="px-2.5 py-2 text-slate-600">問2-16 明記</td>
            </tr>
            <tr>
              <td className="px-2.5 py-2 font-semibold">
                均質な円板・円柱（質量 <MathTex tex="m" />、半径 <MathTex tex="r" />）
              </td>
              <td className="px-2.5 py-2">重心（中心）軸</td>
              <td className="px-2.5 py-2"><MathTex tex="I_G = \dfrac{1}{2}mr^2" /></td>
              <td className="px-2.5 py-2 text-slate-600">問1-4〜1-7 等</td>
            </tr>
            <tr>
              <td className="px-2.5 py-2 font-semibold">
                均質な細い棒（質量 <MathTex tex="m" />、長さ <MathTex tex="L" />）
              </td>
              <td className="px-2.5 py-2">端点軸</td>
              <td className="px-2.5 py-2"><MathTex tex="I_O = \dfrac{1}{3}mL^2" /></td>
              <td className="px-2.5 py-2 text-slate-600">問2-15 明記</td>
            </tr>
            <tr className="bg-slate-50/60">
              <td className="px-2.5 py-2 font-semibold">
                均質な細い棒（質量 <MathTex tex="m" />、長さ <MathTex tex="L" />）
              </td>
              <td className="px-2.5 py-2">重心（中央）軸</td>
              <td className="px-2.5 py-2"><MathTex tex="I_G = \dfrac{1}{12}mL^2" /></td>
              <td className="px-2.5 py-2 text-slate-600">補足（一般参考）</td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
    keywords: ['質点 ml²', '円板/円柱 mr²/2', '棒（端点） mL²/3', '棒（重心） mL²/12', '平行軸の定理'],
    explanation: (
      <p>
        問題集では <MathTex tex="I" /> や <MathTex tex="J" /> の文字が併用されるが意味は同じ慣性モーメント。
        重心軸から距離 <MathTex tex="d" /> 離れた平行軸周りの値は平行軸の定理{' '}
        <MathTex tex="I = I_G + md^2" />（例：棒の端点は{' '}
        <MathTex tex="\frac{1}{12}mL^2 + m(L/2)^2 = \frac{1}{3}mL^2" />）。
      </p>
    ),
    sourceRef: '中間問題集 問1-4〜1-7・問2-15・問2-16／期末問題集 問3-3・問3-11',
  },
  {
    id: 'g7-20',
    code: '[7-20]',
    unitTag: '回転体',
    itemKind: 'table',
    question:
      '1本の回転軸に複数の円板（N個）を取り付けた場合の危険速度 Ω を求める2つの計算法「ダンカレーの実験公式」と「レーリーの方法」を比較せよ。',
    answer: (
      <div className="overflow-x-auto -mx-1 px-1">
        <table className="w-full text-xs sm:text-sm border-collapse min-w-[460px]">
          <thead>
            <tr className="bg-slate-100 text-slate-800 border-b border-slate-300">
              <th className="text-left px-2.5 py-2 font-bold">方法</th>
              <th className="text-left px-2.5 py-2 font-bold">公式</th>
              <th className="text-left px-2.5 py-2 font-bold">記号の意味・特徴</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="px-2.5 py-2 font-semibold whitespace-nowrap">
                ① ダンカレーの実験公式
              </td>
              <td className="px-2.5 py-2">
                <MathTex tex="\dfrac{1}{\Omega^2} = \dfrac{1}{\omega_0^2} + \dfrac{1}{\omega_1^2} + \cdots + \dfrac{1}{\omega_N^2}" />
              </td>
              <td className="px-2.5 py-2 text-slate-600">
                <MathTex tex="\omega_0" />：軸のみ時の危険速度、
                <MathTex tex="\omega_i" />：軸に円板 <MathTex tex="i" /> のみを付けた時の危険速度。
                誤差 3〜4% の範囲で求まる。
              </td>
            </tr>
            <tr>
              <td className="px-2.5 py-2 font-semibold whitespace-nowrap">
                ② レーリーの方法（エネルギ法）
              </td>
              <td className="px-2.5 py-2">
                <MathTex tex="\Omega = \sqrt{\dfrac{g \sum_{i=1}^{N} M_i y_i}{\sum_{i=1}^{N} M_i y_i^2}}" />
              </td>
              <td className="px-2.5 py-2 text-slate-600">
                回転時のたわみ形状を重力による静たわみ <MathTex tex="y_1, \dots, y_N" />{' '}
                と近似し、<MathTex tex="T_{\max} = U_{\max}" /> から導出。
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
    keywords: ['1/Ω² = 1/ω0² + 1/ω1² + …', '誤差3〜4%', 'レーリーの方法', 'Tmax = Umax', '静たわみ yi'],
    explanation: (
      <p>
        事前配布資料にはダンカレーの実験公式のみが掲載されている。
        レーリーの方法では <MathTex tex="y_i" />（円板 <MathTex tex="i" /> 位置での重力によるたわみ量）は実測または材料力学で求める。
      </p>
    ),
    sourceRef: '講義 第9回 補足資料2 p.7〜11／期末試験参考資料（事前公開版）p.2',
  },
  {
    id: 'g7-21',
    code: '[7-21]',
    unitTag: '2自由度',
    itemKind: 'table',
    question:
      '2自由度系における「自由振動の一般解」「固有モードの直交性」「強制振動の反共振条件」を整理せよ。',
    answer: (
      <div className="overflow-x-auto -mx-1 px-1">
        <table className="w-full text-xs sm:text-sm border-collapse min-w-[460px]">
          <thead>
            <tr className="bg-slate-100 text-slate-800 border-b border-slate-300">
              <th className="text-left px-2.5 py-2 font-bold">項目</th>
              <th className="text-left px-2.5 py-2 font-bold">基本式</th>
              <th className="text-left px-2.5 py-2 font-bold">確認ポイント</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="px-2.5 py-2 font-semibold whitespace-nowrap">自由振動の一般解</td>
              <td className="px-2.5 py-2">
                <MathTex tex="\begin{bmatrix}x_1\\x_2\end{bmatrix} = \alpha\begin{bmatrix}1\\r_1\end{bmatrix}\sin(\omega_1 t+\phi_1) + \beta\begin{bmatrix}1\\-r_2\end{bmatrix}\sin(\omega_2 t+\phi_2)" />
              </td>
              <td className="px-2.5 py-2 text-slate-600">
                1次・2次固有モードの重ね合わせ。<MathTex tex="\alpha, \beta, \phi_1, \phi_2" /> は初期条件で決まる。
              </td>
            </tr>
            <tr>
              <td className="px-2.5 py-2 font-semibold whitespace-nowrap">
                固有モードの直交性<span className="block text-[10px] font-normal text-slate-500">（補足・一般参考）</span>
              </td>
              <td className="px-2.5 py-2">
                <MathTex tex="\mathbf{u}_1^{\mathsf{T}}\mathbf{M}\mathbf{u}_2 = 0,\quad \mathbf{u}_1^{\mathsf{T}}\mathbf{K}\mathbf{u}_2 = 0" />
              </td>
              <td className="px-2.5 py-2 text-slate-600">
                <MathTex tex="\mathbf{M}, \mathbf{K}" /> が対称かつ <MathTex tex="\omega_1 \ne \omega_2" /> のとき成立。通常の内積 <MathTex tex="\mathbf{u}_1^{\mathsf{T}}\mathbf{u}_2" /> ではない。
              </td>
            </tr>
            <tr>
              <td className="px-2.5 py-2 font-semibold whitespace-nowrap">
                反共振条件<span className="block text-[10px] font-normal text-slate-500">（主系加振）</span>
              </td>
              <td className="px-2.5 py-2">
                <MathTex tex="\begin{bmatrix}x_1\\x_2\end{bmatrix} = \nu_1^2\nu_2^2\frac{P_0/k_1}{(\omega^2-\omega_1^2)(\omega^2-\omega_2^2)}\begin{bmatrix}1-(\omega/\nu_2)^2\\1\end{bmatrix}\cos\omega t" />
              </td>
              <td className="px-2.5 py-2 text-slate-600">
                <MathTex tex="\omega = \nu_2 = \sqrt{k_2/m_2}" /> のとき <MathTex tex="X_1 = 0" />（主系に反共振）。
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
    keywords: ['モード重ね合わせ', 'u1ᵀMu2 = 0', 'u1ᵀKu2 = 0', '反共振 ω = ν2', 'X1 = 0'],
    explanation: (
      <p>
        一般の2自由度強制振動 <MathTex tex="(\mathbf{K}-\omega^2\mathbf{M})\mathbf{X} = \mathbf{F}_0" /> では、
        振幅ベクトル <MathTex tex="\mathbf{X} = (\mathbf{K}-\omega^2\mathbf{M})^{-1}\mathbf{F}_0" />{' '}
        を求めて分子が 0 になる <MathTex tex="\omega" /> を反共振角振動数として特定する。
        なお、固有モードの直交性 <MathTex tex="\mathbf{u}_1^{\mathsf{T}}\mathbf{M}\mathbf{u}_2 = 0" />{' '}
        は事前配布資料には明記されていない一般性質（検算に有効）。
      </p>
    ),
    sourceRef: '期末試験参考資料（事前公開版）p.2／期末問題集 第4章・問5-1〜問5-10',
  },
];
