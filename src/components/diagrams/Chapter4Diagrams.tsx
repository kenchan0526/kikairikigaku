import React from 'react';
import { ScrollableSvgBox } from '../common/ScrollableSvgBox';
import { useProblemAnswerHidden } from '../../context/ProblemAnswerRevealContext';

/** 軸受記号（両端単純支持の蝶ネクタイ型三角形） */
const BearingIcon: React.FC<{ cx: number; cy: number; scale?: number }> = ({
  cx,
  cy,
  scale = 1,
}) => {
  const w = 8 * scale;
  const h = 11 * scale;
  return (
    <g
      fill="#ffffff"
      stroke="#1e293b"
      strokeWidth="1.7"
      strokeLinejoin="round"
    >
      <polygon points={`${cx},${cy} ${cx - w},${cy - h} ${cx + w},${cy - h}`} />
      <polygon points={`${cx},${cy} ${cx - w},${cy + h} ${cx + w},${cy + h}`} />
    </g>
  );
};

/** 水平コイルばね（回転軸の等価剛性表現用） */
function springPolyline(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  coils = 4,
  amp = 7
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const lead = len * 0.18;
  const pts: string[] = [
    `${x1.toFixed(1)},${y1.toFixed(1)}`,
    `${(x1 + ux * lead).toFixed(1)},${(y1 + uy * lead).toFixed(1)}`,
  ];
  const steps = coils * 2;
  for (let i = 1; i < steps; i += 1) {
    const t = lead + ((len - 2 * lead) * i) / steps;
    const s = i % 2 === 1 ? amp : -amp;
    pts.push(
      `${(x1 + ux * t + nx * s).toFixed(1)},${(y1 + uy * t + ny * s).toFixed(1)}`
    );
  }
  pts.push(
    `${(x2 - ux * lead).toFixed(1)},${(y2 - uy * lead).toFixed(1)}`,
    `${x2.toFixed(1)},${y2.toFixed(1)}`
  );
  return pts.join(' ');
}

/**
 * 問2-1〜2-3 共通の回転軸＋円板3D斜視図コンポーネント
 */
const RotorShaftDiscBase: React.FC<{
  ariaLabel: string;
  discLabel?: string;
  showWeightW?: boolean;
  weightCaption?: string;
  deflectionCaption?: string;
  extraNote?: string;
}> = ({
  ariaLabel,
  discLabel = 'C',
  showWeightW = false,
  weightCaption,
  deflectionCaption,
  extraNote,
}) => (
  <svg
    viewBox="0 0 420 200"
    className="w-full max-w-[420px] h-auto"
    role="img"
    aria-label={ariaLabel}
  >
    {/* 座標系 O' 付近 */}
    <g stroke="#475569" strokeWidth="1.5">
      <line x1="66" y1="138" x2="66" y2="96" markerEnd="url(#arrow)" />
      <line x1="66" y1="138" x2="104" y2="119" markerEnd="url(#arrow)" />
      <line x1="66" y1="138" x2="102" y2="154" markerEnd="url(#arrow)" />
    </g>
    <text x="61" y="90" fontSize="13" fontStyle="italic" fill="#334155">
      y
    </text>
    <text x="108" y="121" fontSize="13" fontStyle="italic" fill="#334155">
      x
    </text>
    <text x="106" y="162" fontSize="13" fontStyle="italic" fill="#334155">
      z
    </text>

    {/* 回転軸（奥側） */}
    <line
      x1="82"
      y1="56"
      x2="195"
      y2="102"
      stroke="#334155"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <line
      x1="82"
      y1="56"
      x2="195"
      y2="102"
      stroke="#cbd5e1"
      strokeWidth="2.5"
      strokeLinecap="round"
    />

    {/* 軸受 O'（左・奥） */}
    <g transform="translate(82,56)">
      <ellipse cx="0" cy="0" rx="10" ry="14" fill="#f1f5f9" stroke="#1e293b" strokeWidth="1.8" />
      <circle cx="0" cy="0" r="4" fill="#64748b" />
    </g>
    <text x="66" y="34" fontSize="13" fontWeight="700" fill="#1e293b">
      O′
    </text>

    {/* 円板 C（厚み表現：奥の楕円＋側面＋手前の楕円） */}
    <path
      d="M 183 45 A 34 54 0 0 1 205 45 L 222 52 A 34 54 0 0 1 200 159 L 183 152 Z"
      fill="#e2e8f0"
      stroke="#1e293b"
      strokeWidth="1.8"
    />
    <ellipse
      cx="198"
      cy="103"
      rx="33"
      ry="54"
      transform="rotate(-14 198 103)"
      fill="#f8fafc"
      stroke="#1e293b"
      strokeWidth="2"
    />
    <ellipse
      cx="198"
      cy="103"
      rx="26"
      ry="44"
      transform="rotate(-14 198 103)"
      fill="none"
      stroke="#cbd5e1"
      strokeWidth="1.2"
      strokeDasharray="3 3"
    />
    {/* 円板中心 S */}
    <circle cx="198" cy="103" r="4.5" fill="#1e3a8a" />
    <text x="176" y="109" fontSize="13" fontWeight="700" fill="#1e3a8a">
      S
    </text>
    <text x="150" y="148" fontSize="13" fontWeight="700" fill="#1e293b">
      {discLabel}
    </text>

    {/* 錘 W を描く場合 */}
    {showWeightW && (
      <g>
        <circle cx="216" cy="126" r="6" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.5" />
        <line x1="198" y1="103" x2="216" y2="126" stroke="#dc2626" strokeWidth="1.4" strokeDasharray="3 2" />
        <text x="226" y="131" fontSize="12" fontWeight="700" fill="#991b1b">
          {weightCaption ?? 'W (m)'}
        </text>
      </g>
    )}

    {/* 回転軸（手前側） */}
    <line
      x1="198"
      y1="103"
      x2="338"
      y2="160"
      stroke="#334155"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <line
      x1="198"
      y1="103"
      x2="338"
      y2="160"
      stroke="#cbd5e1"
      strokeWidth="2.5"
      strokeLinecap="round"
    />

    {/* 基準軸（たわみ前・一点鎖線） */}
    {deflectionCaption && (
      <>
        <line
          x1="82"
          y1="56"
          x2="338"
          y2="160"
          stroke="#94a3b8"
          strokeWidth="1.2"
          strokeDasharray="6 3"
        />
        <line
          x1="198"
          y1="103"
          x2="198"
          y2="122"
          stroke="#dc2626"
          strokeWidth="1.6"
          markerEnd="url(#arrow-red)"
        />
        <text x="206" y="176" fontSize="11.5" fontWeight="600" fill="#991b1b">
          {deflectionCaption}
        </text>
      </>
    )}

    {/* 軸受 O（右・手前） */}
    <g transform="translate(338,160)">
      <ellipse cx="0" cy="0" rx="10" ry="14" fill="#f1f5f9" stroke="#1e293b" strokeWidth="1.8" />
      <circle cx="0" cy="0" r="4" fill="#64748b" />
    </g>
    <text x="348" y="147" fontSize="13" fontWeight="700" fill="#1e293b">
      O
    </text>

    {/* 回転方向 ω */}
    <path
      d="M 284 121 A 11 19 0 0 1 278 153"
      fill="none"
      stroke="#059669"
      strokeWidth="1.8"
      markerEnd="url(#arrow-emerald)"
    />
    <text x="288" y="118" fontSize="13" fontStyle="italic" fontWeight="700" fill="#047857">
      ω
    </text>

    {extraNote && (
      <text x="210" y="24" fontSize="11.5" fill="#475569" textAnchor="middle">
        {extraNote}
      </text>
    )}
  </svg>
);

