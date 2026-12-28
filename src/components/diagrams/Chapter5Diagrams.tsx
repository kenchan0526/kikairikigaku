import React from 'react';
import { ScrollableSvgBox } from '../common/ScrollableSvgBox';

/** 水平コイルばねの polyline points を生成 */
function springPointsH(
  x1: number,
  x2: number,
  y: number,
  coils = 6,
  amp = 8.5
): string {
  const lead = Math.min(12, Math.abs(x2 - x1) * 0.16);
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
  amp = 8
): string {
  const lead = Math.min(10, Math.abs(y2 - y1) * 0.16);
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
}> = ({ x1, x2, y, h = 9 }) => {
  const mid = (x1 + x2) / 2;
  const cylLeft = mid - 12;
  const cylRight = mid + 12;
  const pistonX = mid - 1;
  return (
    <g stroke="#1e293b" strokeWidth="1.9" fill="none" strokeLinecap="round">
      <line x1={x1} y1={y} x2={pistonX} y2={y} />
      <line x1={pistonX} y1={y - h + 3} x2={pistonX} y2={y + h - 3} />
      <polyline
        points={`${cylLeft},${y - h} ${cylRight},${y - h} ${cylRight},${y + h} ${cylLeft},${y + h}`}
      />
      <line x1={cylRight} y1={y} x2={x2} y2={y} />
    </g>
  );
};

/** 鉛直粘性ダンパ（ダッシュポット） */
const DamperV: React.FC<{
  x: number;
  y1: number;
  y2: number;
  w?: number;
}> = ({ x, y1, y2, w = 8 }) => {
  const mid = (y1 + y2) / 2;
  const cylTop = mid - 10;
  const cylBot = mid + 10;
  const pistonY = mid - 1;
  return (
    <g stroke="#1e293b" strokeWidth="1.9" fill="none" strokeLinecap="round">
      <line x1={x} y1={y1} x2={x} y2={pistonY} />
      <line x1={x - w + 3} y1={pistonY} x2={x + w - 3} y2={pistonY} />
      <polyline
        points={`${x - w},${cylTop} ${x - w},${cylBot} ${x + w},${cylBot} ${x + w},${cylTop}`}
      />
      <line x1={x} y1={cylBot} x2={x} y2={y2} />
    </g>
  );
};

/**
 * 問3-1 図3-1：3ばね直列・2質点系
 */
