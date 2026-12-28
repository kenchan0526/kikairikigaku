import React from 'react';
import { ScrollableSvgBox } from '../common/ScrollableSvgBox';

/** 水平コイルばねの polyline points を生成 */
function springPointsH(
  x1: number,
  x2: number,
  y: number,
  coils = 6,
  amp = 9
): string {
  const lead = Math.min(14, Math.abs(x2 - x1) * 0.16);
  const start = x1 + lead;
  const end = x2 - lead;
  const span = end - start;
  const pts: string[] = [`${x1},${y}`, `${start},${y}`];
  const steps = coils * 2;
  for (let i = 1; i < steps; i += 1) {
    const px = start + (span * i) / steps;
    const py = i % 2 === 1 ? y - amp : y + amp;
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }
  pts.push(`${end},${y}`, `${x2},${y}`);
  return pts.join(' ');
}

/** 鉛直コイルばねの polyline points を生成 */
function springPointsV(
  x: number,
  y1: number,
  y2: number,
  coils = 5,
  amp = 9
): string {
  const lead = Math.min(12, Math.abs(y2 - y1) * 0.16);
  const start = y1 + lead;
  const end = y2 - lead;
  const span = end - start;
  const pts: string[] = [`${x},${y1}`, `${x},${start}`];
  const steps = coils * 2;
  for (let i = 1; i < steps; i += 1) {
    const px = i % 2 === 1 ? x - amp : x + amp;
    const py = start + (span * i) / steps;
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }
  pts.push(`${x},${end}`, `${x},${y2}`);
  return pts.join(' ');
}

/** 水平粘性ダンパ（ダッシュポット） */
const DamperH: React.FC<{
  x1: number;
  x2: number;
  y: number;
  h?: number;
}> = ({ x1, x2, y, h = 10 }) => {
  const mid = (x1 + x2) / 2;
  const cylLeft = mid - 16;
  const cylRight = mid + 14;
  const pistonX = mid - 2;
  return (
    <g stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round">
      <line x1={x1} y1={y} x2={pistonX} y2={y} />
      <line x1={pistonX} y1={y - h + 3} x2={pistonX} y2={y + h - 3} />
      <polyline
        points={`${cylLeft},${y - h} ${cylRight},${y - h} ${cylRight},${y + h} ${cylLeft},${y + h}`}
      />
      <line x1={cylRight} y1={y} x2={x2} y2={y} />
    </g>
  );
};

/** 水平摩擦ダンパ（三角形の接触記号） */
const FrictionDamperH: React.FC<{ x1: number; x2: number; y: number }> = ({
  x1,
  x2,
  y,
}) => {
  const mid = (x1 + x2) / 2;
  return (
    <g stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round">
      <line x1={x1} y1={y} x2={mid - 16} y2={y} />
      <line x1={mid - 16} y1={y + 6} x2={mid + 18} y2={y + 6} />
      <line x1={mid - 16} y1={y} x2={mid - 16} y2={y + 6} />
      <polygon
        points={`${mid - 5},${y - 7} ${mid + 7},${y - 7} ${mid + 1},${y + 5}`}
        fill="#f8fafc"
        stroke="#1e293b"
        strokeWidth="1.8"
      />
      <line x1={mid + 1} y1={y - 7} x2={mid + 1} y2={y - 11} />
      <line x1={mid + 1} y1={y - 11} x2={mid + 24} y2={y - 11} />
      <line x1={mid + 24} y1={y - 11} x2={mid + 24} y2={y} />
      <line x1={mid + 24} y1={y} x2={x2} y2={y} />
    </g>
  );
};

/**
 * 問1-1 問題図：建物の屋根の横揺れ概略図
 */