/** 問2-1 問題図 */
export const Diagram2_1: React.FC = () => (
  <RotorShaftDiscBase
    ariaLabel="図2-1：回転軸O-O'に取り付けた質量Mの円板Cと中心S"
    discLabel="C (M)"
    extraNote="偏心のない円板 C に錘 W を取り付けると中心 S が δ たわむ"
  />
);

/** 問2-1〜2-3 解答補足：円板面内の S・G・W の位置関係 */
export const DiagramDiscSGW: React.FC<{
  discLabel?: string;
  weightLabel?: string;
  distLabel?: string;
}> = ({ discLabel = 'C (M)', weightLabel = 'W (m)', distLabel = 'h' }) => (
  <svg
    viewBox="0 0 220 185"
    className="w-full max-w-[220px] h-auto"
    role="img"
    aria-label="円板中心S、重心G、錘Wの位置関係"
  >
    <circle cx="105" cy="95" r="70" fill="#f8fafc" stroke="#1e293b" strokeWidth="2" />
    <text x="48" y="148" fontSize="12" fontWeight="700" fill="#334155">
      {discLabel}
    </text>
    {/* S から W への直線 */}
    <line x1="105" y1="95" x2="152" y2="115" stroke="#475569" strokeWidth="1.6" />
    {/* 中心 S */}
    <circle cx="105" cy="95" r="4" fill="#1e3a8a" />
    <text x="86" y="96" fontSize="12.5" fontWeight="700" fill="#1e3a8a">
      S
    </text>
    {/* 重心 G */}
    <circle cx="122" cy="102" r="4" fill="#059669" />
    <text x="126" y="91" fontSize="12" fontWeight="700" fill="#047857">
      G
    </text>
    {/* 錘 W */}
    <circle cx="152" cy="115" r="7" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.8" />
    <text x="148" y="138" fontSize="11.5" fontWeight="700" fill="#991b1b">
      {weightLabel}
    </text>
    {/* r の寸法線 */}
    <line x1="105" y1="95" x2="112" y2="79" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
    <line x1="122" y1="102" x2="129" y2="86" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
    <line
      x1="111"
      y1="81"
      x2="128"
      y2="88"
      stroke="#059669"
      strokeWidth="1.4"
      markerStart="url(#dim-arrow)"
      markerEnd="url(#dim-arrow)"
    />
    <text x="122" y="74" fontSize="11.5" fontStyle="italic" fontWeight="700" fill="#047857">
      r
    </text>
    {/* h の寸法線 */}
    <line x1="105" y1="95" x2="96" y2="117" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
    <line x1="152" y1="115" x2="143" y2="137" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
    <line
      x1="97"
      y1="115"
      x2="144"
      y2="135"
      stroke="#475569"
      strokeWidth="1.3"
      markerStart="url(#dim-arrow)"
      markerEnd="url(#dim-arrow)"
    />
    <text x="114" y="140" fontSize="11.5" fontStyle="italic" fontWeight="700" fill="#334155">
      {distLabel}
    </text>
    <text x="110" y="177" fontSize="11" fill="#475569" textAnchor="middle">
      M·r = m·({distLabel} − r)
    </text>
  </svg>
);

/** 問2-2 問題図 */
export const Diagram2_2: React.FC = () => (
  <RotorShaftDiscBase
    ariaLabel="図2-2：回転軸O-O'に取り付けた質量Mの円板C（重力たわみδ）"
    discLabel="C (M)"
    extraNote="円板の重力で軸が δ たわんだ後、中心 S から距離 d に質量 m のおもりを付加"
  />
);

/** 問2-3 問題図 */
export const Diagram2_3: React.FC = () => (
  <RotorShaftDiscBase
    ariaLabel="図2-3：質量2.0kgの円板Cで0.49mmたわむ回転軸O-O'"
    discLabel="C (2.0 kg)"
    extraNote="M = 2.0 kg, δ = 0.49 mm, おもり m = 0.040 kg (h = 0.1 m)"
  />
);

/**
 * 問2-4 問題図：(a) 3D斜視図 + (b) 軸方向から見た図（R, r, φ, ωt, K, A, B, G, S, O）
 */