export const Diagram3_1: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[440px]">
    <svg
      viewBox="0 0 460 130"
      className="w-full max-w-[460px] h-auto"
      role="img"
      aria-label="図3-1 3つのばねk1,k2,k3と2つの質量m1,m2を直列に接続した2自由度振動系"
    >
      {/* 床 */}
      <rect x="20" y="96" width="420" height="16" fill="url(#hatch)" />
      <line x1="20" y1="96" x2="440" y2="96" stroke="#1e293b" strokeWidth="2.2" />
      {/* 左・右壁 */}
      <rect x="20" y="24" width="16" height="72" fill="url(#hatch-dark)" />
      <line x1="36" y1="24" x2="36" y2="96" stroke="#1e293b" strokeWidth="2.2" />
      <rect x="424" y="24" width="16" height="72" fill="url(#hatch-dark)" />
      <line x1="424" y1="24" x2="424" y2="96" stroke="#1e293b" strokeWidth="2.2" />

      {/* k1 */}
      <polyline
        points={springPointsH(36, 120, 62, 5, 10)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="78" y="42" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
        <tspan fontStyle="italic">k</tspan>
        <tspan dy="3" fontSize="10">1</tspan>
      </text>

      {/* m1 */}
      <rect x="120" y="38" width="66" height="46" rx="3" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.1" />
      <text x="153" y="67" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">
        <tspan fontStyle="italic">m</tspan>
        <tspan dy="3" fontSize="10.5">1</tspan>
      </text>
      <circle cx="136" cy="90" r="6" fill="#fff" stroke="#1e293b" strokeWidth="1.9" />
      <circle cx="170" cy="90" r="6" fill="#fff" stroke="#1e293b" strokeWidth="1.9" />

      {/* k2 */}
      <polyline
        points={springPointsH(186, 272, 62, 5, 10)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="229" y="42" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
        <tspan fontStyle="italic">k</tspan>
        <tspan dy="3" fontSize="10">2</tspan>
      </text>

      {/* m2 */}
      <rect x="272" y="38" width="66" height="46" rx="3" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.1" />
      <text x="305" y="67" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">
        <tspan fontStyle="italic">m</tspan>
        <tspan dy="3" fontSize="10.5">2</tspan>
      </text>
      <circle cx="288" cy="90" r="6" fill="#fff" stroke="#1e293b" strokeWidth="1.9" />
      <circle cx="322" cy="90" r="6" fill="#fff" stroke="#1e293b" strokeWidth="1.9" />

      {/* k3 */}
      <polyline
        points={springPointsH(338, 424, 62, 5, 10)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="381" y="42" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
        <tspan fontStyle="italic">k</tspan>
        <tspan dy="3" fontSize="10">3</tspan>
      </text>

      <text x="230" y="124" textAnchor="middle" fontSize="11.5" fill="#475569">
        ばね伸び：k₁ の伸び δ₁、k₂ の伸び δ₂（m₁ の変位は δ₁、m₂ の変位は δ₁+δ₂）
      </text>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問3-2 問題図：図3-2 発電機・防振ゴム・鉄板・防振ゴム・床
 */
export const Diagram3_2Problem: React.FC = () => (
  <svg
    viewBox="0 0 320 175"
    className="w-full max-w-[320px] h-auto"
    role="img"
    aria-label="図3-2 床の上に防振ゴム、鉄板、防振ゴム、発電機の順に積層した構造"
  >
    {/* 床 */}
    <rect x="65" y="140" width="160" height="16" fill="url(#hatch)" />
    <line x1="65" y1="140" x2="225" y2="140" stroke="#1e293b" strokeWidth="2.4" />

    {/* 下の防振ゴム */}
    <rect x="92" y="122" width="106" height="18" fill="#cbd5e1" stroke="#1e293b" strokeWidth="1.6" />
    {/* 鉄板 */}
    <rect x="78" y="106" width="134" height="16" fill="#f8fafc" stroke="#1e293b" strokeWidth="2" />
    {/* 上の防振ゴム */}
    <rect x="92" y="88" width="106" height="18" fill="#cbd5e1" stroke="#1e293b" strokeWidth="1.6" />
    {/* 発電機 */}
    <rect x="86" y="28" width="118" height="60" rx="2" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />

    {/* 引出し線とラベル */}
    <text x="64" y="62" textAnchor="end" fontSize="13.5" fontWeight="700" fill="#0f172a">
      発電機
    </text>
    <text x="64" y="118" textAnchor="end" fontSize="13" fontWeight="700" fill="#0f172a">
      鉄板
    </text>
    <line x1="198" y1="97" x2="246" y2="112" stroke="#475569" strokeWidth="1.4" />
    <line x1="198" y1="131" x2="246" y2="112" stroke="#475569" strokeWidth="1.4" />
    <text x="252" y="117" fontSize="13" fontWeight="700" fill="#0f172a">
      ゴム
    </text>
    <text x="145" y="170" textAnchor="middle" fontSize="11" fill="#64748b">
      鉄板は剛体とみなす
    </text>
  </svg>
);

/**
 * 問3-2 解答図（配布解答集 p.9 忠実再現）：
 * 発電機（上ブロック）、ばね＋ダンパ並列、鉄板（下ブロック）、ばね＋ダンパ並列、床。
 * 配布解答図では発電機から上向きの二重線風矢印と P₀cosωt が描かれている。
 */
export const Diagram3_2Answer: React.FC = () => (
  <svg
    viewBox="0 0 300 245"
    className="w-full max-w-[300px] h-auto"
    role="img"
    aria-label="問3-2 解答図 発電機と鉄板をそれぞればねとダンパの並列要素で支持した2自由度上下振動モデル"
  >
    {/* 発電機（上の剛体ブロック） */}
    <rect x="70" y="54" width="120" height="50" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2" />
    <text x="130" y="84" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
      発電機
    </text>

    {/* 起振力矢印 P0 cos ωt（解答集 p.9 再現） */}
    <g stroke="#dc2626" strokeWidth="1.8" fill="none">
      <line x1="126" y1="54" x2="126" y2="24" />
      <line x1="134" y1="54" x2="134" y2="24" />
      <polygon points="120,27 130,10 140,27" fill="#fff" stroke="#dc2626" strokeWidth="1.8" />
    </g>
    <text x="148" y="29" fontSize="13.5" fontWeight="700" fill="#dc2626">
      <tspan fontStyle="italic">P</tspan>
      <tspan dy="3" fontSize="9.5">0</tspan>
      <tspan dy="-3">cos</tspan>
      <tspan fontStyle="italic">ωt</tspan>
    </text>

    {/* 上段：ばね＋ダンパ並列 */}
    <polyline
      points={springPointsV(105, 104, 146, 5, 7)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <DamperV x={155} y1={104} y2={146} w={8} />

    {/* 鉄板（下の剛体ブロック） */}
    <rect x="70" y="146" width="120" height="26" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2" />
    <text x="130" y="164" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
      鉄板
    </text>

    {/* 下段：ばね＋ダンパ並列 */}
    <polyline
      points={springPointsV(105, 172, 214, 5, 7)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <DamperV x={155} y1={172} y2={214} w={8} />

    {/* 固定床 */}
    <rect x="52" y="214" width="156" height="16" fill="url(#hatch-dark)" />
    <line x1="52" y1="214" x2="208" y2="214" stroke="#1e293b" strokeWidth="2.4" />
  </svg>
);

/**
 * 問3-3 図3-3：転がり円柱 m1 と台車 m2（c1, k1, k2, c2）
 */
export const Diagram3_3: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[460px]">
    <svg
      viewBox="0 0 490 215"
      className="w-full max-w-[490px] h-auto"
      role="img"
      aria-label="図3-3 円柱m1と台車m2をばねk1と粘性減衰器c1,c2、ばねk2で接続した系"
    >
      {/* 下の床（円柱） */}
      <rect x="30" y="178" width="230" height="14" fill="url(#hatch)" />
      <line x1="30" y1="178" x2="260" y2="178" stroke="#1e293b" strokeWidth="2.2" />
      {/* 左壁 */}
      <rect x="20" y="100" width="14" height="78" fill="url(#hatch-dark)" />
      <line x1="34" y1="100" x2="34" y2="178" stroke="#1e293b" strokeWidth="2.2" />

      {/* 円柱 m1: 中心 (154, 134), r=44 */}
      <circle cx="154" cy="134" r="44" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.3" />
      <circle cx="154" cy="134" r="3" fill="#1e293b" />
      <text x="115" y="100" fontSize="13.5" fontWeight="700" fill="#0f172a">
        <tspan fontStyle="italic">m</tspan>
        <tspan dy="3" fontSize="10">1</tspan>
      </text>

      {/* c1（中心下方 r/2 = y=156） */}
      <DamperH x1={34} x2={154} y={156} h={9} />
      <circle cx="154" cy="156" r="3" fill="#dc2626" />
      <text x="86" y="139" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
        <tspan fontStyle="italic">c</tspan>
        <tspan dy="3" fontSize="10">1</tspan>
      </text>

      {/* 寸法 r/2 */}
      <line x1="168" y1="135" x2="168" y2="155" stroke="#475569" strokeWidth="1.3" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
      <text x="174" y="149" fontSize="11.5" fontWeight="700" fill="#334155">r/2</text>

      {/* 半径 r */}
      <line x1="154" y1="134" x2="121" y2="156" stroke="#475569" strokeWidth="1.4" markerEnd="url(#dim-arrow)" />
      <text x="128" y="142" fontSize="12" fontStyle="italic" fontWeight="700" fill="#334155">r</text>

      {/* 変位 x1 */}
      <line x1="154" y1="134" x2="210" y2="134" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
      <text x="215" y="139" fontSize="14" fontWeight="700" fill="#2563eb">
        <tspan fontStyle="italic">x</tspan>
        <tspan dy="3" fontSize="10">1</tspan>
      </text>

      {/* 時計回り回転角 θ */}
      <path d="M 184 146 A 32 32 0 0 1 168 164" fill="none" stroke="#059669" strokeWidth="2" markerEnd="url(#arrow-emerald)" />
      <text x="184" y="166" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#059669">θ</text>

      {/* 上の床（台車 m2） */}
      <rect x="278" y="114" width="190" height="14" fill="url(#hatch)" />
      <line x1="278" y1="114" x2="468" y2="114" stroke="#1e293b" strokeWidth="2.2" />
      {/* 右壁 */}
      <rect x="458" y="34" width="14" height="80" fill="url(#hatch-dark)" />
      <line x1="458" y1="34" x2="458" y2="114" stroke="#1e293b" strokeWidth="2.2" />

      {/* ばね k1（円柱上縁 y=90 から台車） */}
      <line x1="154" y1="90" x2="178" y2="90" stroke="#1e293b" strokeWidth="2" />
      <circle cx="154" cy="90" r="3" fill="#dc2626" />
      <polyline
        points={springPointsH(178, 290, 90, 5, 9)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="234" y="72" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0f172a">
        <tspan fontStyle="italic">k</tspan>
        <tspan dy="3" fontSize="10">1</tspan>
      </text>

      {/* 台車 m2 */}
      <rect x="290" y="64" width="66" height="38" rx="3" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.1" />
      <text x="323" y="88" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#0f172a">
        <tspan fontStyle="italic">m</tspan>
        <tspan dy="3" fontSize="10">2</tspan>
      </text>
      <circle cx="306" cy="108" r="5.5" fill="#fff" stroke="#1e293b" strokeWidth="1.8" />
      <circle cx="340" cy="108" r="5.5" fill="#fff" stroke="#1e293b" strokeWidth="1.8" />

      {/* x2 */}
      <polyline points="323,59 323,36 364,36" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
      <text x="370" y="41" fontSize="14" fontWeight="700" fill="#2563eb">
        <tspan fontStyle="italic">x</tspan>
        <tspan dy="3" fontSize="10">2</tspan>
      </text>

      {/* 右並列：k2（上）と c2（下） */}
      <polyline
        points={springPointsH(356, 458, 70, 5, 8)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="407" y="53" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
        <tspan fontStyle="italic">k</tspan>
        <tspan dy="3" fontSize="10">2</tspan>
      </text>
      <DamperH x1={356} x2={458} y={96} h={8} />
      <text x="407" y="124" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
        <tspan fontStyle="italic">c</tspan>
        <tspan dy="3" fontSize="10">2</tspan>
      </text>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問3-4 図3-4：ばね付き台車 A と吊り下げ振り子 B
 */
export const Diagram3_4: React.FC = () => (
  <svg
    viewBox="0 0 320 220"
    className="w-full max-w-[320px] h-auto"
    role="img"
    aria-label="図3-4 ばねkで壁と接続された台車Aと糸で吊るされたおもりB"
  >
    {/* 床 */}
    <rect x="26" y="112" width="268" height="14" fill="url(#hatch)" />
    <line x1="26" y1="112" x2="294" y2="112" stroke="#1e293b" strokeWidth="2.2" />
    {/* 左壁 */}
    <rect x="26" y="34" width="14" height="78" fill="url(#hatch-dark)" />
    <line x1="40" y1="34" x2="40" y2="112" stroke="#1e293b" strokeWidth="2.2" />

    {/* ばね k */}
    <polyline
      points={springPointsH(40, 134, 78, 5, 9)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="87" y="60" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">k</text>

    {/* 台車 A */}
    <rect x="134" y="54" width="76" height="46" rx="3" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <text x="128" y="47" fontSize="13.5" fontWeight="700" fill="#102a43">A</text>
    <text x="155" y="76" fontSize="13.5" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">m</tspan>
      <tspan dy="3" fontSize="9.5">1</tspan>
    </text>
    <circle cx="152" cy="106" r="6" fill="#fff" stroke="#1e293b" strokeWidth="2" />
    <circle cx="192" cy="106" r="6" fill="#fff" stroke="#1e293b" strokeWidth="2" />

    {/* x1 */}
    <polyline points="172,49 172,26 218,26" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
    <text x="224" y="31" fontSize="14" fontWeight="700" fill="#2563eb">
      <tspan fontStyle="italic">x</tspan>
      <tspan dy="3" fontSize="10">1</tspan>
    </text>

    {/* 支点と鉛直基準破線 */}
    <circle cx="172" cy="84" r="3.5" fill="#1e293b" />
    <line x1="172" y1="84" x2="172" y2="195" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 4" />

    {/* 糸とおもり B */}
    <line x1="172" y1="84" x2="210" y2="180" stroke="#1e293b" strokeWidth="2.1" />
    <circle cx="210" cy="180" r="14" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.1" />
    <text x="231" y="182" fontSize="13" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">m</tspan>
      <tspan dy="3" fontSize="9.5">2</tspan>
    </text>
    <text x="210" y="211" textAnchor="middle" fontSize="13" fontWeight="700" fill="#102a43">B</text>
    <text x="200" y="146" fontSize="13" fontStyle="italic" fontWeight="700" fill="#334155">l</text>

    {/* 角度 θ（反時計回り） */}
    <path d="M 172 150 A 66 66 0 0 0 194 146" fill="none" stroke="#059669" strokeWidth="1.8" markerEnd="url(#arrow-emerald)" />
    <text x="176" y="167" fontSize="13" fontStyle="italic" fontWeight="700" fill="#059669">θ</text>
  </svg>
);

/**
 * 問3-5 図3-5：転がり円板 2m と倒立棒・錘 m
 */
export const Diagram3_5: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[460px]">
    <svg
      viewBox="0 0 490 210"
      className="w-full max-w-[490px] h-auto"
      role="img"
      aria-label="図3-5 転がり円板2mと回転ジョイントで固定された倒立棒の錘mがばねkで接続された系"
    >
      {/* 床 */}
      <rect x="20" y="176" width="450" height="16" fill="url(#hatch)" />
      <line x1="20" y1="176" x2="470" y2="176" stroke="#1e293b" strokeWidth="2.3" />
      {/* 左右壁 */}
      <rect x="20" y="40" width="14" height="136" fill="url(#hatch-dark)" />
      <line x1="34" y1="40" x2="34" y2="176" stroke="#1e293b" strokeWidth="2.3" />
      <rect x="456" y="40" width="14" height="136" fill="url(#hatch-dark)" />
      <line x1="456" y1="40" x2="456" y2="176" stroke="#1e293b" strokeWidth="2.3" />

      {/* 円板 2m: 中心 (160, 128), r=48 */}
      <circle cx="160" cy="128" r="48" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.3" />
      <circle cx="160" cy="128" r="3" fill="#1e293b" />
      <text x="122" y="76" fontSize="13.5" fontWeight="700" fill="#0f172a">
        2<tspan fontStyle="italic">m</tspan>
      </text>
      <line x1="160" y1="128" x2="128" y2="164" stroke="#475569" strokeWidth="1.4" markerEnd="url(#dim-arrow)" />
      <text x="148" y="156" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#334155">r</text>

      {/* 左ばね k */}
      <polyline points={springPointsH(34, 160, 128, 5, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
      <text x="90" y="110" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">k</text>

      {/* x1 */}
      <polyline points="160,122 160,104 206,104" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
      <text x="212" y="109" fontSize="14" fontWeight="700" fill="#2563eb">
        <tspan fontStyle="italic">x</tspan>
        <tspan dy="3" fontSize="10">1</tspan>
      </text>

      {/* 棒（x=330, 床 y=176 〜 y=44 -> l=132） */}
      <line x1="330" y1="176" x2="330" y2="44" stroke="#1e293b" strokeWidth="3" />
      <circle cx="330" cy="176" r="5" fill="#fff" stroke="#1e293b" strokeWidth="2" />
      <circle cx="330" cy="44" r="14" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.1" />
      <text x="330" y="49" textAnchor="middle" fontSize="13" fontStyle="italic" fontWeight="700" fill="#0f172a">m</text>

      {/* x2 */}
      <polyline points="330,28 330,18 378,18" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
      <text x="384" y="23" fontSize="14" fontWeight="700" fill="#2563eb">
        <tspan fontStyle="italic">x</tspan>
        <tspan dy="3" fontSize="10">2</tspan>
      </text>

      {/* 中央ばね k（円板上縁 y=80 〜 棒高さ a） */}
      <polyline points={springPointsH(160, 330, 80, 7, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="160" cy="80" r="3" fill="#dc2626" />
      <text x="245" y="64" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">k</text>

      {/* 右ばね k（棒高さ b = y=132） */}
      <polyline points={springPointsH(330, 456, 132, 5, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
      <text x="394" y="114" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">k</text>

      {/* 寸法 l, a, b */}
      <line x1="354" y1="45" x2="354" y2="175" stroke="#475569" strokeWidth="1.2" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
      <text x="360" y="96" fontSize="12" fontStyle="italic" fontWeight="700" fill="#334155">l</text>
      <line x1="308" y1="81" x2="308" y2="175" stroke="#475569" strokeWidth="1.2" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
      <text x="296" y="138" fontSize="12" fontStyle="italic" fontWeight="700" fill="#334155">a</text>
      <line x1="342" y1="133" x2="342" y2="175" stroke="#475569" strokeWidth="1.2" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
      <text x="348" y="160" fontSize="12" fontStyle="italic" fontWeight="700" fill="#334155">b</text>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問3-6 図3-6：ばねで接続された2本の倒立振り子棒
 */
export const Diagram3_6: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[460px]">
    <svg
      viewBox="0 0 490 215"
      className="w-full max-w-[490px] h-auto"
      role="img"
      aria-label="図3-6 錘m1,m2の付いた2本の軽い棒をばねk1,k2,k3で接続した2自由度系"
    >
      {/* 段差床 */}
      <polygon points="20,164 260,164 260,188 470,188 470,202 20,202" fill="url(#hatch)" />
      <polyline points="20,164 260,164 260,188 470,188" fill="none" stroke="#1e293b" strokeWidth="2.3" />
      {/* 左右壁 */}
      <rect x="20" y="38" width="14" height="126" fill="url(#hatch-dark)" />
      <line x1="34" y1="38" x2="34" y2="164" stroke="#1e293b" strokeWidth="2.2" />
      <rect x="456" y="38" width="14" height="150" fill="url(#hatch-dark)" />
      <line x1="456" y1="38" x2="456" y2="188" stroke="#1e293b" strokeWidth="2.2" />

      {/* 左棒：支点 (156,164)、上端 (156,42) -> d2=122 */}
      <line x1="156" y1="164" x2="156" y2="42" stroke="#1e293b" strokeWidth="3" />
      <circle cx="156" cy="164" r="4.5" fill="#fff" stroke="#1e293b" strokeWidth="2" />
      <circle cx="156" cy="84" r="13" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2" />
      <text x="156" y="89" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
        <tspan fontStyle="italic">m</tspan><tspan dy="2" fontSize="8.5">1</tspan>
      </text>

      {/* k1（d1 -> y=126） */}
      <polyline points={springPointsH(34, 156, 126, 5, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
      <text x="95" y="109" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
        <tspan fontStyle="italic">k</tspan><tspan dy="3" fontSize="9.5">1</tspan>
      </text>

      {/* 右棒：支点 (334,188)、上端 (334,42) -> d3=146 */}
      <line x1="334" y1="188" x2="334" y2="42" stroke="#1e293b" strokeWidth="3" />
      <circle cx="334" cy="188" r="4.5" fill="#fff" stroke="#1e293b" strokeWidth="2" />
      <circle cx="334" cy="136" r="13" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2" />
      <text x="334" y="141" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
        <tspan fontStyle="italic">m</tspan><tspan dy="2" fontSize="8.5">2</tspan>
      </text>

      {/* k2（上端 y=42） */}
      <polyline points={springPointsH(156, 334, 42, 7, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
      <text x="245" y="25" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
        <tspan fontStyle="italic">k</tspan><tspan dy="3" fontSize="9.5">2</tspan>
      </text>

      {/* k3（d4 -> y=102） */}
      <polyline points={springPointsH(334, 456, 102, 5, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
      <text x="395" y="85" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
        <tspan fontStyle="italic">k</tspan><tspan dy="3" fontSize="9.5">3</tspan>
      </text>

      {/* θ1, θ2（時計回り） */}
      <path d="M 140 132 A 34 34 0 0 1 156 128" fill="none" stroke="#059669" strokeWidth="1.7" markerEnd="url(#arrow-emerald)" />
      <text x="128" y="148" fontSize="12" fontWeight="700" fill="#059669">
        <tspan fontStyle="italic">θ</tspan><tspan dy="2" fontSize="9">1</tspan>
      </text>
      <path d="M 318 158 A 34 34 0 0 1 334 154" fill="none" stroke="#059669" strokeWidth="1.7" markerEnd="url(#arrow-emerald)" />
      <text x="306" y="174" fontSize="12" fontWeight="700" fill="#059669">
        <tspan fontStyle="italic">θ</tspan><tspan dy="2" fontSize="9">2</tspan>
      </text>

      {/* 寸法線 */}
      <line x1="60" y1="127" x2="60" y2="163" stroke="#475569" strokeWidth="1.2" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
      <text x="44" y="149" fontSize="11" fontWeight="700" fill="#334155">d₁</text>
      <line x1="176" y1="85" x2="176" y2="163" stroke="#475569" strokeWidth="1.2" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
      <text x="181" y="128" fontSize="11" fontWeight="700" fill="#334155">l₁</text>
      <line x1="196" y1="43" x2="196" y2="163" stroke="#475569" strokeWidth="1.2" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
      <text x="201" y="88" fontSize="11" fontWeight="700" fill="#334155">d₂</text>

      <line x1="296" y1="43" x2="296" y2="187" stroke="#475569" strokeWidth="1.2" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
      <text x="278" y="96" fontSize="11" fontWeight="700" fill="#334155">d₃</text>
      <line x1="354" y1="137" x2="354" y2="187" stroke="#475569" strokeWidth="1.2" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
      <text x="359" y="166" fontSize="11" fontWeight="700" fill="#334155">l₂</text>
      <line x1="378" y1="103" x2="378" y2="187" stroke="#475569" strokeWidth="1.2" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
      <text x="383" y="148" fontSize="11" fontWeight="700" fill="#334155">d₄</text>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問3-7 図3-7：質量無視の台車と倒立棒（2ばね壁接続）
 */
export const Diagram3_7: React.FC = () => (
  <svg
    viewBox="0 0 340 215"
    className="w-full max-w-[340px] h-auto"
    role="img"
    aria-label="図3-7 台車上の長さ3aの棒を2本のばねkで壁に接続した2自由度系"
  >
    {/* 床 */}
    <rect x="20" y="176" width="300" height="14" fill="url(#hatch)" />
    <line x1="20" y1="176" x2="320" y2="176" stroke="#1e293b" strokeWidth="2.3" />
    {/* 左壁 */}
    <rect x="20" y="34" width="14" height="142" fill="url(#hatch-dark)" />
    <line x1="34" y1="34" x2="34" y2="176" stroke="#1e293b" strokeWidth="2.2" />

    {/* 台車（質量無視） */}
    <rect x="172" y="156" width="52" height="10" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2" />
    <circle cx="182" cy="171" r="4.5" fill="#fff" stroke="#1e293b" strokeWidth="1.8" />
    <circle cx="214" cy="171" r="4.5" fill="#fff" stroke="#1e293b" strokeWidth="1.8" />
    <line x1="224" y1="161" x2="262" y2="161" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
    <text x="268" y="166" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>

    {/* 鉛直基準線 */}
    <line x1="198" y1="156" x2="198" y2="28" stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 4" />

    {/* 棒（少し左へ傾けた図：支点(198,156)、上端(164,36)） */}
    <line x1="198" y1="156" x2="164" y2="36" stroke="#1e293b" strokeWidth="3" />
    <circle cx="198" cy="156" r="4" fill="#fff" stroke="#1e293b" strokeWidth="2" />
    <circle cx="164" cy="36" r="12" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2" />
    <text x="164" y="40" textAnchor="middle" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#0f172a">m</text>

    {/* 回転角 θ（反時計回り） */}
    <path d="M 198 78 A 78 78 0 0 0 177 81" fill="none" stroke="#059669" strokeWidth="1.8" markerEnd="url(#arrow-emerald)" />
    <text x="206" y="72" fontSize="13" fontStyle="italic" fontWeight="700" fill="#059669">θ</text>

    {/* ばね2本（高さ a -> y=116、高さ 2a -> y=76） */}
    <polyline points={springPointsH(34, 187, 116, 6, 8)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <text x="98" y="102" textAnchor="middle" fontSize="13" fontStyle="italic" fontWeight="700" fill="#0f172a">k</text>
    <polyline points={springPointsH(34, 175, 76, 6, 8)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <text x="98" y="61" textAnchor="middle" fontSize="13" fontStyle="italic" fontWeight="700" fill="#0f172a">k</text>

    {/* 高さ寸法 a, a, a */}
    <g stroke="#475569" strokeWidth="1.2">
      <line x1="252" y1="36" x2="252" y2="76" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
      <line x1="252" y1="76" x2="252" y2="116" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
      <line x1="252" y1="116" x2="252" y2="156" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
    </g>
    <text x="261" y="60" fontSize="12" fontStyle="italic" fontWeight="700" fill="#334155">a</text>
    <text x="261" y="100" fontSize="12" fontStyle="italic" fontWeight="700" fill="#334155">a</text>
    <text x="261" y="140" fontSize="12" fontStyle="italic" fontWeight="700" fill="#334155">a</text>
  </svg>
);

/**
 * 問3-8 図3-8：天井2ばね・床1ばねで支持された円柱
 */
export const Diagram3_8: React.FC = () => (
  <svg
    viewBox="0 0 280 235"
    className="w-full max-w-[280px] h-auto"
    role="img"
    aria-label="図3-8 円柱の左右縁をばね2k,kで天井に、中心をばねkで床に接続した2自由度系"
  >
    {/* 天井 */}
    <rect x="65" y="14" width="150" height="14" fill="url(#hatch)" />
    <line x1="65" y1="28" x2="215" y2="28" stroke="#1e293b" strokeWidth="2.3" />
    {/* 床 */}
    <rect x="65" y="204" width="150" height="14" fill="url(#hatch)" />
    <line x1="65" y1="204" x2="215" y2="204" stroke="#1e293b" strokeWidth="2.3" />

    {/* 円柱：中心 (140, 114), r=46 */}
    <circle cx="140" cy="114" r="46" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.3" />
    <circle cx="140" cy="114" r="3" fill="#1e293b" />

    {/* 左天井ばね 2k */}
    <polyline points={springPointsV(94, 28, 114, 6, 8)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="94" cy="114" r="3" fill="#dc2626" />
    <text x="72" y="72" textAnchor="end" fontSize="13.5" fontWeight="700" fill="#0f172a">
      2<tspan fontStyle="italic">k</tspan>
    </text>

    {/* 右天井ばね k */}
    <polyline points={springPointsV(186, 28, 114, 6, 8)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="186" cy="114" r="3" fill="#dc2626" />
    <text x="206" y="72" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">k</text>

    {/* 下床ばね k */}
    <polyline points={springPointsV(140, 160, 204, 4, 8)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <text x="122" y="187" textAnchor="end" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">k</text>

    {/* 上向き変位 x */}
    <polyline points="140,114 166,114 166,80" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
    <text x="166" y="74" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>

    {/* 反時計回り回転角 θ */}
    <path d="M 118 110 A 24 24 0 0 0 124 132" fill="none" stroke="#059669" strokeWidth="1.9" markerEnd="url(#arrow-emerald)" />
    <text x="108" y="138" fontSize="13" fontStyle="italic" fontWeight="700" fill="#059669">θ</text>

    {/* 半径 r とラベル m, J */}
    <line x1="140" y1="114" x2="170" y2="147" stroke="#475569" strokeWidth="1.5" markerEnd="url(#dim-arrow)" />
    <text x="147" y="142" fontSize="12" fontStyle="italic" fontWeight="700" fill="#334155">r</text>
    <text x="192" y="142" fontSize="13" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">m</tspan>, <tspan fontStyle="italic">J</tspan>
    </text>
  </svg>
);

/**
 * 問3-9 図3-9：自由台車 A と壁ばね付き振り子 B
 */
export const Diagram3_9: React.FC = () => (
  <svg
    viewBox="0 0 320 220"
    className="w-full max-w-[320px] h-auto"
    role="img"
    aria-label="図3-9 台車Aから吊るされたおもりBをばねkで右壁に接続した2自由度系"
  >
    {/* 床 */}
    <rect x="42" y="112" width="172" height="14" fill="url(#hatch)" />
    <line x1="42" y1="112" x2="214" y2="112" stroke="#1e293b" strokeWidth="2.2" />

    {/* 右壁 */}
    <rect x="278" y="140" width="14" height="68" fill="url(#hatch-dark)" />
    <line x1="278" y1="140" x2="278" y2="208" stroke="#1e293b" strokeWidth="2.2" />

    {/* 台車 A */}
    <rect x="82" y="54" width="76" height="46" rx="3" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <text x="72" y="48" fontSize="13.5" fontWeight="700" fill="#102a43">A</text>
    <text x="102" y="76" fontSize="13.5" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">m</tspan><tspan dy="3" fontSize="9.5">1</tspan>
    </text>
    <circle cx="100" cy="106" r="6" fill="#fff" stroke="#1e293b" strokeWidth="2" />
    <circle cx="140" cy="106" r="6" fill="#fff" stroke="#1e293b" strokeWidth="2" />

    {/* x */}
    <polyline points="120,48 120,26 168,26" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
    <text x="174" y="31" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>

    {/* 重力 g */}
    <line x1="246" y1="74" x2="246" y2="114" stroke="#475569" strokeWidth="1.8" markerEnd="url(#arrow)" />
    <text x="255" y="96" fontSize="13" fontStyle="italic" fontWeight="700" fill="#334155">g</text>

    {/* 支点と基準線 */}
    <circle cx="120" cy="84" r="3.5" fill="#1e293b" />
    <line x1="120" y1="84" x2="120" y2="195" stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 4" />

    {/* 糸とおもり B */}
    <line x1="120" y1="84" x2="160" y2="176" stroke="#1e293b" strokeWidth="2.1" />
    <circle cx="160" cy="176" r="14" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.1" />
    <text x="148" y="205" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">m</tspan><tspan dy="3" fontSize="9.5">2</tspan>
    </text>
    <text x="180" y="205" fontSize="13" fontWeight="700" fill="#102a43">B</text>
    <text x="151" y="144" fontSize="13" fontStyle="italic" fontWeight="700" fill="#334155">l</text>

    {/* θ */}
    <path d="M 120 148 A 64 64 0 0 0 143 144" fill="none" stroke="#059669" strokeWidth="1.8" markerEnd="url(#arrow-emerald)" />
    <text x="125" y="165" fontSize="13" fontStyle="italic" fontWeight="700" fill="#059669">θ</text>

    {/* 右壁ばね k */}
    <polyline points={springPointsH(174, 278, 176, 5, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <text x="226" y="158" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">k</text>
  </svg>
);

/**
 * 問3-10 図3-10：長さ2lの剛体棒と2おもり A(m), B(3m)・3ばね
 */
export const Diagram3_10: React.FC = () => (
  <svg
    viewBox="0 0 360 190"
    className="w-full max-w-[360px] h-auto"
    role="img"
    aria-label="図3-10 質量mと3mのおもりを長さ2lの棒で結び3本のばねkで床と接続した2自由度系"
  >
    {/* 床 */}
    <rect x="44" y="158" width="272" height="16" fill="url(#hatch-dark)" />
    <line x1="44" y1="158" x2="316" y2="158" stroke="#1e293b" strokeWidth="2.4" />

    {/* 3ばね */}
    <polyline points={springPointsV(90, 96, 158, 5, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <polyline points={springPointsV(180, 96, 158, 5, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <polyline points={springPointsV(270, 96, 158, 5, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <text x="108" y="132" fontSize="13" fontStyle="italic" fontWeight="700" fill="#0f172a">k</text>
    <text x="198" y="132" fontSize="13" fontStyle="italic" fontWeight="700" fill="#0f172a">k</text>
    <text x="288" y="132" fontSize="13" fontStyle="italic" fontWeight="700" fill="#0f172a">k</text>

    {/* 棒 */}
    <rect x="76" y="78" width="208" height="18" rx="2" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.1" />
    {/* おもり A (m) */}
    <circle cx="90" cy="87" r="22" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
    <text x="90" y="92" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">m</text>
    <text x="58" y="64" fontSize="13.5" fontWeight="700" fill="#102a43">A</text>

    {/* おもり B (3m) */}
    <circle cx="270" cy="87" r="24" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <text x="270" y="92" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
      3<tspan fontStyle="italic">m</tspan>
    </text>
    <text x="292" y="109" fontSize="13.5" fontWeight="700" fill="#102a43">B</text>

    {/* 寸法 l, l */}
    <line x1="90" y1="36" x2="180" y2="36" stroke="#475569" strokeWidth="1.2" strokeDasharray="3 3" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
    <line x1="180" y1="36" x2="270" y2="36" stroke="#475569" strokeWidth="1.2" strokeDasharray="3 3" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
    <text x="135" y="29" textAnchor="middle" fontSize="13" fontStyle="italic" fontWeight="700" fill="#334155">l</text>
    <text x="225" y="29" textAnchor="middle" fontSize="13" fontStyle="italic" fontWeight="700" fill="#334155">l</text>
    <line x1="90" y1="36" x2="90" y2="62" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
    <line x1="180" y1="36" x2="180" y2="78" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
    <line x1="270" y1="36" x2="270" y2="62" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />

    {/* 変位 x（上向き） */}
    <line x1="316" y1="88" x2="316" y2="54" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
    <text x="327" y="66" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>

    {/* 回転角 θ（反時計回り） */}
    <path d="M 248 64 A 24 24 0 0 0 242 80" fill="none" stroke="#059669" strokeWidth="1.9" markerEnd="url(#arrow-emerald)" />
    <text x="234" y="60" fontSize="13" fontStyle="italic" fontWeight="700" fill="#059669">θ</text>
  </svg>
);

/**
 * 問3-11 図3-11：2つの転がり円板 A(m,r) と B(4m,2r)
 */
export const Diagram3_11: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[480px]">
    <svg
      viewBox="0 0 510 190"
      className="w-full max-w-[510px] h-auto"
      role="img"
      aria-label="図3-11 転がり円板A(m,r)とB(4m,2r)を3本のばねk,2k,kで接続した2自由度系"
    >
      {/* 床・左右壁（コの字） */}
      <polygon points="20,44 40,44 40,152 470,152 470,44 490,44 490,170 20,170" fill="url(#hatch-dark)" />
      <polyline points="40,44 40,152 470,152 470,44" fill="none" stroke="#1e293b" strokeWidth="2.4" />

      {/* 円板 A: r=28, 中心 (138, 124) */}
      <circle cx="138" cy="124" r="28" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
      <circle cx="138" cy="124" r="3" fill="#1e293b" />
      <text x="138" y="88" textAnchor="middle" fontSize="13" fontWeight="700" fill="#102a43">A</text>
      <text x="169" y="146" fontSize="13" fontStyle="italic" fontWeight="700" fill="#0f172a">m</text>
      <line x1="138" y1="124" x2="118" y2="144" stroke="#475569" strokeWidth="1.4" markerEnd="url(#dim-arrow)" />
      <text x="132" y="142" fontSize="11.5" fontStyle="italic" fontWeight="700" fill="#334155">r</text>

      {/* 左ばね k */}
      <polyline points={springPointsH(40, 138, 124, 5, 8.5)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
      <text x="84" y="106" textAnchor="middle" fontSize="13" fontStyle="italic" fontWeight="700" fill="#0f172a">k</text>

      {/* 円板 B: 2r=56, 中心 (328, 96) */}
      <circle cx="328" cy="96" r="56" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.3" />
      <circle cx="328" cy="96" r="3" fill="#1e293b" />
      <text x="328" y="31" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#102a43">B</text>
      <text x="386" y="146" fontSize="13" fontWeight="700" fill="#0f172a">
        4<tspan fontStyle="italic">m</tspan>
      </text>
      <line x1="328" y1="96" x2="294" y2="140" stroke="#475569" strokeWidth="1.4" markerEnd="url(#dim-arrow)" />
      <text x="297" y="122" fontSize="12" fontWeight="700" fill="#334155">
        2<tspan fontStyle="italic">r</tspan>
      </text>

      {/* 中央ばね 2k（A上縁 y=96 〜 B中心 y=96） */}
      <polyline points={springPointsH(138, 328, 96, 7, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="138" cy="96" r="3" fill="#dc2626" />
      <text x="218" y="80" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
        2<tspan fontStyle="italic">k</tspan>
      </text>

      {/* 右ばね k（B上縁 y=40 〜 右壁） */}
      <polyline points={springPointsH(328, 470, 40, 6, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="328" cy="40" r="3" fill="#dc2626" />
      <text x="410" y="64" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">k</text>

      {/* 変位 x1, x2 */}
      <polyline points="138,118 138,108 164,108" fill="none" stroke="#2563eb" strokeWidth="1.8" markerEnd="url(#arrow-blue)" />
      <text x="167" y="113" fontSize="12.5" fontWeight="700" fill="#2563eb">
        <tspan fontStyle="italic">x</tspan><tspan dy="2" fontSize="9">1</tspan>
      </text>
      <polyline points="328,90 328,74 358,74" fill="none" stroke="#2563eb" strokeWidth="1.8" markerEnd="url(#arrow-blue)" />
      <text x="362" y="79" fontSize="13" fontWeight="700" fill="#2563eb">
        <tspan fontStyle="italic">x</tspan><tspan dy="2" fontSize="9">2</tspan>
      </text>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問4-5 図4-1：自由水平面上の2質点系（2m と m、自然長 l のばね k）
 */
export const Diagram4_5: React.FC = () => (
  <svg
    viewBox="0 0 360 155"
    className="w-full max-w-[360px] h-auto"
    role="img"
    aria-label="図4-1 摩擦の無い水平面上の質量2mの質点Aと質量mの質点Bをばねkで連結した系"
  >
    {/* 床 */}
    <rect x="28" y="122" width="304" height="14" fill="url(#hatch)" />
    <line x1="28" y1="122" x2="332" y2="122" stroke="#1e293b" strokeWidth="2.2" />
    {/* 原点 O の基準線 */}
    <line x1="48" y1="18" x2="48" y2="140" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 4" />
    <text x="48" y="151" textAnchor="middle" fontSize="11" fill="#475569">O</text>

    {/* 質点 A (2m) */}
    <rect x="106" y="72" width="44" height="40" rx="2" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.1" />
    <text x="128" y="97" textAnchor="middle" fontSize="14" fontWeight="700" fill="#102a43">A</text>
    <text x="98" y="97" textAnchor="end" fontSize="13.5" fontWeight="700" fill="#0f172a">
      2<tspan fontStyle="italic">m</tspan>
    </text>
    <circle cx="116" cy="117" r="4.5" fill="#fff" stroke="#1e293b" strokeWidth="1.8" />
    <circle cx="140" cy="117" r="4.5" fill="#fff" stroke="#1e293b" strokeWidth="1.8" />

    {/* ばね k */}
    <polyline points={springPointsH(150, 260, 92, 6, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <text x="205" y="74" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">k</text>

    {/* 質点 B (m) */}
    <rect x="260" y="72" width="32" height="40" rx="2" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.1" />
    <text x="276" y="97" textAnchor="middle" fontSize="14" fontWeight="700" fill="#102a43">B</text>
    <text x="300" y="97" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">m</text>
    <circle cx="268" cy="117" r="4.5" fill="#fff" stroke="#1e293b" strokeWidth="1.8" />
    <circle cx="284" cy="117" r="4.5" fill="#fff" stroke="#1e293b" strokeWidth="1.8" />

    {/* x1, x2 */}
    <line x1="128" y1="54" x2="128" y2="72" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3" />
    <line x1="276" y1="28" x2="276" y2="72" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3" />

    <line x1="48" y1="54" x2="127" y2="54" stroke="#2563eb" strokeWidth="1.8" markerEnd="url(#arrow-blue)" />
    <text x="88" y="48" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#2563eb">
      <tspan fontStyle="italic">x</tspan><tspan dy="3" fontSize="9.5">1</tspan>
    </text>

    <line x1="48" y1="28" x2="275" y2="28" stroke="#2563eb" strokeWidth="1.8" markerEnd="url(#arrow-blue)" />
    <text x="160" y="22" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#2563eb">
      <tspan fontStyle="italic">x</tspan><tspan dy="3" fontSize="9.5">2</tspan>
    </text>
  </svg>
);

/**
 * 問4-6 図4-2：ばねで結ばれた2つの転がり円柱 m1, m2（半径 r）
 */
export const Diagram4_6: React.FC = () => (
  <svg
    viewBox="0 0 380 155"
    className="w-full max-w-[380px] h-auto"
    role="img"
    aria-label="図4-2 ばねkで中心同士を接続した2つの転がり円柱m1,m2"
  >
    {/* 床 */}
    <rect x="26" y="124" width="328" height="14" fill="url(#hatch)" />
    <line x1="26" y1="124" x2="354" y2="124" stroke="#1e293b" strokeWidth="2.3" />

    {/* 左円柱 m1: 中心 (96, 86), r=38 */}
    <circle cx="96" cy="86" r="38" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <circle cx="96" cy="86" r="3" fill="#1e293b" />
    <text x="50" y="64" textAnchor="end" fontSize="13.5" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">m</tspan><tspan dy="3" fontSize="9.5">1</tspan>
    </text>
    <line x1="96" y1="86" x2="66" y2="108" stroke="#475569" strokeWidth="1.4" markerEnd="url(#dim-arrow)" />
    <text x="72" y="92" fontSize="12" fontStyle="italic" fontWeight="700" fill="#334155">r</text>
    <path d="M 106 112 A 28 28 0 0 1 82 108" fill="none" stroke="#059669" strokeWidth="1.8" markerEnd="url(#arrow-emerald)" />
    <text x="95" y="110" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#059669">
      <tspan fontStyle="italic">θ</tspan><tspan dy="2" fontSize="8.5">1</tspan>
    </text>

    {/* 右円柱 m2: 中心 (274, 86), r=38 */}
    <circle cx="274" cy="86" r="38" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
    <circle cx="274" cy="86" r="3" fill="#1e293b" />
    <text x="320" y="64" fontSize="13.5" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">m</tspan><tspan dy="3" fontSize="9.5">2</tspan>
    </text>
    <line x1="274" y1="86" x2="298" y2="59" stroke="#475569" strokeWidth="1.4" markerEnd="url(#dim-arrow)" />
    <text x="278" y="68" fontSize="12" fontStyle="italic" fontWeight="700" fill="#334155">r</text>
    <path d="M 284 112 A 28 28 0 0 1 260 108" fill="none" stroke="#059669" strokeWidth="1.8" markerEnd="url(#arrow-emerald)" />
    <text x="273" y="110" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#059669">
      <tspan fontStyle="italic">θ</tspan><tspan dy="2" fontSize="8.5">2</tspan>
    </text>

    {/* 中心間ばね k */}
    <polyline points={springPointsH(96, 274, 86, 7, 9.5)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <text x="185" y="68" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">k</text>

    {/* x1, x2 */}
    <polyline points="96,46 96,26 144,26" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
    <text x="120" y="20" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#2563eb">
      <tspan fontStyle="italic">x</tspan><tspan dy="3" fontSize="9.5">1</tspan>
    </text>
    <polyline points="274,46 274,26 322,26" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
    <text x="298" y="20" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#2563eb">
      <tspan fontStyle="italic">x</tspan><tspan dy="3" fontSize="9.5">2</tspan>
    </text>
  </svg>
);