export const Diagram1_1Problem: React.FC = () => (
  <svg
    viewBox="0 0 360 190"
    className="w-full max-w-[360px] h-auto"
    role="img"
    aria-label="建物の屋根が水平方向に変位xだけ揺れる模式図"
  >
    {/* 地面 */}
    <rect x="30" y="150" width="300" height="16" fill="url(#hatch)" />
    <line x1="30" y1="150" x2="330" y2="150" stroke="#1e293b" strokeWidth="2.4" />

    {/* 元の柱位置（破線） */}
    <g stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4">
      <line x1="88" y1="150" x2="88" y2="66" />
      <line x1="104" y1="150" x2="104" y2="66" />
      <line x1="226" y1="150" x2="226" y2="66" />
      <line x1="242" y1="150" x2="242" y2="66" />
    </g>

    {/* たわんだ柱・壁 */}
    <path
      d="M 88 150 Q 92 106 124 66 L 140 66 Q 108 106 104 150 Z"
      fill="#e2e8f0"
      stroke="#1e293b"
      strokeWidth="2"
    />
    <path
      d="M 226 150 Q 230 106 262 66 L 278 66 Q 246 106 242 150 Z"
      fill="#e2e8f0"
      stroke="#1e293b"
      strokeWidth="2"
    />

    {/* 屋根（剛体） */}
    <rect
      x="114"
      y="36"
      width="174"
      height="30"
      rx="3"
      fill="#f1f5f9"
      stroke="#1e293b"
      strokeWidth="2.2"
    />
    <text
      x="201"
      y="56"
      textAnchor="middle"
      fontSize="14"
      fontWeight="700"
      fill="#0f172a"
    >
      屋根（剛体）
    </text>

    {/* 変位 x の基準破線と矢印 */}
    <line
      x1="88"
      y1="22"
      x2="88"
      y2="62"
      stroke="#2563eb"
      strokeWidth="1.4"
      strokeDasharray="3 3"
    />
    <line
      x1="88"
      y1="26"
      x2="112"
      y2="26"
      stroke="#2563eb"
      strokeWidth="2"
      markerEnd="url(#arrow-blue)"
    />
    <text
      x="100"
      y="18"
      textAnchor="middle"
      fontSize="14"
      fontStyle="italic"
      fontWeight="700"
      fill="#2563eb"
    >
      x
    </text>

    {/* 柱・壁ラベル */}
    <text
      x="266"
      y="116"
      fontSize="13"
      fontWeight="600"
      fill="#334155"
    >
      柱・壁
    </text>
    <text
      x="201"
      y="182"
      textAnchor="middle"
      fontSize="11.5"
      fill="#64748b"
    >
      元の位置（破線）から右向きに x だけ横揺れ
    </text>
  </svg>
);

/**
 * 問1-1 解答図：建物の屋根の揺れの力学モデル（講義第1回スライド p.9 / 解答集 p.1 準拠）
 */