export const Diagram2_4: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[560px]">
    <svg
      viewBox="0 0 640 245"
      className="w-full max-w-[640px] h-auto"
      role="img"
      aria-label="図2-4：偏心円板と2つの対称なおもりA・Bによるつり合いモデル"
    >
      {/* (a) 3D斜視図 */}
      <g transform="translate(-10, 14)">
        <g stroke="#475569" strokeWidth="1.4">
          <line x1="60" y1="150" x2="60" y2="112" markerEnd="url(#arrow)" />
          <line x1="60" y1="150" x2="94" y2="133" markerEnd="url(#arrow)" />
          <line x1="60" y1="150" x2="92" y2="165" markerEnd="url(#arrow)" />
        </g>
        <text x="55" y="106" fontSize="12" fontStyle="italic" fill="#334155">y</text>
        <text x="97" y="135" fontSize="12" fontStyle="italic" fill="#334155">x</text>
        <text x="95" y="172" fontSize="12" fontStyle="italic" fill="#334155">z</text>

        <line x1="74" y1="54" x2="178" y2="96" stroke="#334155" strokeWidth="5" />
        <line x1="74" y1="54" x2="178" y2="96" stroke="#cbd5e1" strokeWidth="2" />
        <g transform="translate(74,54)">
          <ellipse cx="0" cy="0" rx="9" ry="12" fill="#f1f5f9" stroke="#1e293b" strokeWidth="1.7" />
          <circle cx="0" cy="0" r="3.5" fill="#64748b" />
        </g>
        <text x="58" y="34" fontSize="12.5" fontWeight="700" fill="#1e293b">O′</text>

        <ellipse
          cx="176"
          cy="97"
          rx="28"
          ry="46"
          transform="rotate(-14 176 97)"
          fill="#f8fafc"
          stroke="#1e293b"
          strokeWidth="1.9"
        />
        <circle cx="176" cy="97" r="4" fill="#1e3a8a" />
        <text x="158" y="114" fontSize="12" fontWeight="700" fill="#1e3a8a">S</text>
        <circle cx="191" cy="76" r="4" fill="#059669" />
        <text x="197" y="75" fontSize="12" fontWeight="700" fill="#047857">G</text>

        <line x1="176" y1="97" x2="296" y2="146" stroke="#334155" strokeWidth="5" />
        <line x1="176" y1="97" x2="296" y2="146" stroke="#cbd5e1" strokeWidth="2" />
        <g transform="translate(296,146)">
          <ellipse cx="0" cy="0" rx="9" ry="12" fill="#f1f5f9" stroke="#1e293b" strokeWidth="1.7" />
          <circle cx="0" cy="0" r="3.5" fill="#64748b" />
        </g>
        <text x="298" y="129" fontSize="12.5" fontWeight="700" fill="#1e293b">O</text>
        <text x="172" y="210" fontSize="12.5" fontWeight="700" fill="#334155" textAnchor="middle">
          (a) 全体構成
        </text>
      </g>

      {/* 区切り線 */}
      <line x1="330" y1="20" x2="330" y2="225" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* (b) 軸方向平面図 */}
      <g transform="translate(345, 8)">
        {/* 座標軸 */}
        <line x1="42" y1="196" x2="42" y2="14" stroke="#1e293b" strokeWidth="1.8" markerEnd="url(#arrow)" />
        <line x1="42" y1="196" x2="270" y2="196" stroke="#1e293b" strokeWidth="1.8" markerEnd="url(#arrow)" />
        <text x="28" y="20" fontSize="13" fontStyle="italic" fontWeight="700" fill="#1e293b">y</text>
        <text x="274" y="200" fontSize="13" fontStyle="italic" fontWeight="700" fill="#1e293b">x</text>
        <text x="26" y="208" fontSize="12.5" fontWeight="700" fill="#1e293b">O</text>

        {/* 軸剛性ばね K（O → S） */}
        <polyline
          points={springPolyline(42, 196, 152, 114, 4, 8)}
          fill="none"
          stroke="#1e293b"
          strokeWidth="1.8"
        />
        <text x="86" y="182" fontSize="13" fontStyle="italic" fontWeight="700" fill="#1e293b">
          K
        </text>

        {/* 円板 */}
        <circle cx="152" cy="114" r="78" fill="#f8fafc" fillOpacity="0.7" stroke="#1e293b" strokeWidth="2" />

        {/* S からの水平基準線 */}
        <line x1="152" y1="114" x2="246" y2="114" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />

        {/* SG（角度 ωt = 35°） */}
        <line x1="152" y1="114" x2="196" y2="83" stroke="#059669" strokeWidth="2" />
        {/* SA（角度 ωt + φ = 105°） */}
        <line x1="152" y1="114" x2="139" y2="66" stroke="#dc2626" strokeWidth="1.8" />
        {/* SB（角度 ωt - φ = -35°） */}
        <line x1="152" y1="114" x2="193" y2="143" stroke="#dc2626" strokeWidth="1.8" />

        {/* 角度弧 ωt */}
        <path d="M 180 114 A 28 28 0 0 0 175 98" fill="none" stroke="#1e293b" strokeWidth="1.3" />
        <text x="184" y="108" fontSize="11.5" fontStyle="italic" fill="#1e293b">ωt</text>

        {/* 角度弧 φ（上・下） */}
        <path d="M 169 102 A 21 21 0 0 0 147 94" fill="none" stroke="#dc2626" strokeWidth="1.2" />
        <text x="155" y="88" fontSize="11.5" fontStyle="italic" fill="#991b1b">φ</text>
        <path d="M 171 101 A 23 23 0 0 1 171 127" fill="none" stroke="#dc2626" strokeWidth="1.2" />
        <text x="176" y="128" fontSize="11.5" fontStyle="italic" fill="#991b1b">φ</text>

        {/* 点 S, G, A, B */}
        <circle cx="152" cy="114" r="4" fill="#1e3a8a" />
        <text x="134" y="125" fontSize="12.5" fontWeight="700" fill="#1e3a8a">S</text>

        <circle cx="196" cy="83" r="4.5" fill="#059669" />
        <text x="203" y="80" fontSize="12" fontWeight="700" fill="#047857">G (M)</text>
        <text x="176" y="92" fontSize="11" fontStyle="italic" fill="#047857">R</text>

        <circle cx="139" cy="66" r="5" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.8" />
        <text x="112" y="64" fontSize="12" fontWeight="700" fill="#991b1b">A (m)</text>
        <text x="133" y="96" fontSize="11" fontStyle="italic" fill="#991b1b">r</text>

        <circle cx="193" cy="143" r="5" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.8" />
        <text x="199" y="156" fontSize="12" fontWeight="700" fill="#991b1b">B (m)</text>
        <text x="163" y="140" fontSize="11" fontStyle="italic" fill="#991b1b">r</text>

        <text x="150" y="220" fontSize="12.5" fontWeight="700" fill="#334155" textAnchor="middle">
          (b) 軸方向から見た図（x-y 平面）
        </text>
      </g>
    </svg>
  </ScrollableSvgBox>
);

/** 問2-5 問題図：錘と円板中心の逆位相位置関係 */
export const Diagram2_5: React.FC = () => {
  const isAnswerHidden = useProblemAnswerHidden();

  return (
    <svg
      viewBox="0 0 280 235"
      className="w-full max-w-[280px] h-auto"
      role="img"
      aria-label="図2-5：320rad/s回転時の錘と円板中心の位置関係"
    >
      {/* x-y 軸 */}
      <line x1="30" y1="125" x2="255" y2="125" stroke="#1e293b" strokeWidth="1.7" markerEnd="url(#arrow)" />
      <line x1="138" y1="218" x2="138" y2="18" stroke="#1e293b" strokeWidth="1.7" markerEnd="url(#arrow)" />
      <text x="260" y="129" fontSize="13" fontStyle="italic" fontWeight="700" fill="#1e293b">x</text>
      <text x="133" y="12" fontSize="13" fontStyle="italic" fontWeight="700" fill="#1e293b">y</text>

      {/* ふれまわり軌跡（円板中心） */}
      <circle cx="138" cy="125" r="24" fill="none" stroke="#2563eb" strokeWidth="1.3" strokeDasharray="4 3" />

      {/* 円板（中心が右上第1象限へ変位） */}
      <circle cx="155" cy="108" r="68" fill="#f8fafc" fillOpacity="0.6" stroke="#1e293b" strokeWidth="2" />

      {/* 原点から円板中心を通って錘への線 */}
      <line x1="107" y1="156" x2="155" y2="108" stroke="#475569" strokeWidth="1.4" strokeDasharray="3 2" />

      {/* 原点 O */}
      <circle cx="138" cy="125" r="3" fill="#1e293b" />
      <text x="122" y="138" fontSize="11.5" fontWeight="700" fill="#1e293b">O</text>

      {/* 円板中心 S */}
      <circle cx="155" cy="108" r="4" fill="#2563eb" />
      <line x1="155" y1="108" x2="205" y2="52" stroke="#2563eb" strokeWidth="1.2" />
      <text x="208" y="50" fontSize="11.5" fontWeight="700" fill="#1e40af">円板中心 S</text>

      {/* 錘（第3象限＝逆位相側） */}
      <circle cx="107" cy="156" r="5.5" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.5" />
      <line x1="107" y1="156" x2="62" y2="184" stroke="#dc2626" strokeWidth="1.2" />
      <text x="22" y="196" fontSize="11.5" fontWeight="700" fill="#991b1b">錘 (0.01 kg)</text>

      {/* 円板ラベル */}
      <line x1="205" y1="156" x2="225" y2="176" stroke="#475569" strokeWidth="1.2" />
      <text x="226" y="188" fontSize="11.5" fill="#334155">円板</text>

      {!isAnswerHidden && (
        <text x="138" y="229" fontSize="11" fill="#475569" textAnchor="middle">
          錘と円板中心が原点 O を挟んで反対側 → ω &gt; ωₙ
        </text>
      )}
    </svg>
  );
};

/** 問2-6 問題図：z軸回転軸＋長さdの棒＋小球A(m) */
export const Diagram2_6: React.FC = () => (
  <svg
    viewBox="0 0 360 190"
    className="w-full max-w-[360px] h-auto"
    role="img"
    aria-label="図2-6：z軸周りに回転する軸に長さdの棒で取り付けた質量mの小球A"
  >
    {/* x-y-z 軸 */}
    <line x1="72" y1="126" x2="72" y2="30" stroke="#1e293b" strokeWidth="1.7" markerEnd="url(#arrow)" />
    <line x1="72" y1="126" x2="112" y2="162" stroke="#1e293b" strokeWidth="1.7" markerEnd="url(#arrow)" />
    <line x1="40" y1="138" x2="318" y2="48" stroke="#1e293b" strokeWidth="2.4" markerEnd="url(#arrow)" />
    <text x="64" y="24" fontSize="13" fontStyle="italic" fontWeight="700" fill="#1e293b">y</text>
    <text x="116" y="168" fontSize="13" fontStyle="italic" fontWeight="700" fill="#1e293b">x</text>
    <text x="323" y="49" fontSize="13" fontStyle="italic" fontWeight="700" fill="#1e293b">z</text>

    {/* 両端軸受 */}
    <BearingIcon cx={72} cy={126} scale={1} />
    <BearingIcon cx={292} cy={56} scale={0.95} />

    {/* 結合点（たわみ前・中央） */}
    <circle cx="182" cy="91" r="3.5" fill="#1e3a8a" />
    {/* 棒（長さ d） */}
    <line x1="182" y1="91" x2="182" y2="48" stroke="#1e293b" strokeWidth="2.2" />
    {/* 小球 A */}
    <circle cx="182" cy="40" r="8" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
    <text x="195" y="34" fontSize="12" fontWeight="700" fill="#1e293b">A</text>
    <text x="195" y="52" fontSize="12" fontStyle="italic" fontWeight="700" fill="#92400e">m</text>

    {/* 寸法線 d */}
    <line x1="162" y1="40" x2="182" y2="40" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
    <line x1="162" y1="91" x2="182" y2="91" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
    <line
      x1="165"
      y1="42"
      x2="165"
      y2="89"
      stroke="#475569"
      strokeWidth="1.3"
      markerStart="url(#dim-arrow)"
      markerEnd="url(#dim-arrow)"
    />
    <text x="150" y="69" fontSize="12" fontStyle="italic" fontWeight="700" fill="#334155">d</text>

    {/* 回転矢印 */}
    <path
      d="M 244 58 A 7 14 0 0 1 241 84"
      fill="none"
      stroke="#059669"
      strokeWidth="1.6"
      markerEnd="url(#arrow-emerald)"
    />
    <text x="249" y="56" fontSize="12" fontStyle="italic" fontWeight="700" fill="#047857">ω</text>

    <text x="192" y="176" fontSize="11.5" fill="#475569" textAnchor="middle">
      結合点の軸剛性：k（回転軸・棒の質量、重力は無視）
    </text>
  </svg>
);

/**
 * 問2-7・問2-8 共通の円柱2面修正モデル3D斜視図
 */