export const Diagram1_1Answer: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[440px]">
    <svg
      viewBox="0 0 460 175"
      className="w-full max-w-[460px] h-auto"
      role="img"
      aria-label="屋根を車輪付き質量、柱と壁をばねとダンパの並列接続で表した力学モデル"
    >
      {/* 床 */}
      <rect x="30" y="132" width="400" height="16" fill="url(#hatch)" />
      <line x1="30" y1="132" x2="430" y2="132" stroke="#1e293b" strokeWidth="2.4" />

      {/* 左固定壁 */}
      <rect x="40" y="34" width="16" height="98" fill="url(#hatch-dark)" />
      <line x1="56" y1="34" x2="56" y2="132" stroke="#1e293b" strokeWidth="2.4" />

      {/* 並列接続の分岐線 */}
      <line x1="56" y1="84" x2="98" y2="84" stroke="#1e293b" strokeWidth="2" />
      <line x1="98" y1="58" x2="98" y2="108" stroke="#1e293b" strokeWidth="2" />
      <line x1="226" y1="58" x2="226" y2="108" stroke="#1e293b" strokeWidth="2" />
      <line x1="226" y1="84" x2="262" y2="84" stroke="#1e293b" strokeWidth="2" />

      {/* ばね（上段） */}
      <polyline
        points={springPointsH(98, 226, 58, 6, 9)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text
        x="162"
        y="40"
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill="#334155"
      >
        ばね（弾性）
      </text>

      {/* ダンパ（下段） */}
      <DamperH x1={98} x2={226} y={108} h={10} />
      <text
        x="162"
        y="128"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="700"
        fill="#334155"
      >
        ダンパ（減衰）
      </text>

      {/* 柱・壁まとまりラベル */}
      <text
        x="162"
        y="22"
        textAnchor="middle"
        fontSize="12.5"
        fontWeight="700"
        fill="#102a43"
      >
        柱・壁
      </text>

      {/* 質量ブロック（屋根） */}
      <rect
        x="262"
        y="50"
        width="108"
        height="68"
        rx="4"
        fill="#e0f2fe"
        stroke="#102a43"
        strokeWidth="2.4"
      />
      <text
        x="316"
        y="89"
        textAnchor="middle"
        fontSize="16"
        fontWeight="800"
        fill="#0f172a"
      >
        屋根
      </text>

      {/* 車輪 */}
      <circle cx="286" cy="125" r="7" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
      <circle cx="346" cy="125" r="7" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />

      {/* 変位 x */}
      <polyline
        points="316,44 316,24 368,24"
        fill="none"
        stroke="#2563eb"
        strokeWidth="2"
        markerEnd="url(#arrow-blue)"
      />
      <text
        x="376"
        y="29"
        fontSize="15"
        fontStyle="italic"
        fontWeight="700"
        fill="#2563eb"
      >
        x
      </text>

      <text
        x="230"
        y="165"
        textAnchor="middle"
        fontSize="11.5"
        fill="#475569"
      >
        1自由度の質量・ばね・ダンパ系としてモデル化
      </text>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問1-2 図1-1：摩擦ダンパ F0 とばね k を並列接続した1自由度系
 */
export const Diagram1_2: React.FC = () => (
  <svg
    viewBox="0 0 360 165"
    className="w-full max-w-[360px] h-auto"
    role="img"
    aria-label="図1-1 ばねkと摩擦ダンパF0で壁に接続された質量mの物体"
  >
    {/* 床 */}
    <rect x="20" y="124" width="320" height="16" fill="url(#hatch)" />
    <line x1="20" y1="124" x2="340" y2="124" stroke="#1e293b" strokeWidth="2.4" />

    {/* 左壁 */}
    <rect x="28" y="34" width="16" height="90" fill="url(#hatch-dark)" />
    <line x1="44" y1="34" x2="44" y2="124" stroke="#1e293b" strokeWidth="2.4" />

    {/* 摩擦ダンパ（上） */}
    <FrictionDamperH x1={44} x2={198} y={62} />
    <text x="120" y="42" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">F</tspan>
      <tspan dy="3" fontSize="10">0</tspan>
    </text>

    {/* ばね（下） */}
    <polyline
      points={springPointsH(44, 198, 98, 6, 8.5)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="122" y="118" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>

    {/* 質量 m */}
    <rect
      x="198"
      y="46"
      width="86"
      height="64"
      rx="4"
      fill="#f1f5f9"
      stroke="#1e293b"
      strokeWidth="2.2"
    />
    <text x="241" y="83" textAnchor="middle" fontSize="17" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>

    {/* 車輪 */}
    <circle cx="216" cy="117" r="6.5" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
    <circle cx="266" cy="117" r="6.5" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />

    {/* 変位 x */}
    <polyline
      points="241,40 241,22 292,22"
      fill="none"
      stroke="#2563eb"
      strokeWidth="2"
      markerEnd="url(#arrow-blue)"
    />
    <text x="300" y="27" fontSize="15" fontStyle="italic" fontWeight="700" fill="#2563eb">
      x
    </text>
  </svg>
);

/**
 * 問1-3 図1-2：転がり円板 A (M, I, r) と滑車・おもり B (m)
 */
export const Diagram1_3: React.FC = () => (
  <svg
    viewBox="0 0 360 230"
    className="w-full max-w-[360px] h-auto"
    role="img"
    aria-label="図1-2 円板Aの縁から滑車を介して糸でおもりBを吊るした系"
  >
    {/* 右の高い床（円板Aの走行面） */}
    <rect x="130" y="138" width="210" height="16" fill="url(#hatch)" />
    <line x1="130" y1="138" x2="340" y2="138" stroke="#1e293b" strokeWidth="2.2" />
    {/* 左の縦壁（段差） */}
    <line x1="130" y1="138" x2="130" y2="215" stroke="#1e293b" strokeWidth="2.2" />

    {/* 滑車支持アーム */}
    <line x1="130" y1="138" x2="108" y2="62" stroke="#475569" strokeWidth="2" />
    {/* 滑車 */}
    <circle cx="108" cy="62" r="16" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2.2" />
    <circle cx="108" cy="62" r="3" fill="#1e293b" />

    {/* 糸（滑車の上端 y=46 から円板Aの上端 y=46、滑車左端 x=92 からおもりB） */}
    <line x1="108" y1="46" x2="236" y2="46" stroke="#1e293b" strokeWidth="2" />
    <line x1="92" y1="62" x2="92" y2="162" stroke="#1e293b" strokeWidth="2" />

    {/* 円板 A */}
    <circle cx="236" cy="92" r="46" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.4" />
    <circle cx="236" cy="92" r="3" fill="#1e293b" />
    <text x="236" y="72" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">M</tspan>, <tspan fontStyle="italic">I</tspan>
    </text>
    <text x="236" y="34" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#102a43">
      A
    </text>

    {/* 半径 r */}
    <line
      x1="236"
      y1="92"
      x2="203"
      y2="124"
      stroke="#475569"
      strokeWidth="1.6"
      markerEnd="url(#dim-arrow)"
    />
    <text x="210" y="106" fontSize="13" fontStyle="italic" fontWeight="700" fill="#334155">
      r
    </text>

    {/* 回転角 θ（時計回り） */}
    <path
      d="M 254 88 A 20 20 0 0 1 250 110"
      fill="none"
      stroke="#059669"
      strokeWidth="2"
      markerEnd="url(#arrow-emerald)"
    />
    <text x="262" y="104" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#059669">
      θ
    </text>

    {/* 円板中心変位 x（右向き） */}
    <polyline
      points="236,92 308,92"
      fill="none"
      stroke="#2563eb"
      strokeWidth="2"
      markerEnd="url(#arrow-blue)"
    />
    <text x="315" y="96" fontSize="14.5" fontStyle="italic" fontWeight="700" fill="#2563eb">
      x
    </text>

    {/* おもり B */}
    <rect
      x="72"
      y="162"
      width="40"
      height="34"
      rx="3"
      fill="#e0f2fe"
      stroke="#1e293b"
      strokeWidth="2"
    />
    <text x="92" y="184" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>
    <text x="92" y="213" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#102a43">
      B
    </text>

    {/* おもり変位 y（上向き） */}
    <line
      x1="54"
      y1="194"
      x2="54"
      y2="146"
      stroke="#2563eb"
      strokeWidth="2"
      markerEnd="url(#arrow-blue)"
    />
    <text x="41" y="168" fontSize="14.5" fontStyle="italic" fontWeight="700" fill="#2563eb">
      y
    </text>
  </svg>
);

/**
 * 問1-4 図1-3：中心下方 a にばね k が接続された転がり円柱
 */
export const Diagram1_4: React.FC = () => (
  <svg
    viewBox="0 0 360 185"
    className="w-full max-w-[360px] h-auto"
    role="img"
    aria-label="図1-3 中心から距離aだけ下方にばねkを接続した転がり円柱"
  >
    {/* 床 */}
    <rect x="24" y="146" width="300" height="16" fill="url(#hatch)" />
    <line x1="24" y1="146" x2="324" y2="146" stroke="#1e293b" strokeWidth="2.4" />
    {/* 右壁 */}
    <rect x="308" y="34" width="16" height="112" fill="url(#hatch-dark)" />
    <line x1="308" y1="34" x2="308" y2="146" stroke="#1e293b" strokeWidth="2.4" />

    {/* 円柱 */}
    <circle cx="122" cy="92" r="54" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.4" />
    <circle cx="122" cy="92" r="3" fill="#1e293b" />
    <text x="122" y="138" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>

    {/* 半径 r */}
    <line
      x1="122"
      y1="92"
      x2="82"
      y2="128"
      stroke="#475569"
      strokeWidth="1.6"
      markerEnd="url(#dim-arrow)"
    />
    <text x="90" y="109" fontSize="13" fontStyle="italic" fontWeight="700" fill="#334155">
      r
    </text>

    {/* 中心変位 x */}
    <polyline
      points="122,86 122,62 178,62"
      fill="none"
      stroke="#2563eb"
      strokeWidth="2"
      markerEnd="url(#arrow-blue)"
    />
    <text x="186" y="67" fontSize="14.5" fontStyle="italic" fontWeight="700" fill="#2563eb">
      x
    </text>

    {/* 中心から下方 a の接続点とばね */}
    <line x1="122" y1="92" x2="188" y2="92" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3" />
    <circle cx="122" cy="118" r="3.5" fill="#dc2626" />
    <line
      x1="150"
      y1="93"
      x2="150"
      y2="117"
      stroke="#475569"
      strokeWidth="1.5"
      markerStart="url(#dim-arrow)"
      markerEnd="url(#dim-arrow)"
    />
    <text x="157" y="109" fontSize="13" fontStyle="italic" fontWeight="700" fill="#334155">
      a
    </text>

    <polyline
      points={springPointsH(122, 308, 118, 7, 9.5)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="234" y="100" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>
  </svg>
);

/**
 * 問1-5 図1-4：中心固定の円板と滑らかな床の質量ブロック
 */
export const Diagram1_5: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[460px]">
    <svg
      viewBox="0 0 490 190"
      className="w-full max-w-[490px] h-auto"
      role="img"
      aria-label="図1-4 回転ジョイント固定の円板と水平ひも・ばねで接続された質量mの物体"
    >
      {/* 床 */}
      <rect x="20" y="150" width="450" height="16" fill="url(#hatch)" />
      <line x1="20" y1="150" x2="470" y2="150" stroke="#1e293b" strokeWidth="2.4" />
      {/* 左壁・右壁 */}
      <rect x="20" y="34" width="16" height="116" fill="url(#hatch-dark)" />
      <line x1="36" y1="34" x2="36" y2="150" stroke="#1e293b" strokeWidth="2.4" />
      <rect x="454" y="34" width="16" height="116" fill="url(#hatch-dark)" />
      <line x1="454" y1="34" x2="454" y2="150" stroke="#1e293b" strokeWidth="2.4" />

      {/* 円板の回転ジョイント支持台 */}
      <polygon points="122,102 110,150 134,150" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2" />

      {/* 円板 */}
      <circle cx="122" cy="102" r="40" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.3" />
      <circle cx="122" cy="102" r="4" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
      <text x="98" y="132" fontSize="13" fontStyle="italic" fontWeight="700" fill="#0f172a">
        m
      </text>

      {/* 左上ばね（上方 r = y=62） */}
      <polyline
        points={springPointsH(36, 122, 62, 5, 8)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="122" cy="62" r="3.2" fill="#dc2626" />
      <text x="79" y="47" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
        k
      </text>

      {/* 寸法 r（中心〜上端） */}
      <line
        x1="104"
        y1="64"
        x2="104"
        y2="100"
        stroke="#475569"
        strokeWidth="1.4"
        markerStart="url(#dim-arrow)"
        markerEnd="url(#dim-arrow)"
      />
      <text x="94" y="86" fontSize="12" fontStyle="italic" fontWeight="700" fill="#334155">
        r
      </text>

      {/* ひも接続（上方 r/2 = y=82） */}
      <line x1="122" y1="82" x2="262" y2="82" stroke="#1e293b" strokeWidth="2.1" />
      <circle cx="122" cy="82" r="3.2" fill="#dc2626" />
      <line
        x1="142"
        y1="82"
        x2="142"
        y2="102"
        stroke="#475569"
        strokeWidth="1.3"
        markerStart="url(#dim-arrow)"
        markerEnd="url(#dim-arrow)"
      />
      <text x="148" y="96" fontSize="11.5" fontWeight="700" fill="#334155">
        r/2
      </text>
      <text x="200" y="75" textAnchor="middle" fontSize="11" fill="#475569">
        ひも
      </text>

      {/* 滑らかな床の質量 m */}
      <rect
        x="262"
        y="74"
        width="84"
        height="76"
        rx="4"
        fill="#e0f2fe"
        stroke="#1e293b"
        strokeWidth="2.2"
      />
      <text x="304" y="116" textAnchor="middle" fontSize="16" fontStyle="italic" fontWeight="700" fill="#0f172a">
        m
      </text>

      {/* 右ばね */}
      <polyline
        points={springPointsH(346, 454, 112, 5, 8.5)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="400" y="96" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
        k
      </text>

      {/* 変位 x */}
      <polyline
        points="304,68 304,42 356,42"
        fill="none"
        stroke="#2563eb"
        strokeWidth="2"
        markerEnd="url(#arrow-blue)"
      />
      <text x="364" y="47" fontSize="15" fontStyle="italic" fontWeight="700" fill="#2563eb">
        x
      </text>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問1-6 図1-5：段差のある床の2つの転がり円柱 A (r, m) と B (2r, 3m)
 */
export const Diagram1_6: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[480px]">
    <svg
      viewBox="0 0 510 205"
      className="w-full max-w-[510px] h-auto"
      role="img"
      aria-label="図1-5 高さrの段差のある床に置かれた円柱B(3m,2r)と円柱A(m,r)"
    >
      {/* r = 28px とする */}
      {/* 左低い床 y = 160, 右高い床 y = 132 (段差 r=28) */}
      <polygon
        points="20,160 250,160 250,132 490,132 490,178 20,178"
        fill="url(#hatch)"
      />
      <polyline
        points="20,160 250,160 250,132 490,132"
        fill="none"
        stroke="#1e293b"
        strokeWidth="2.4"
      />
      {/* 左右固定壁 */}
      <rect x="20" y="34" width="16" height="126" fill="url(#hatch-dark)" />
      <line x1="36" y1="34" x2="36" y2="160" stroke="#1e293b" strokeWidth="2.4" />
      <rect x="474" y="34" width="16" height="98" fill="url(#hatch-dark)" />
      <line x1="474" y1="34" x2="474" y2="132" stroke="#1e293b" strokeWidth="2.4" />

      {/* 円柱 B: 中心 (182, 104), 半径 2r=56 */}
      <circle cx="182" cy="104" r="56" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.4" />
      <circle cx="182" cy="104" r="3" fill="#1e293b" />
      <text x="182" y="36" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#102a43">
        B (3<tspan fontStyle="italic">m</tspan>)
      </text>
      <text x="150" y="96" fontSize="12.5" fontWeight="700" fill="#334155">
        2<tspan fontStyle="italic">r</tspan>
      </text>
      <line
        x1="182"
        y1="104"
        x2="136"
        y2="72"
        stroke="#475569"
        strokeWidth="1.5"
        markerEnd="url(#dim-arrow)"
      />

      {/* Bの左ばね 3k: 中心下方 r → y = 132 */}
      <polyline
        points={springPointsH(36, 182, 132, 6, 8)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="182" cy="132" r="3.2" fill="#dc2626" />
      <text x="90" y="118" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
        3<tspan fontStyle="italic">k</tspan>
      </text>

      {/* B中心〜下接続点の寸法 r */}
      <line
        x1="196"
        y1="105"
        x2="196"
        y2="131"
        stroke="#475569"
        strokeWidth="1.3"
        markerStart="url(#dim-arrow)"
        markerEnd="url(#dim-arrow)"
      />
      <text x="202" y="122" fontSize="11.5" fontStyle="italic" fontWeight="700" fill="#334155">
        r
      </text>

      {/* 円柱 A: 中心 (326, 104), 半径 r=28 */}
      <circle cx="326" cy="104" r="28" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.4" />
      <circle cx="326" cy="104" r="3" fill="#1e293b" />
      <text x="326" y="64" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#102a43">
        A (<tspan fontStyle="italic">m</tspan>)
      </text>
      <text x="303" y="124" fontSize="11.5" fontStyle="italic" fontWeight="700" fill="#334155">
        r
      </text>

      {/* 水平糸：Bの中心上方 r (y=76) ↔ Aの上端 (y=76) */}
      <line x1="182" y1="76" x2="326" y2="76" stroke="#1e293b" strokeWidth="2.1" />
      <circle cx="182" cy="76" r="3.2" fill="#dc2626" />
      <circle cx="326" cy="76" r="3.2" fill="#dc2626" />
      <text x="254" y="69" textAnchor="middle" fontSize="11" fill="#475569">
        水平な糸
      </text>

      {/* B中心〜上接続点の寸法 r */}
      <line
        x1="170"
        y1="77"
        x2="170"
        y2="103"
        stroke="#475569"
        strokeWidth="1.3"
        markerStart="url(#dim-arrow)"
        markerEnd="url(#dim-arrow)"
      />
      <text x="159" y="94" fontSize="11.5" fontStyle="italic" fontWeight="700" fill="#334155">
        r
      </text>

      {/* Aの右ばね k: 中心 y = 104 */}
      <polyline
        points={springPointsH(326, 474, 104, 6, 8)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="415" y="90" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
        k
      </text>

      {/* 変位 x（Aの中心右向き） */}
      <polyline
        points="326,100 326,42 380,42"
        fill="none"
        stroke="#2563eb"
        strokeWidth="2"
        markerEnd="url(#arrow-blue)"
      />
      <text x="388" y="47" fontSize="14.5" fontStyle="italic" fontWeight="700" fill="#2563eb">
        x
      </text>

      {/* 段差高さ r 表示 */}
      <text x="266" y="150" fontSize="11.5" fill="#475569">
        段差 <tspan fontStyle="italic" fontWeight="700">r</tspan>
      </text>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問1-7 図1-6：天井ばね k と左壁ダッシュポット c 付き転がり円板
 */
export const Diagram1_7: React.FC = () => (
  <svg
    viewBox="0 0 360 240"
    className="w-full max-w-[360px] h-auto"
    role="img"
    aria-label="図1-6 鉛直ばねkと水平ダッシュポットcで接続された転がり円板"
  >
    {/* 天井 */}
    <rect x="130" y="12" width="90" height="14" fill="url(#hatch)" />
    <line x1="130" y1="26" x2="220" y2="26" stroke="#1e293b" strokeWidth="2.4" />
    {/* 床 */}
    <rect x="52" y="196" width="276" height="16" fill="url(#hatch)" />
    <line x1="52" y1="196" x2="328" y2="196" stroke="#1e293b" strokeWidth="2.4" />
    {/* 左壁 */}
    <rect x="38" y="132" width="14" height="64" fill="url(#hatch-dark)" />
    <line x1="52" y1="132" x2="52" y2="196" stroke="#1e293b" strokeWidth="2.4" />

    {/* 円板: 中心 (210, 138), 半径 r=58 */}
    <circle cx="210" cy="138" r="58" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.4" />
    <circle cx="210" cy="138" r="3" fill="#1e293b" />
    <text x="235" y="114" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>

    {/* 鉛直ばね k（中心から左 a=36 → x=174） */}
    <polyline
      points={springPointsV(174, 26, 138, 6, 8.5)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="174" cy="138" r="3.5" fill="#dc2626" />
    <text x="155" y="72" textAnchor="end" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>

    {/* 寸法 a */}
    <line
      x1="176"
      y1="138"
      x2="208"
      y2="138"
      stroke="#475569"
      strokeWidth="1.4"
      markerStart="url(#dim-arrow)"
      markerEnd="url(#dim-arrow)"
    />
    <text x="192" y="130" textAnchor="middle" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#334155">
      a
    </text>

    {/* 水平ダッシュポット c（中心から下 b=32 → y=170） */}
    <DamperH x1={52} x2={210} y={170} h={10} />
    <circle cx="210" cy="170" r="3.5" fill="#dc2626" />
    <text x="118" y="152" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      c
    </text>

    {/* 寸法 b */}
    <line
      x1="210"
      y1="140"
      x2="210"
      y2="168"
      stroke="#475569"
      strokeWidth="1.4"
      markerStart="url(#dim-arrow)"
      markerEnd="url(#dim-arrow)"
    />
    <text x="220" y="159" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#334155">
      b
    </text>

    {/* 半径 r */}
    <line
      x1="210"
      y1="138"
      x2="256"
      y2="173"
      stroke="#475569"
      strokeWidth="1.5"
      markerEnd="url(#dim-arrow)"
    />
    <text x="242" y="150" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#334155">
      r
    </text>

    {/* 変位 x（中心右向き） */}
    <polyline
      points="210,138 302,138"
      fill="none"
      stroke="#2563eb"
      strokeWidth="2"
      markerEnd="url(#arrow-blue)"
    />
    <text x="310" y="143" fontSize="14.5" fontStyle="italic" fontWeight="700" fill="#2563eb">
      x
    </text>
  </svg>
);

/**
 * 問1-8 図1-7：3小球 A, B, C と軽い棒・3ばねによる3自由度系
 */
export const Diagram1_8: React.FC = () => (
  <svg
    viewBox="0 0 360 245"
    className="w-full max-w-[360px] h-auto"
    role="img"
    aria-label="図1-7 天井から吊るされた小球A・Bを長さ3aの棒で結び、点Dから小球Cを吊るした系"
  >
    {/* 天井 */}
    <rect x="60" y="12" width="240" height="14" fill="url(#hatch)" />
    <line x1="60" y1="26" x2="300" y2="26" stroke="#1e293b" strokeWidth="2.4" />

    {/* 左右の鉛直ばね k */}
    <polyline
      points={springPointsV(105, 26, 102, 5, 8)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="86" y="68" textAnchor="end" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>

    <polyline
      points={springPointsV(255, 26, 102, 5, 8)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="274" y="68" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>

    {/* 棒 AB（長さ 3a = 150px, 点Dは x = 105 + 50 = 155） */}
    <line x1="105" y1="102" x2="255" y2="102" stroke="#1e293b" strokeWidth="4" />

    {/* 寸法 a / 2a */}
    <line
      x1="107"
      y1="86"
      x2="153"
      y2="86"
      stroke="#475569"
      strokeWidth="1.4"
      markerStart="url(#dim-arrow)"
      markerEnd="url(#dim-arrow)"
    />
    <text x="130" y="80" textAnchor="middle" fontSize="12" fontStyle="italic" fontWeight="700" fill="#334155">
      a
    </text>
    <line
      x1="157"
      y1="86"
      x2="253"
      y2="86"
      stroke="#475569"
      strokeWidth="1.4"
      markerStart="url(#dim-arrow)"
      markerEnd="url(#dim-arrow)"
    />
    <text x="205" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">
      2<tspan fontStyle="italic">a</tspan>
    </text>

    {/* 点 D とばね k・小球 C */}
    <circle cx="155" cy="102" r="4" fill="#dc2626" />
    <text x="148" y="121" textAnchor="end" fontSize="12.5" fontWeight="700" fill="#102a43">
      D
    </text>
    <polyline
      points={springPointsV(155, 102, 188, 5, 8)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="172" y="150" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>

    {/* 小球 A, B, C */}
    <circle cx="105" cy="102" r="14" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <text x="105" y="107" textAnchor="middle" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>
    <text x="105" y="132" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#102a43">
      A
    </text>

    <circle cx="255" cy="102" r="14" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <text x="255" y="107" textAnchor="middle" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>
    <text x="255" y="132" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#102a43">
      B
    </text>

    <circle cx="155" cy="198" r="14" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <text x="155" y="203" textAnchor="middle" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>
    <text x="155" y="229" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#102a43">
      C
    </text>

    {/* 変位 x1, x2, x3（下向き） */}
    <polyline
      points="87,102 68,102 68,136"
      fill="none"
      stroke="#2563eb"
      strokeWidth="1.9"
      markerEnd="url(#arrow-blue)"
    />
    <text x="58" y="130" textAnchor="end" fontSize="13" fontWeight="700" fill="#2563eb">
      <tspan fontStyle="italic">x</tspan>
      <tspan dy="3" fontSize="9.5">1</tspan>
    </text>

    <polyline
      points="273,102 292,102 292,136"
      fill="none"
      stroke="#2563eb"
      strokeWidth="1.9"
      markerEnd="url(#arrow-blue)"
    />
    <text x="300" y="130" fontSize="13" fontWeight="700" fill="#2563eb">
      <tspan fontStyle="italic">x</tspan>
      <tspan dy="3" fontSize="9.5">2</tspan>
    </text>

    <polyline
      points="173,198 194,198 194,228"
      fill="none"
      stroke="#2563eb"
      strokeWidth="1.9"
      markerEnd="url(#arrow-blue)"
    />
    <text x="202" y="224" fontSize="13" fontWeight="700" fill="#2563eb">
      <tspan fontStyle="italic">x</tspan>
      <tspan dy="3" fontSize="9.5">3</tspan>
    </text>
  </svg>
);