const CylinderTwoPlaneBase: React.FC<{
  ariaLabel: string;
  len1: string;
  len2: string;
  len3: string;
  m1Label: string;
  m2Label: string;
  mCorrLabel: string;
}> = ({ ariaLabel, len1, len2, len3, m1Label, m2Label, mCorrLabel }) => (
  <ScrollableSvgBox minWidthClass="min-w-[540px]">
    <svg
      viewBox="0 0 580 270"
      className="w-full max-w-[580px] h-auto"
      role="img"
      aria-label={ariaLabel}
    >
      {/* 座標軸 O */}
      <line x1="76" y1="210" x2="76" y2="152" stroke="#1e293b" strokeWidth="1.7" markerEnd="url(#arrow)" />
      <line x1="76" y1="210" x2="122" y2="232" stroke="#1e293b" strokeWidth="1.7" markerEnd="url(#arrow)" />
      <line x1="56" y1="219" x2="480" y2="30" stroke="#475569" strokeWidth="1.4" strokeDasharray="5 3" markerEnd="url(#arrow)" />
      <text x="64" y="148" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#1e293b">y</text>
      <text x="126" y="238" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#1e293b">x</text>
      <text x="486" y="30" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#1e293b">z</text>
      <text x="58" y="230" fontSize="12.5" fontWeight="700" fill="#1e293b">O</text>

      {/* 軸受 O, O' */}
      <BearingIcon cx={76} cy={210} scale={0.9} />
      <BearingIcon cx={452} cy={42} scale={0.9} />
      <text x="462" y="64" fontSize="12.5" fontWeight="700" fill="#1e293b">O′</text>

      {/* 円柱ボディ（A: center(126,188) → B: center(406,63)） */}
      <path
        d="M 103 156 L 383 31 A 32 42 0 0 1 429 95 L 149 220 Z"
        fill="#f1f5f9"
        stroke="#1e293b"
        strokeWidth="1.8"
      />
      {/* 端面 A 楕円 */}
      <ellipse cx="126" cy="188" rx="25" ry="38" transform="rotate(-24 126 188)" fill="#ffffff" stroke="#1e293b" strokeWidth="1.8" />
      <text x="90" y="146" fontSize="13" fontWeight="700" fill="#1e3a8a">A</text>

      {/* 内部断面1（z₁：Aから25%〜37.5%） */}
      <ellipse cx="204" cy="153" rx="23" ry="36" transform="rotate(-24 204 153)" fill="none" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3" />
      {/* 内部断面2（z₂：Aから75%） */}
      <ellipse cx="322" cy="100" rx="23" ry="36" transform="rotate(-24 322 100)" fill="none" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3" />

      {/* 端面 B 楕円 */}
      <ellipse cx="406" cy="63" rx="25" ry="38" transform="rotate(-24 406 63)" fill="#e2e8f0" fillOpacity="0.65" stroke="#1e293b" strokeWidth="1.8" />
      <text x="372" y="25" fontSize="13" fontWeight="700" fill="#1e3a8a">B</text>

      {/* 中心軸（円柱内部） */}
      <line x1="126" y1="188" x2="406" y2="63" stroke="#1e293b" strokeWidth="1.4" strokeDasharray="4 3" />

      {/* 質点 m₁ */}
      <line x1="204" y1="153" x2="195" y2="128" stroke="#dc2626" strokeWidth="1.8" />
      <circle cx="195" cy="128" r="4.5" fill="#dc2626" />
      <text x="163" y="122" fontSize="11.5" fontWeight="700" fill="#991b1b">{m1Label}</text>
      <text x="180" y="146" fontSize="10.5" fontStyle="italic" fill="#991b1b">r₁</text>
      <text x="209" y="139" fontSize="10.5" fontStyle="italic" fill="#475569">θ₁</text>

      {/* 質点 m₂ */}
      <line x1="322" y1="100" x2="306" y2="85" stroke="#dc2626" strokeWidth="1.8" />
      <circle cx="306" cy="85" r="4.5" fill="#dc2626" />
      <text x="271" y="79" fontSize="11.5" fontWeight="700" fill="#991b1b">{m2Label}</text>
      <text x="302" y="102" fontSize="10.5" fontStyle="italic" fill="#991b1b">r₂</text>
      <text x="328" y="87" fontSize="10.5" fontStyle="italic" fill="#475569">θ₂</text>

      {/* 修正錘 A */}
      <line x1="126" y1="188" x2="132" y2="210" stroke="#059669" strokeWidth="1.8" />
      <circle cx="132" cy="210" r="4.5" fill="#059669" />
      <text x="111" y="201" fontSize="10.5" fontStyle="italic" fill="#047857">rA</text>
      <text x="139" y="220" fontSize="11" fontWeight="700" fill="#047857">{mCorrLabel}</text>

      {/* 修正錘 B */}
      <line x1="406" y1="63" x2="418" y2="83" stroke="#059669" strokeWidth="1.8" />
      <circle cx="418" cy="83" r="4.5" fill="#059669" />
      <text x="392" y="82" fontSize="10.5" fontStyle="italic" fill="#047857">rB</text>
      <text x="424" y="92" fontSize="11" fontWeight="700" fill="#047857">{mCorrLabel}</text>

      {/* 軸方向寸法線（斜め平行） */}
      <g stroke="#475569" strokeWidth="1.1">
        <line x1="126" y1="188" x2="152" y2="245" strokeDasharray="2 2" />
        <line x1="204" y1="153" x2="230" y2="210" strokeDasharray="2 2" />
        <line x1="322" y1="100" x2="348" y2="157" strokeDasharray="2 2" />
        <line x1="406" y1="63" x2="432" y2="120" strokeDasharray="2 2" />
        <line x1="150" y1="241" x2="228" y2="206" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
        <line x1="228" y1="206" x2="346" y2="153" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
        <line x1="346" y1="153" x2="430" y2="116" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
      </g>
      <text x="195" y="236" fontSize="11.5" fontWeight="600" fill="#334155">{len1}</text>
      <text x="292" y="193" fontSize="11.5" fontWeight="600" fill="#334155">{len2}</text>
      <text x="394" y="148" fontSize="11.5" fontWeight="600" fill="#334155">{len3}</text>
      <text x="290" y="260" fontSize="11" fill="#64748b" textAnchor="middle">
        ※ 角度 θ₁, θ₂, θA, θB は各断面で x 軸正方向から反時計回りを正とする（正確な角度配置は解答の平面図を参照）
      </text>
    </svg>
  </ScrollableSvgBox>
);

/** 問2-7 問題図 */
export const Diagram2_7: React.FC = () => (
  <CylinderTwoPlaneBase
    ariaLabel="図2-7：長さ0.4mの円柱回転体の2面修正モデル"
    len1="0.1 m"
    len2="0.2 m"
    len3="0.1 m"
    m1Label="m₁"
    m2Label="m₂"
    mCorrLabel="m"
  />
);

/** 問2-8 問題図 */
export const Diagram2_8: React.FC = () => (
  <CylinderTwoPlaneBase
    ariaLabel="図2-8：長さ0.8mの円柱回転体の2面修正モデル"
    len1="0.3 m"
    len2="0.3 m"
    len3="0.2 m"
    m1Label="m₁"
    m2Label="m₂"
    mCorrLabel="m"
  />
);

/**
 * 2面修正の修正位置ベクトル確認図（x-y 平面）
 */
const TwoPlaneVectorConfirm: React.FC<{
  title: string;
  rA: number;
  tADeg: number;
  rB: number;
  tBDeg: number;
  maxR: number;
  labelA: string;
  labelB: string;
}> = ({ title, rA, tADeg, rB, tBDeg, maxR, labelA, labelB }) => {
  const cx = 130;
  const cy = 110;
  const scale = 68 / maxR;
  const ax = cx + rA * scale * Math.cos((tADeg * Math.PI) / 180);
  const ay = cy - rA * scale * Math.sin((tADeg * Math.PI) / 180);
  const bx = cx + rB * scale * Math.cos((tBDeg * Math.PI) / 180);
  const by = cy - rB * scale * Math.sin((tBDeg * Math.PI) / 180);
  return (
    <svg
      viewBox="0 0 265 215"
      className="w-full max-w-[265px] h-auto"
      role="img"
      aria-label={title}
    >
      <circle cx={cx} cy={cy} r={68} fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1={cx - 86} y1={cy} x2={cx + 90} y2={cy} stroke="#475569" strokeWidth="1.3" markerEnd="url(#arrow)" />
      <line x1={cx} y1={cy + 84} x2={cx} y2={cy - 86} stroke="#475569" strokeWidth="1.3" markerEnd="url(#arrow)" />
      <text x={cx + 94} y={cy + 4} fontSize="11.5" fontStyle="italic" fill="#334155">x</text>
      <text x={cx - 4} y={cy - 90} fontSize="11.5" fontStyle="italic" fill="#334155">y</text>

      {/* ベクトル A */}
      <line x1={cx} y1={cy} x2={ax} y2={ay} stroke="#2563eb" strokeWidth="2.2" markerEnd="url(#arrow-blue)" />
      <text x={ax - 12} y={ay + 15} fontSize="10.5" fontWeight="700" fill="#1e40af" textAnchor="middle">
        {labelA}
      </text>

      {/* ベクトル B */}
      <line x1={cx} y1={cy} x2={bx} y2={by} stroke="#059669" strokeWidth="2.2" markerEnd="url(#arrow-emerald)" />
      <text x={bx + 8} y={by + 15} fontSize="10.5" fontWeight="700" fill="#047857" textAnchor="start">
        {labelB}
      </text>

      <text x={cx} y={206} fontSize="11" fontWeight="600" fill="#334155" textAnchor="middle">
        {title}
      </text>
    </svg>
  );
};

/** 問2-7 解答補足：端面A・B修正錘の位置ベクトル */
export const Diagram2_7Vectors: React.FC = () => (
  <TwoPlaneVectorConfirm
    title="修正位置（A: −93.4° / B: −42.5°）"
    rA={0.03354}
    tADeg={-93.43}
    rB={0.0461}
    tBDeg={-42.53}
    maxR={0.05}
    labelA="A"
    labelB="B"
  />
);

/** 問2-8 解答補足：端面A・B修正錘の位置ベクトル */
export const Diagram2_8Vectors: React.FC = () => (
  <TwoPlaneVectorConfirm
    title="修正位置（A: −81.5° / B: −53.1°）"
    rA={0.08427}
    tADeg={-81.47}
    rB={0.0625}
    tBDeg={-53.13}
    maxR={0.09}
    labelA="A"
    labelB="B"
  />
);

/**
 * 問2-9 問題図：(a), (b), (c) の3構成
 */
export const Diagram2_9: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[600px]">
    <svg
      viewBox="0 0 690 215"
      className="w-full max-w-[690px] h-auto"
      role="img"
      aria-label="図2-9：(a)おもりAのみ、(b)反対側におもりB追加、(c)等距離dにm1・m2を取り付け"
    >
      {/* (a) */}
      <g transform="translate(0, 0)">
        <line x1="42" y1="126" x2="42" y2="52" stroke="#1e293b" strokeWidth="1.4" markerEnd="url(#arrow)" />
        <line x1="42" y1="126" x2="66" y2="152" stroke="#1e293b" strokeWidth="1.4" markerEnd="url(#arrow)" />
        <line x1="28" y1="132" x2="200" y2="60" stroke="#1e293b" strokeWidth="2.2" markerEnd="url(#arrow)" />
        <text x="34" y="48" fontSize="11.5" fontStyle="italic" fill="#1e293b">y</text>
        <text x="68" y="160" fontSize="11.5" fontStyle="italic" fill="#1e293b">x</text>
        <text x="203" y="61" fontSize="11.5" fontStyle="italic" fill="#1e293b">z</text>
        <BearingIcon cx={42} cy={126} scale={0.78} />
        <BearingIcon cx={182} cy={68} scale={0.78} />
        {/* おもり A */}
        <line x1="114" y1="96" x2="114" y2="56" stroke="#1e293b" strokeWidth="1.8" />
        <circle cx="114" cy="49" r="7" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.7" />
        <text x="125" y="46" fontSize="11" fontWeight="700" fill="#991b1b">10 g</text>
        <text x="124" y="108" fontSize="11" fontWeight="700" fill="#1e293b">A</text>
        <text x="69" y="75" fontSize="10.5" fill="#334155">10 mm</text>
        <text x="108" y="198" fontSize="12" fontWeight="700" fill="#334155" textAnchor="middle">(a)</text>
      </g>

      {/* (b) */}
      <g transform="translate(220, 0)">
        <line x1="42" y1="126" x2="42" y2="52" stroke="#1e293b" strokeWidth="1.4" markerEnd="url(#arrow)" />
        <line x1="42" y1="126" x2="66" y2="152" stroke="#1e293b" strokeWidth="1.4" markerEnd="url(#arrow)" />
        <line x1="28" y1="132" x2="200" y2="60" stroke="#1e293b" strokeWidth="2.2" markerEnd="url(#arrow)" />
        <text x="34" y="48" fontSize="11.5" fontStyle="italic" fill="#1e293b">y</text>
        <text x="68" y="160" fontSize="11.5" fontStyle="italic" fill="#1e293b">x</text>
        <text x="203" y="61" fontSize="11.5" fontStyle="italic" fill="#1e293b">z</text>
        <BearingIcon cx={42} cy={126} scale={0.78} />
        <BearingIcon cx={182} cy={68} scale={0.78} />
        {/* A (上) */}
        <line x1="114" y1="96" x2="114" y2="56" stroke="#1e293b" strokeWidth="1.8" />
        <circle cx="114" cy="49" r="7" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.7" />
        <text x="125" y="46" fontSize="10.5" fontWeight="700" fill="#991b1b">A (10 g)</text>
        {/* B (下) */}
        <line x1="114" y1="96" x2="114" y2="132" stroke="#1e293b" strokeWidth="1.8" />
        <circle cx="114" cy="140" r="8" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.7" />
        <text x="125" y="143" fontSize="10.5" fontWeight="700" fill="#1e40af">30 g</text>
        <text x="98" y="138" fontSize="11" fontWeight="700" fill="#1e293b">B</text>
        <text x="124" y="122" fontSize="10.5" fill="#334155">5.0 mm</text>
        <text x="108" y="198" fontSize="12" fontWeight="700" fill="#334155" textAnchor="middle">(b)</text>
      </g>

      {/* (c) */}
      <g transform="translate(442, 0)">
        <line x1="34" y1="128" x2="34" y2="50" stroke="#1e293b" strokeWidth="1.4" markerEnd="url(#arrow)" />
        <line x1="34" y1="128" x2="58" y2="154" stroke="#1e293b" strokeWidth="1.4" markerEnd="url(#arrow)" />
        <line x1="22" y1="133" x2="226" y2="48" stroke="#1e293b" strokeWidth="2.2" markerEnd="url(#arrow)" />
        <text x="26" y="46" fontSize="11.5" fontStyle="italic" fill="#1e293b">y</text>
        <text x="60" y="162" fontSize="11.5" fontStyle="italic" fill="#1e293b">x</text>
        <text x="229" y="50" fontSize="11.5" fontStyle="italic" fill="#1e293b">z</text>
        <BearingIcon cx={34} cy={128} scale={0.78} />
        <BearingIcon cx={206} cy={56} scale={0.78} />

        {/* m₁（左に距離 d, 上向き 5.0 mm） */}
        <line x1="78" y1="110" x2="78" y2="86" stroke="#059669" strokeWidth="1.8" />
        <circle cx="78" cy="81" r="6" fill="#d1fae5" stroke="#059669" strokeWidth="1.7" />
        <text x="58" y="75" fontSize="11" fontWeight="700" fill="#047857">m₁</text>
        <text x="39" y="96" fontSize="9.8" fill="#047857">5.0 mm</text>

        {/* A・B（中央） */}
        <line x1="120" y1="92" x2="120" y2="54" stroke="#dc2626" strokeWidth="1.6" />
        <circle cx="120" cy="48" r="6.5" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.6" />
        <text x="129" y="51" fontSize="10.5" fontWeight="700" fill="#991b1b">A</text>
        <line x1="120" y1="92" x2="120" y2="126" stroke="#1d4ed8" strokeWidth="1.6" />
        <circle cx="120" cy="133" r="7" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.6" />
        <text x="103" y="138" fontSize="10.5" fontWeight="700" fill="#1e40af">B</text>

        {/* m₂（右に距離 d, 上向き 10 mm） */}
        <line x1="162" y1="74" x2="162" y2="40" stroke="#059669" strokeWidth="1.8" />
        <circle cx="162" cy="34" r="6" fill="#d1fae5" stroke="#059669" strokeWidth="1.7" />
        <text x="171" y="34" fontSize="11" fontWeight="700" fill="#047857">m₂</text>
        <text x="127" y="29" fontSize="9.8" fill="#047857">10 mm</text>

        {/* 等距離 d の寸法線 */}
        <line x1="78" y1="110" x2="96" y2="152" stroke="#64748b" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="120" y1="92" x2="138" y2="134" stroke="#64748b" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="162" y1="74" x2="180" y2="116" stroke="#64748b" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="95" y1="149" x2="137" y2="131" stroke="#475569" strokeWidth="1.1" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
        <line x1="137" y1="131" x2="179" y2="113" stroke="#475569" strokeWidth="1.1" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
        <text x="115" y="156" fontSize="11" fontStyle="italic" fontWeight="700" fill="#334155">d</text>
        <text x="160" y="136" fontSize="11" fontStyle="italic" fontWeight="700" fill="#334155">d</text>

        <text x="118" y="198" fontSize="12" fontWeight="700" fill="#334155" textAnchor="middle">(c)</text>
      </g>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問2-10 問題図：(a), (b)
 */
export const Diagram2_10: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[520px]">
    <svg
      viewBox="0 0 560 225"
      className="w-full max-w-[560px] h-auto"
      role="img"
      aria-label="図2-10：(a)おもりAのみ、(b)150mmと250mmの位置に3.00gと2.00gを取り付け"
    >
      {/* (a) */}
      <g transform="translate(0, 8)">
        <line x1="48" y1="130" x2="48" y2="50" stroke="#1e293b" strokeWidth="1.4" markerEnd="url(#arrow)" />
        <line x1="48" y1="130" x2="74" y2="156" stroke="#1e293b" strokeWidth="1.4" markerEnd="url(#arrow)" />
        <line x1="30" y1="137" x2="226" y2="55" stroke="#1e293b" strokeWidth="2.2" markerEnd="url(#arrow)" />
        <text x="40" y="46" fontSize="12" fontStyle="italic" fill="#1e293b">y</text>
        <text x="76" y="164" fontSize="12" fontStyle="italic" fill="#1e293b">x</text>
        <text x="230" y="56" fontSize="12" fontStyle="italic" fill="#1e293b">z</text>
        <BearingIcon cx={48} cy={130} scale={0.85} />
        <BearingIcon cx={206} cy={64} scale={0.85} />
        <line x1="128" y1="97" x2="128" y2="54" stroke="#dc2626" strokeWidth="1.9" />
        <circle cx="128" cy="46" r="7.5" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.8" />
        <text x="140" y="45" fontSize="11.5" fontWeight="700" fill="#991b1b">A (4.00 g)</text>
        <text x="80" y="74" fontSize="11" fill="#334155">5.00 mm</text>
        <text x="128" y="198" fontSize="12" fontWeight="700" fill="#334155" textAnchor="middle">(a)</text>
      </g>

      {/* (b) */}
      <g transform="translate(268, 8)">
        <line x1="42" y1="130" x2="42" y2="48" stroke="#1e293b" strokeWidth="1.4" markerEnd="url(#arrow)" />
        <line x1="42" y1="130" x2="68" y2="156" stroke="#1e293b" strokeWidth="1.4" markerEnd="url(#arrow)" />
        <line x1="26" y1="137" x2="262" y2="42" stroke="#1e293b" strokeWidth="2.2" markerEnd="url(#arrow)" />
        <text x="34" y="44" fontSize="12" fontStyle="italic" fill="#1e293b">y</text>
        <text x="70" y="164" fontSize="12" fontStyle="italic" fill="#1e293b">x</text>
        <text x="266" y="43" fontSize="12" fontStyle="italic" fill="#1e293b">z</text>
        <BearingIcon cx={42} cy={130} scale={0.85} />
        <BearingIcon cx={238} cy={51} scale={0.85} />

        {/* 3.00 g (下向き r₁, 左 150 mm) */}
        <line x1="88" y1="112" x2="88" y2="146" stroke="#059669" strokeWidth="1.9" />
        <circle cx="88" cy="153" r="6.5" fill="#d1fae5" stroke="#059669" strokeWidth="1.7" />
        <text x="56" y="170" fontSize="10.8" fontWeight="700" fill="#047857">3.00 g</text>
        <text x="95" y="136" fontSize="10.8" fontStyle="italic" fill="#047857">r₁</text>

        {/* A (4.00 g, 上向き 5.00 mm) */}
        <line x1="138" y1="92" x2="138" y2="48" stroke="#dc2626" strokeWidth="1.9" />
        <circle cx="138" cy="40" r="7" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.8" />
        <text x="115" y="25" fontSize="11" fontWeight="700" fill="#991b1b">A (4.00 g)</text>

        {/* 2.00 g (下向き r₂, 右 250 mm) */}
        <line x1="204" y1="65" x2="204" y2="96" stroke="#059669" strokeWidth="1.9" />
        <circle cx="204" cy="103" r="6" fill="#d1fae5" stroke="#059669" strokeWidth="1.7" />
        <text x="213" y="106" fontSize="10.8" fontWeight="700" fill="#047857">2.00 g</text>
        <text x="188" y="88" fontSize="10.8" fontStyle="italic" fill="#047857">r₂</text>

        {/* 寸法線 150 mm / 250 mm（問題文準拠） */}
        <line x1="88" y1="112" x2="112" y2="168" stroke="#64748b" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="138" y1="92" x2="162" y2="148" stroke="#64748b" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="204" y1="65" x2="228" y2="121" stroke="#64748b" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="111" y1="164" x2="160" y2="144" stroke="#475569" strokeWidth="1.1" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
        <line x1="160" y1="144" x2="226" y2="117" stroke="#475569" strokeWidth="1.1" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
        <text x="122" y="176" fontSize="10.5" fontWeight="700" fill="#1e3a8a">150 mm</text>
        <text x="184" y="150" fontSize="10.5" fontWeight="700" fill="#1e3a8a">250 mm</text>

        <text x="142" y="198" fontSize="12" fontWeight="700" fill="#334155" textAnchor="middle">(b)</text>
        <text x="142" y="213" fontSize="9.8" fill="#92400e" textAnchor="middle">
          ※ 原本図2-10(b)は両方とも d と誤記。本文の 150 mm・250 mm が正。
        </text>
      </g>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 解法フロー用：振幅倍率曲線（|OS|/r と |OG|/r、危険速度 η=1、自動調心作用）
 */
export const DiagramCh4WhirlingResponse: React.FC = () => {
  const ox = 54;
  const oy = 186;
  const w = 310;
  const h = 156;
  const etaMax = 3.0;
  const ampMax = 5.0;
  const px = (eta: number) => ox + (eta / etaMax) * w;
  const py = (amp: number) => oy - (Math.min(amp, ampMax) / ampMax) * h;

  const buildCurve = (etas: number[], fn: (e: number) => number) =>
    etas
      .map((e, i) => `${i === 0 ? 'M' : 'L'} ${px(e).toFixed(1)} ${py(fn(e)).toFixed(1)}`)
      .join(' ');

  const leftEtas = [0, 0.15, 0.3, 0.45, 0.6, 0.72, 0.8, 0.86, 0.895];
  const rightEtas = [1.105, 1.15, 1.22, 1.32, 1.45, 1.65, 1.9, 2.2, 2.6, 3.0];

  const osFn = (e: number) => Math.abs((e * e) / (1 - e * e));
  const ogFn = (e: number) => Math.abs(1 / (1 - e * e));

  return (
    <svg
      viewBox="0 0 410 222"
      className="w-full max-w-[410px] h-auto"
      role="img"
      aria-label="回転軸のふれまわり振幅倍率曲線（危険速度η=1と自動調心作用）"
    >
      {/* 枠 */}
      <rect x={ox} y={oy - h} width={w} height={h} fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
      {/* 漸近線 η=1, 振幅倍率=1 */}
      <line x1={px(1)} y1={oy - h} x2={px(1)} y2={oy} stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1={ox} y1={py(1)} x2={ox + w} y2={py(1)} stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="4 3" />

      {/* 曲線 OS（赤実線） */}
      <path d={buildCurve(leftEtas, osFn)} fill="none" stroke="#dc2626" strokeWidth="2.2" />
      <path d={buildCurve(rightEtas, osFn)} fill="none" stroke="#dc2626" strokeWidth="2.2" />

      {/* 曲線 OG（青破線） */}
      <path d={buildCurve(leftEtas, ogFn)} fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="5 3" />
      <path d={buildCurve(rightEtas, ogFn)} fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="5 3" />

      {/* 軸 */}
      <line x1={ox} y1={oy} x2={ox + w + 16} y2={oy} stroke="#1e293b" strokeWidth="1.7" markerEnd="url(#arrow)" />
      <line x1={ox} y1={oy} x2={ox} y2={oy - h - 14} stroke="#1e293b" strokeWidth="1.7" markerEnd="url(#arrow)" />
      <text x={ox + w + 22} y={oy + 4} fontSize="13" fontStyle="italic" fontWeight="700" fill="#1e293b">η</text>
      <text x={ox - 10} y={oy - h - 18} fontSize="11.5" fontWeight="700" fill="#1e293b" textAnchor="start">振幅倍率</text>

      {/* 目盛り */}
      {[0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0].map((v) => (
        <text key={v} x={px(v)} y={oy + 15} fontSize="10.5" fill="#475569" textAnchor="middle">
          {v.toFixed(1)}
        </text>
      ))}
      {[1, 2, 3, 4, 5].map((v) => (
        <text key={v} x={ox - 8} y={py(v) + 4} fontSize="10.5" fill="#475569" textAnchor="end">
          {v}
        </text>
      ))}

      {/* ラベル */}
      <text x={px(1.0) + 5} y={oy - h + 14} fontSize="10.5" fontWeight="700" fill="#334155">
        危険速度 ωₙ (η = 1)
      </text>
      <text x={px(2.15)} y={py(1.85)} fontSize="10.5" fontWeight="700" fill="#dc2626">
        |OS|/r（円板中心）
      </text>
      <text x={px(2.05)} y={py(0.32)} fontSize="10.5" fontWeight="700" fill="#2563eb">
        |OG|/r（重心）→ 0
      </text>
      <text x={px(2.38)} y={py(0.08)} fontSize="9.5" fill="#1e40af">
        自動調心作用
      </text>
      <text x={ox + w / 2} y={215} fontSize="10.5" fill="#475569" textAnchor="middle">
        ω &lt; ωₙ：S と G は同位相（O–S–G） ／ ω &gt; ωₙ：S と G は逆位相（S–O–G）
      </text>
    </svg>
  );
};
