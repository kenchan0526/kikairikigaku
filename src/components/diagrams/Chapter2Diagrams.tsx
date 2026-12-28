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
  const lead = Math.min(12, Math.abs(x2 - x1) * 0.15);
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
  amp = 8.5
): string {
  const lead = Math.min(12, Math.abs(y2 - y1) * 0.15);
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
  const cylLeft = mid - 13;
  const cylRight = mid + 11;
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

/** 鉛直粘性ダンパ（ダッシュポット：上側がピストン棒、下側がシリンダ） */
const DamperV: React.FC<{
  x: number;
  y1: number;
  y2: number;
  w?: number;
}> = ({ x, y1, y2, w = 9 }) => {
  const mid = (y1 + y2) / 2;
  const cylTop = mid - 10;
  const cylBottom = mid + 11;
  const pistonY = mid - 1;
  return (
    <g stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round">
      <line x1={x} y1={y1} x2={x} y2={pistonY} />
      <line x1={x - w + 3} y1={pistonY} x2={x + w - 3} y2={pistonY} />
      <polyline
        points={`${x - w},${cylTop} ${x - w},${cylBottom} ${x + w},${cylBottom} ${x + w},${cylTop}`}
      />
      <line x1={x} y1={cylBottom} x2={x} y2={y2} />
    </g>
  );
};

/**
 * 問2-1 図2-1：互いに逆回転する2本のローラ上の均質な板 M
 */
export const Diagram2_1: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[440px]">
    <svg
      viewBox="0 0 470 170"
      className="w-full max-w-[470px] h-auto"
      role="img"
      aria-label="図2-1 軸間距離2aで逆回転する2本のローラ上に置かれた質量Mの板"
    >
      {/* 板 M（中心は2ローラ中心 215 から右へ x=32 → x=247） */}
      <rect
        x="38"
        y="34"
        width="394"
        height="16"
        rx="2"
        fill="#e0f2fe"
        stroke="#1e293b"
        strokeWidth="2.2"
      />
      <text x="414" y="47" textAnchor="end" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
        M
      </text>

      {/* 重心 G（黒白円マーク） */}
      <circle cx="247" cy="42" r="6" fill="#ffffff" stroke="#0f172a" strokeWidth="1.6" />
      <path d="M 247 36 A 6 6 0 0 1 253 42 L 247 42 Z" fill="#0f172a" />
      <path d="M 247 48 A 6 6 0 0 1 241 42 L 247 42 Z" fill="#0f172a" />
      <text x="258" y="29" fontSize="13" fontWeight="700" fill="#0f172a">
        G
      </text>

      {/* 左ローラ（中心 125, 84, 半径 34 → 上端 50） */}
      <circle cx="125" cy="84" r="34" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
      <circle cx="125" cy="84" r="2.8" fill="#1e293b" />
      {/* 左ローラ時計回り ω（上面が右向きへ板を押す） */}
      <path
        d="M 103 80 A 22 22 0 1 1 132 105"
        fill="none"
        stroke="#059669"
        strokeWidth="1.8"
        markerEnd="url(#arrow-emerald)"
      />
      <text x="108" y="96" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#059669">
        ω
      </text>

      {/* 右ローラ（中心 305, 84, 半径 34） */}
      <circle cx="305" cy="84" r="34" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
      <circle cx="305" cy="84" r="2.8" fill="#1e293b" />
      {/* 右ローラ反時計回り ω（上面が左向きへ板を押す） */}
      <path
        d="M 327 80 A 22 22 0 1 0 298 105"
        fill="none"
        stroke="#059669"
        strokeWidth="1.8"
        markerEnd="url(#arrow-emerald)"
      />
      <text x="315" y="96" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#059669">
        ω
      </text>

      {/* 中央基準線（x = 215） */}
      <line x1="215" y1="22" x2="215" y2="146" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 3" />
      {/* 重心 G からの垂線（x = 247） */}
      <line x1="247" y1="50" x2="247" y2="90" stroke="#2563eb" strokeWidth="1.2" strokeDasharray="3 3" />
      {/* 変位 x */}
      <line
        x1="215"
        y1="74"
        x2="245"
        y2="74"
        stroke="#2563eb"
        strokeWidth="2"
        markerEnd="url(#arrow-blue)"
      />
      <text x="230" y="67" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#2563eb">
        x
      </text>

      {/* 寸法線 a / a */}
      <line x1="125" y1="88" x2="125" y2="146" stroke="#64748b" strokeWidth="1" strokeDasharray="3 2" />
      <line x1="305" y1="88" x2="305" y2="146" stroke="#64748b" strokeWidth="1" strokeDasharray="3 2" />
      <line
        x1="127"
        y1="138"
        x2="213"
        y2="138"
        stroke="#475569"
        strokeWidth="1.4"
        markerStart="url(#dim-arrow)"
        markerEnd="url(#dim-arrow)"
      />
      <text x="170" y="131" textAnchor="middle" fontSize="13" fontStyle="italic" fontWeight="700" fill="#334155">
        a
      </text>
      <line
        x1="217"
        y1="138"
        x2="303"
        y2="138"
        stroke="#475569"
        strokeWidth="1.4"
        markerStart="url(#dim-arrow)"
        markerEnd="url(#dim-arrow)"
      />
      <text x="260" y="131" textAnchor="middle" fontSize="13" fontStyle="italic" fontWeight="700" fill="#334155">
        a
      </text>

      <text x="235" y="160" textAnchor="middle" fontSize="11" fill="#64748b">
        左ローラは時計回り、右ローラは反時計回りに回転（上面から常に内側へ動摩擦力）
      </text>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問2-2 図2-2：縁ばね 2k と滑車経由ばね k に接続された転がり円板
 */
export const Diagram2_2: React.FC = () => (
  <svg
    viewBox="0 0 360 225"
    className="w-full max-w-[360px] h-auto"
    role="img"
    aria-label="図2-2 上端をばね2k、中心を滑車経由のばねkで接続した転がり円板"
  >
    {/* 左壁 */}
    <rect x="20" y="24" width="14" height="114" fill="url(#hatch-dark)" />
    <line x1="34" y1="24" x2="34" y2="138" stroke="#1e293b" strokeWidth="2.4" />
    {/* 床 */}
    <rect x="20" y="138" width="246" height="14" fill="url(#hatch)" />
    <line x1="20" y1="138" x2="266" y2="138" stroke="#1e293b" strokeWidth="2.4" />
    {/* 下の床（ばね k 固定） */}
    <rect x="274" y="206" width="54" height="10" fill="url(#hatch)" />
    <line x1="274" y1="206" x2="328" y2="206" stroke="#1e293b" strokeWidth="2.2" />

    {/* 滑車支持台 */}
    <polygon points="282,110 264,138 292,138" fill="#cbd5e1" stroke="#1e293b" strokeWidth="1.8" />
    {/* 滑車 */}
    <circle cx="282" cy="108" r="14" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2" />
    <circle cx="282" cy="108" r="2.8" fill="#1e293b" />

    {/* 糸（円板中心 → 滑車上端 → 下のばね k） */}
    <line x1="176" y1="94" x2="282" y2="94" stroke="#1e293b" strokeWidth="2" />
    <line x1="296" y1="108" x2="296" y2="146" stroke="#1e293b" strokeWidth="2" />

    {/* 鉛直ばね k */}
    <polyline
      points={springPointsV(296, 146, 206, 5, 8.5)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="314" y="180" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>

    {/* 円板: 中心 (176, 94), 半径 r=44 */}
    <circle cx="176" cy="94" r="44" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.4" />
    <circle cx="176" cy="94" r="3" fill="#1e293b" />
    <text x="216" y="54" fontSize="13.5" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">m</tspan>, <tspan fontStyle="italic">I</tspan>
    </text>

    {/* 左上水平ばね 2k（上端 y=50） */}
    <polyline
      points={springPointsH(34, 176, 50, 6, 8.5)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="98" y="34" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0f172a">
      2<tspan fontStyle="italic">k</tspan>
    </text>

    {/* 半径 r */}
    <line
      x1="176"
      y1="94"
      x2="145"
      y2="124"
      stroke="#475569"
      strokeWidth="1.5"
      markerEnd="url(#dim-arrow)"
    />
    <text x="150" y="109" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#334155">
      r
    </text>

    {/* 変位 x */}
    <polyline
      points="176,88 176,72 212,72"
      fill="none"
      stroke="#2563eb"
      strokeWidth="2"
      markerEnd="url(#arrow-blue)"
    />
    <text x="218" y="77" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">
      x
    </text>

    {/* 回転角 θ（時計回り） */}
    <path
      d="M 196 86 A 22 22 0 0 1 194 112"
      fill="none"
      stroke="#059669"
      strokeWidth="2"
      markerEnd="url(#arrow-emerald)"
    />
    <text x="204" y="114" fontSize="13" fontStyle="italic" fontWeight="700" fill="#059669">
      θ
    </text>
  </svg>
);

/**
 * 問2-2(1) 解答図：円板のフリーボディ・ダイヤグラム（ダランベールの原理／配布解答集 p.4 準拠）
 */
export const Diagram2_2Fbd: React.FC = () => (
  <svg
    viewBox="0 0 360 190"
    className="w-full max-w-[360px] h-auto"
    role="img"
    aria-label="問2-2(1) 円板に働くばね力、摩擦力、慣性力、慣性モーメントのフリーボディ・ダイヤグラム"
  >
    {/* 円板: 中心 (180, 96), 半径 50 */}
    <circle cx="180" cy="96" r="50" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.4" />
    <circle cx="180" cy="96" r="3" fill="#1e293b" />

    {/* 上端：ばね力 2k(x+rθ) 左向き */}
    <line
      x1="180"
      y1="46"
      x2="108"
      y2="46"
      stroke="#dc2626"
      strokeWidth="2.2"
      markerEnd="url(#arrow-red)"
    />
    <text x="102" y="42" textAnchor="end" fontSize="13" fontWeight="700" fill="#dc2626">
      2<tspan fontStyle="italic">k</tspan>(<tspan fontStyle="italic">x</tspan> + <tspan fontStyle="italic">rθ</tspan>)
    </text>

    {/* 中心：ばね力 kx 右向き */}
    <line
      x1="180"
      y1="96"
      x2="262"
      y2="96"
      stroke="#dc2626"
      strokeWidth="2.2"
      markerEnd="url(#arrow-red)"
    />
    <text x="270" y="100" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#dc2626">
      kx
    </text>

    {/* 接地点：摩擦力 F 左向き */}
    <line
      x1="180"
      y1="146"
      x2="108"
      y2="146"
      stroke="#d97706"
      strokeWidth="2.2"
      markerEnd="url(#arrow-amber)"
    />
    <text x="100" y="150" textAnchor="end" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#d97706">
      F
    </text>

    {/* 慣性力 mẍ（左向き、中心付近） */}
    <line
      x1="174"
      y1="108"
      x2="132"
      y2="108"
      stroke="#2563eb"
      strokeWidth="2"
      markerEnd="url(#arrow-blue)"
    />
    <text x="150" y="126" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#2563eb">
      <tspan fontStyle="italic">mẍ</tspan>
    </text>

    {/* 慣性モーメント Iθ̈（反時計回り） */}
    <path
      d="M 196 108 A 20 20 0 0 0 184 74"
      fill="none"
      stroke="#059669"
      strokeWidth="2"
      markerEnd="url(#arrow-emerald)"
    />
    <text x="196" y="72" fontSize="12.5" fontWeight="700" fill="#059669">
      <tspan fontStyle="italic">Iθ̈</tspan>
    </text>

    <text x="180" y="178" textAnchor="middle" fontSize="11" fill="#64748b">
      ※ダランベールの原理により慣性力 mẍ・慣性モーメント Iθ̈ を含めたつり合い表示（配布解答集 p.4 準拠）
    </text>
  </svg>
);

/**
 * 問2-3 図2-3：半球容器＋鉛直棒（長さ 2l）＋上端ばね k
 */
export const Diagram2_3: React.FC = () => (
  <svg
    viewBox="0 0 360 235"
    className="w-full max-w-[360px] h-auto"
    role="img"
    aria-label="図2-3 半球状の容器に鉛直な棒を取り付け、上端をばねkで壁に接続した系"
  >
    {/* 左壁 */}
    <rect x="24" y="24" width="14" height="178" fill="url(#hatch-dark)" />
    <line x1="38" y1="24" x2="38" y2="202" stroke="#1e293b" strokeWidth="2.4" />
    {/* 床 */}
    <rect x="24" y="202" width="276" height="14" fill="url(#hatch)" />
    <line x1="24" y1="202" x2="300" y2="202" stroke="#1e293b" strokeWidth="2.4" />

    {/* 基準垂直破線（x = 180） */}
    <line x1="180" y1="30" x2="180" y2="202" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 3" />

    {/* わずかに傾いた状態ではなくつり合い位置を基本に描画 */}
    {/* 半球容器: 中心 (180, 152), 半径 r=50 → 下端 y=202 */}
    <path
      d="M 130 152 A 50 50 0 0 0 230 152 Z"
      fill="#f1f5f9"
      stroke="#1e293b"
      strokeWidth="2.4"
    />
    {/* 棒（長さ 2l = 152 → y=202 から y=50 まで、重心は y=126） */}
    <line x1="180" y1="152" x2="180" y2="50" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />

    {/* 重心マーク (180, 126) */}
    <circle cx="180" cy="126" r="5" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
    <path d="M 180 121 A 5 5 0 0 1 185 126 L 180 126 Z" fill="#0f172a" />
    <path d="M 180 131 A 5 5 0 0 1 175 126 L 180 126 Z" fill="#0f172a" />

    {/* ばね k（上端 y=50） */}
    <polyline
      points={springPointsH(38, 178, 50, 6, 9)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="108" y="34" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>

    {/* 半径 r */}
    <line
      x1="180"
      y1="152"
      x2="145"
      y2="187"
      stroke="#475569"
      strokeWidth="1.5"
      markerEnd="url(#dim-arrow)"
    />
    <text x="150" y="168" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#334155">
      r
    </text>
    <text x="118" y="190" textAnchor="end" fontSize="12.5" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">m</tspan>, <tspan fontStyle="italic">I</tspan>
    </text>

    {/* 回転角 θ（反時計回り） */}
    <path
      d="M 180 96 A 30 30 0 0 0 156 108"
      fill="none"
      stroke="#059669"
      strokeWidth="2"
      markerEnd="url(#arrow-emerald)"
    />
    <text x="152" y="96" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#059669">
      θ
    </text>

    {/* 寸法 l / l */}
    <line x1="188" y1="50" x2="254" y2="50" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
    <line x1="188" y1="126" x2="254" y2="126" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
    <line
      x1="246"
      y1="52"
      x2="246"
      y2="124"
      stroke="#475569"
      strokeWidth="1.4"
      markerStart="url(#dim-arrow)"
      markerEnd="url(#dim-arrow)"
    />
    <text x="255" y="92" fontSize="13" fontStyle="italic" fontWeight="700" fill="#334155">
      l
    </text>
    <line
      x1="246"
      y1="128"
      x2="246"
      y2="200"
      stroke="#475569"
      strokeWidth="1.4"
      markerStart="url(#dim-arrow)"
      markerEnd="url(#dim-arrow)"
    />
    <text x="255" y="168" fontSize="13" fontStyle="italic" fontWeight="700" fill="#334155">
      l
    </text>

    {/* 重力 g */}
    <line
      x1="312"
      y1="62"
      x2="312"
      y2="108"
      stroke="#1e293b"
      strokeWidth="2"
      markerEnd="url(#arrow)"
    />
    <text x="322" y="90" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      g
    </text>
  </svg>
);

/**
 * 問2-4 図2-4：傾斜角 α の斜面上の転がり円柱と糸・ばね k
 */
export const Diagram2_4: React.FC = () => (
  <svg
    viewBox="0 0 360 205"
    className="w-full max-w-[360px] h-auto"
    role="img"
    aria-label="図2-4 傾斜角αの斜面上に置かれ、上端を糸とばねkで壁に接続された円柱"
  >
    {/* 水平基準線 */}
    <line x1="28" y1="176" x2="310" y2="176" stroke="#64748b" strokeWidth="1.4" />
    {/* 斜面・壁を -14° 回転して描画 */}
    <g transform="translate(260,176) rotate(14)">
      {/* 斜面 */}
      <rect x="-235" y="0" width="260" height="14" fill="url(#hatch)" />
      <line x1="-235" y1="0" x2="25" y2="0" stroke="#1e293b" strokeWidth="2.4" />
      {/* 左上固定壁 */}
      <rect x="-235" y="-110" width="14" height="110" fill="url(#hatch-dark)" />
      <line x1="-221" y1="-110" x2="-221" y2="0" stroke="#1e293b" strokeWidth="2.4" />

      {/* 円柱: 中心 (-70, -40), 半径 r=40 */}
      <circle cx="-70" cy="-40" r="40" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.4" />
      <circle cx="-70" cy="-40" r="3" fill="#1e293b" />
      <text x="-102" y="-76" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
        m
      </text>

      {/* 上端糸・ばね k（y = -80） */}
      <polyline
        points={springPointsH(-221, -135, -80, 5, 8.5)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="-135" y1="-80" x2="-70" y2="-80" stroke="#1e293b" strokeWidth="2" />
      <text x="-178" y="-94" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
        k
      </text>
      <text x="-102" y="-88" textAnchor="middle" fontSize="11" fill="#475569">
        糸
      </text>

      {/* 半径 r */}
      <line
        x1="-70"
        y1="-40"
        x2="-98"
        y2="-12"
        stroke="#475569"
        strokeWidth="1.5"
        markerEnd="url(#dim-arrow)"
      />
      <text x="-95" y="-29" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#334155">
        r
      </text>

      {/* 回転角 θ（反時計回り） */}
      <path
        d="M -50 -36 A 20 20 0 0 0 -58 -58"
        fill="none"
        stroke="#059669"
        strokeWidth="2"
        markerEnd="url(#arrow-emerald)"
      />
      <text x="-48" y="-50" fontSize="13" fontStyle="italic" fontWeight="700" fill="#059669">
        θ
      </text>
    </g>

    {/* 傾斜角 α */}
    <path d="M 192 176 A 68 68 0 0 1 195 160" fill="none" stroke="#334155" strokeWidth="1.5" />
    <text x="176" y="170" fontSize="13" fontStyle="italic" fontWeight="700" fill="#334155">
      α
    </text>

    {/* 重力 g */}
    <line
      x1="318"
      y1="64"
      x2="318"
      y2="112"
      stroke="#1e293b"
      strokeWidth="2"
      markerEnd="url(#arrow)"
    />
    <text x="328" y="92" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      g
    </text>
  </svg>
);

/**
 * 問2-5 図2-5：転がり円板 A（m, r）＋縁ばね k＋滑車経由のおもり B（2m）
 */
export const Diagram2_5: React.FC = () => (
  <svg
    viewBox="0 0 360 225"
    className="w-full max-w-[360px] h-auto"
    role="img"
    aria-label="図2-5 上端をばねk、中心を滑車経由でおもり2mに接続した転がり円板"
  >
    {/* 左壁 */}
    <rect x="20" y="24" width="14" height="122" fill="url(#hatch-dark)" />
    <line x1="34" y1="24" x2="34" y2="146" stroke="#1e293b" strokeWidth="2.4" />
    {/* 床 */}
    <rect x="20" y="146" width="234" height="14" fill="url(#hatch)" />
    <line x1="20" y1="146" x2="254" y2="146" stroke="#1e293b" strokeWidth="2.4" />

    {/* 滑車支持台 */}
    <polygon points="270,116 254,146 280,146" fill="#cbd5e1" stroke="#1e293b" strokeWidth="1.8" />
    <circle cx="270" cy="116" r="14" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2" />
    <circle cx="270" cy="116" r="2.8" fill="#1e293b" />

    {/* 円板 A: 中心 (168, 102), 半径 r=44 */}
    <circle cx="168" cy="102" r="44" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.4" />
    <circle cx="168" cy="102" r="3" fill="#1e293b" />
    <text x="196" y="62" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>

    {/* 半径 r */}
    <line
      x1="168"
      y1="102"
      x2="137"
      y2="132"
      stroke="#475569"
      strokeWidth="1.5"
      markerEnd="url(#dim-arrow)"
    />
    <text x="142" y="117" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#334155">
      r
    </text>

    {/* ばね k（上端 y=58） */}
    <polyline
      points={springPointsH(34, 168, 58, 6, 8.5)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="96" y="42" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>

    {/* 糸（中心 → 滑車上端 → おもり 2m） */}
    <line x1="168" y1="102" x2="270" y2="102" stroke="#1e293b" strokeWidth="2" />
    <line x1="284" y1="116" x2="284" y2="162" stroke="#1e293b" strokeWidth="2" />

    {/* おもり 2m */}
    <rect
      x="262"
      y="162"
      width="44"
      height="34"
      rx="3"
      fill="#e0f2fe"
      stroke="#1e293b"
      strokeWidth="2.2"
    />
    <text x="284" y="184" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
      2<tspan fontStyle="italic">m</tspan>
    </text>

    {/* 変位 x（下向き） */}
    <polyline
      points="306,179 322,179 322,212"
      fill="none"
      stroke="#2563eb"
      strokeWidth="2"
      markerEnd="url(#arrow-blue)"
    />
    <text x="331" y="206" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">
      x
    </text>

    {/* 重力 g */}
    <line
      x1="322"
      y1="56"
      x2="322"
      y2="102"
      stroke="#1e293b"
      strokeWidth="2"
      markerEnd="url(#arrow)"
    />
    <text x="332" y="84" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      g
    </text>
  </svg>
);

/**
 * 問2-6 図2-6：L字型アーム先端の2つのおもり m とばね k
 */
export const Diagram2_6: React.FC = () => (
  <svg
    viewBox="0 0 360 245"
    className="w-full max-w-[360px] h-auto"
    role="img"
    aria-label="図2-6 回転ジョイントで支持され、先端に質量mのおもり2個と距離rの位置にばねkを備えたL字アーム"
  >
    {/* 固定支持ブロック（床） */}
    <rect x="64" y="184" width="170" height="12" fill="url(#hatch-dark)" />
    <line x1="64" y1="184" x2="234" y2="184" stroke="#1e293b" strokeWidth="2.2" />

    {/* 回転ジョイント支持台（右: x=206, y=132） */}
    <rect x="190" y="142" width="32" height="42" fill="url(#hatch)" stroke="#1e293b" strokeWidth="1.6" />

    {/* 鉛直アーム（x=206, y=50..132） */}
    <rect x="200" y="50" width="12" height="86" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2" />
    {/* 水平アーム（x=76..212, y=126..138） */}
    <rect x="76" y="126" width="136" height="12" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2" />

    {/* 回転ジョイントピン */}
    <circle cx="206" cy="132" r="6" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
    <circle cx="206" cy="132" r="2.2" fill="#1e293b" />
    <text x="230" y="168" fontSize="11.5" fontWeight="700" fill="#334155">
      回転ジョイント
    </text>

    {/* 左先端のおもり m */}
    <circle cx="76" cy="132" r="16" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <text x="76" y="137" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>

    {/* 上先端のおもり m */}
    <circle cx="206" cy="48" r="16" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <text x="206" y="53" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>

    {/* ばね k（ジョイントから左 r=76 → x=130） */}
    <polyline
      points={springPointsV(130, 138, 184, 5, 8)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="111" y="165" textAnchor="end" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>

    {/* 変位 x（左おもりの上向き） */}
    <line
      x1="50"
      y1="132"
      x2="50"
      y2="84"
      stroke="#2563eb"
      strokeWidth="2"
      markerEnd="url(#arrow-blue)"
    />
    <text x="38" y="102" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">
      x
    </text>

    {/* 寸法 b */}
    <line x1="224" y1="48" x2="294" y2="48" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
    <line x1="224" y1="132" x2="294" y2="132" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
    <line
      x1="286"
      y1="50"
      x2="286"
      y2="130"
      stroke="#475569"
      strokeWidth="1.4"
      markerStart="url(#dim-arrow)"
      markerEnd="url(#dim-arrow)"
    />
    <text x="296" y="95" fontSize="13" fontStyle="italic" fontWeight="700" fill="#334155">
      b
    </text>

    {/* 寸法 r, a */}
    <line x1="76" y1="150" x2="76" y2="232" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
    <line x1="130" y1="188" x2="130" y2="216" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
    <line x1="206" y1="188" x2="206" y2="232" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
    <line
      x1="132"
      y1="208"
      x2="204"
      y2="208"
      stroke="#475569"
      strokeWidth="1.4"
      markerStart="url(#dim-arrow)"
      markerEnd="url(#dim-arrow)"
    />
    <text x="168" y="203" textAnchor="middle" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#334155">
      r
    </text>
    <line
      x1="78"
      y1="226"
      x2="204"
      y2="226"
      stroke="#475569"
      strokeWidth="1.4"
      markerStart="url(#dim-arrow)"
      markerEnd="url(#dim-arrow)"
    />
    <text x="141" y="221" textAnchor="middle" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#334155">
      a
    </text>

    <text x="150" y="118" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#334155">
      アーム
    </text>
    <text x="128" y="54" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#334155">
      おもり
    </text>
    <line x1="146" y1="50" x2="188" y2="48" stroke="#64748b" strokeWidth="1.1" />
    <line x1="120" y1="59" x2="86" y2="115" stroke="#64748b" strokeWidth="1.1" />
  </svg>
);

/**
 * 問2-7 図2-7：質量 3kg、ばね 1000N/m、粘性減衰器（不明）
 */
export const Diagram2_7: React.FC = () => (
  <svg
    viewBox="0 0 280 185"
    className="w-full max-w-[280px] h-auto"
    role="img"
    aria-label="図2-7 質量3kgの物体を1000N/mのばねと粘性減衰器で床に支持した系"
  >
    {/* 床 */}
    <rect x="46" y="152" width="188" height="14" fill="url(#hatch)" />
    <line x1="46" y1="152" x2="234" y2="152" stroke="#1e293b" strokeWidth="2.4" />

    {/* 質量ブロック */}
    <rect x="86" y="32" width="108" height="46" rx="4" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <text x="140" y="61" textAnchor="middle" fontSize="16" fontWeight="700" fill="#0f172a">
      3 kg
    </text>

    {/* ばね（左） */}
    <polyline
      points={springPointsV(114, 78, 152, 5, 9)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="96" y="119" textAnchor="end" fontSize="13" fontWeight="700" fill="#0f172a">
      1000 N/m
    </text>

    {/* ダンパ（右） */}
    <DamperV x={166} y1={78} y2={152} w={9.5} />
    <text x="184" y="119" fontSize="13" fontStyle="italic" fontWeight="700" fill="#475569">
      c = ?
    </text>
  </svg>
);

/**
 * 問2-8 図2-8(a)(b)：並列1自由度系と転がり円板の減衰系
 */
export const Diagram2_8: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[490px]">
    <svg
      viewBox="0 0 540 215"
      className="w-full max-w-[540px] h-auto"
      role="img"
      aria-label="図2-8(a) 並進1自由度減衰系と図2-8(b) ばねとダンパがオフセット接続された転がり円板"
    >
      {/* (a) */}
      <g transform="translate(10,16)">
        <rect x="14" y="128" width="212" height="14" fill="url(#hatch)" />
        <line x1="14" y1="128" x2="226" y2="128" stroke="#1e293b" strokeWidth="2.2" />
        <rect x="14" y="32" width="14" height="96" fill="url(#hatch-dark)" />
        <line x1="28" y1="32" x2="28" y2="128" stroke="#1e293b" strokeWidth="2.2" />

        <polyline
          points={springPointsH(28, 122, 62, 5, 8)}
          fill="none"
          stroke="#1e293b"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <text x="74" y="47" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
          k
        </text>
        <DamperH x1={28} x2={122} y={98} h={9} />
        <text x="74" y="119" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
          c
        </text>

        <rect x="122" y="46" width="76" height="68" rx="4" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
        <text x="160" y="85" textAnchor="middle" fontSize="16" fontStyle="italic" fontWeight="700" fill="#0f172a">
          m
        </text>
        <circle cx="136" cy="121" r="6" fill="#fff" stroke="#1e293b" strokeWidth="1.9" />
        <circle cx="184" cy="121" r="6" fill="#fff" stroke="#1e293b" strokeWidth="1.9" />

        <polyline
          points="160,40 160,22 204,22"
          fill="none"
          stroke="#2563eb"
          strokeWidth="2"
          markerEnd="url(#arrow-blue)"
        />
        <text x="210" y="27" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">
          x
        </text>
        <text x="120" y="176" textAnchor="middle" fontSize="13" fontWeight="700" fill="#102a43">
          (a)
        </text>
      </g>

      {/* (b) 中心 (394, 108), 半径 r=54 */}
      <g transform="translate(0,0)">
        <rect x="274" y="162" width="236" height="14" fill="url(#hatch)" />
        <line x1="274" y1="162" x2="510" y2="162" stroke="#1e293b" strokeWidth="2.2" />
        <rect x="274" y="42" width="14" height="120" fill="url(#hatch-dark)" />
        <line x1="288" y1="42" x2="288" y2="162" stroke="#1e293b" strokeWidth="2.2" />

        <circle cx="394" cy="108" r="54" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.3" />
        <circle cx="394" cy="108" r="3" fill="#1e293b" />
        <text x="372" y="72" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
          m
        </text>

        {/* 上ばね k: 上方 r/3 = 18 → y=90 */}
        <polyline
          points={springPointsH(288, 394, 90, 5, 7.5)}
          fill="none"
          stroke="#1e293b"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="394" cy="90" r="3" fill="#dc2626" />
        <text x="326" y="74" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
          k
        </text>

        {/* 下ダンパ c: 下方 r/2 = 27 → y=135 */}
        <DamperH x1={288} x2={394} y={135} h={8.5} />
        <circle cx="394" cy="135" r="3" fill="#dc2626" />
        <text x="326" y="120" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
          c
        </text>

        {/* 寸法 r/3, r/2, r */}
        <line x1="398" y1="90" x2="462" y2="90" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
        <line x1="398" y1="108" x2="462" y2="108" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
        <line x1="398" y1="135" x2="462" y2="135" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
        <line x1="454" y1="90" x2="454" y2="108" stroke="#475569" strokeWidth="1.2" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
        <text x="462" y="99" fontSize="11.5" fontWeight="700" fill="#334155">
          r/3
        </text>
        <line x1="454" y1="108" x2="454" y2="135" stroke="#475569" strokeWidth="1.2" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
        <text x="462" y="126" fontSize="11.5" fontWeight="700" fill="#334155">
          r/2
        </text>
        <line x1="394" y1="108" x2="432" y2="146" stroke="#475569" strokeWidth="1.3" markerEnd="url(#dim-arrow)" />
        <text x="424" y="130" fontSize="12" fontStyle="italic" fontWeight="700" fill="#334155">
          r
        </text>

        {/* 変位 x */}
        <polyline
          points="394,54 394,30 442,30"
          fill="none"
          stroke="#2563eb"
          strokeWidth="2"
          markerEnd="url(#arrow-blue)"
        />
        <text x="450" y="35" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">
          x
        </text>
        <text x="394" y="192" textAnchor="middle" fontSize="13" fontWeight="700" fill="#102a43">
          (b)
        </text>
      </g>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問2-9 図2-9：水槽内の単振り子
 */
export const Diagram2_9: React.FC = () => (
  <svg
    viewBox="0 0 280 215"
    className="w-full max-w-[280px] h-auto"
    role="img"
    aria-label="図2-9 長さlの糸で吊るされ水槽に沈められた質量mのおもり"
  >
    {/* 天井 */}
    <rect x="74" y="12" width="132" height="12" fill="url(#hatch)" />
    <line x1="74" y1="24" x2="206" y2="24" stroke="#1e293b" strokeWidth="2.4" />

    {/* 水槽 */}
    <rect x="52" y="114" width="176" height="82" fill="#e0f2fe" opacity="0.7" />
    <polyline points="52,96 52,196 228,196 228,96" fill="none" stroke="#1e293b" strokeWidth="2.2" />
    <line x1="52" y1="114" x2="228" y2="114" stroke="#0284c7" strokeWidth="1.8" />
    <line x1="62" y1="122" x2="78" y2="122" stroke="#0284c7" strokeWidth="1.2" />

    {/* 鉛直基準線 */}
    <line x1="140" y1="24" x2="140" y2="165" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 3" />

    {/* 糸とおもり */}
    <line x1="140" y1="24" x2="174" y2="156" stroke="#1e293b" strokeWidth="2.2" />
    <circle cx="174" cy="156" r="16" fill="#bae6fd" stroke="#1e293b" strokeWidth="2.2" />
    <text x="174" y="161" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>

    {/* 角度 θ */}
    <path
      d="M 140 72 A 48 48 0 0 0 152 70"
      fill="none"
      stroke="#059669"
      strokeWidth="2"
      markerEnd="url(#arrow-emerald)"
    />
    <text x="148" y="88" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#059669">
      θ
    </text>

    {/* 長さ l */}
    <text x="166" y="74" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      l
    </text>
    <text x="92" y="182" fontSize="11.5" fontWeight="600" fill="#0369a1">
      水（抵抗 c）
    </text>
  </svg>
);

/**
 * 問2-10 図2-10：長さ 3a の水平棒に粘性減衰器 c（a）とばね k（2a）、先端おもり m
 */
export const Diagram2_10: React.FC = () => (
  <svg
    viewBox="0 0 380 195"
    className="w-full max-w-[380px] h-auto"
    role="img"
    aria-label="図2-10 左端を回転支持した長さ3aの棒に、aの位置でダンパc、2aの位置でばねk、先端に質量mを配置した系"
  >
    {/* 左壁 */}
    <rect x="24" y="34" width="14" height="132" fill="url(#hatch-dark)" />
    <line x1="38" y1="34" x2="38" y2="166" stroke="#1e293b" strokeWidth="2.4" />
    {/* 床 */}
    <rect x="24" y="166" width="332" height="14" fill="url(#hatch)" />
    <line x1="24" y1="166" x2="356" y2="166" stroke="#1e293b" strokeWidth="2.4" />

    {/* 棒（3a = 240: x=54..294） */}
    <line x1="54" y1="88" x2="294" y2="88" stroke="#1e293b" strokeWidth="4.5" />
    {/* 左回転支点 */}
    <polygon points="38,78 54,88 38,98" fill="#cbd5e1" stroke="#1e293b" strokeWidth="1.8" />
    <circle cx="54" cy="88" r="4.5" fill="#fff" stroke="#1e293b" strokeWidth="2" />

    {/* ダンパ c（x = 54 + 80 = 134） */}
    <DamperV x={134} y1={88} y2={166} w={9.5} />
    <text x="116" y="136" textAnchor="end" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      c
    </text>

    {/* ばね k（x = 54 + 160 = 214） */}
    <polyline
      points={springPointsV(214, 88, 166, 5, 8.5)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="232" y="136" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>

    {/* 先端質量 m（x = 294） */}
    <circle cx="294" cy="88" r="17" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <text x="294" y="93" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>

    {/* 変位 x（上向き） */}
    <polyline
      points="311,88 332,88 332,48"
      fill="none"
      stroke="#2563eb"
      strokeWidth="2"
      markerEnd="url(#arrow-blue)"
    />
    <text x="341" y="62" fontSize="14.5" fontStyle="italic" fontWeight="700" fill="#2563eb">
      x
    </text>

    {/* 寸法 a / a / a */}
    <line x1="54" y1="82" x2="54" y2="54" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
    <line x1="134" y1="82" x2="134" y2="54" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
    <line x1="214" y1="82" x2="214" y2="54" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
    <line x1="294" y1="68" x2="294" y2="54" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />

    <line x1="56" y1="60" x2="132" y2="60" stroke="#475569" strokeWidth="1.3" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
    <text x="94" y="54" textAnchor="middle" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#334155">a</text>
    <line x1="136" y1="60" x2="212" y2="60" stroke="#475569" strokeWidth="1.3" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
    <text x="174" y="54" textAnchor="middle" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#334155">a</text>
    <line x1="216" y1="60" x2="292" y2="60" stroke="#475569" strokeWidth="1.3" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
    <text x="254" y="54" textAnchor="middle" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#334155">a</text>
  </svg>
);

/**
 * 問2-11 図2-11：空気抵抗を受ける単振り子
 */
export const Diagram2_11: React.FC = () => (
  <svg
    viewBox="0 0 260 205"
    className="w-full max-w-[260px] h-auto"
    role="img"
    aria-label="図2-11 長さlの軽い棒の先端に質量mのおもりが付いた振り子"
  >
    {/* 天井 */}
    <rect x="64" y="12" width="132" height="12" fill="url(#hatch)" />
    <line x1="64" y1="24" x2="196" y2="24" stroke="#1e293b" strokeWidth="2.4" />

    {/* 鉛直基準線 */}
    <line x1="130" y1="24" x2="130" y2="178" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 3" />

    {/* 棒とおもり */}
    <line x1="130" y1="24" x2="178" y2="162" stroke="#1e293b" strokeWidth="3" />
    <circle cx="178" cy="162" r="15" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <text x="178" y="167" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>

    {/* 角度 θ */}
    <path
      d="M 130 82 A 58 58 0 0 0 148 78"
      fill="none"
      stroke="#059669"
      strokeWidth="2"
      markerEnd="url(#arrow-emerald)"
    />
    <text x="140" y="99" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#059669">
      θ
    </text>
    <text x="166" y="88" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      l
    </text>

    {/* 重力 g */}
    <line
      x1="56"
      y1="62"
      x2="56"
      y2="112"
      stroke="#1e293b"
      strokeWidth="2"
      markerEnd="url(#arrow)"
    />
    <text x="41" y="92" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      g
    </text>
  </svg>
);

/**
 * 問2-12 図2-12：1自由度減衰振動系（記号なし）
 */
export const Diagram2_12: React.FC = () => (
  <svg
    viewBox="0 0 260 185"
    className="w-full max-w-[260px] h-auto"
    role="img"
    aria-label="図2-12 ばねと粘性減衰器で床に支持された1自由度振動系"
  >
    <rect x="44" y="152" width="172" height="14" fill="url(#hatch)" />
    <line x1="44" y1="152" x2="216" y2="152" stroke="#1e293b" strokeWidth="2.4" />

    <rect x="82" y="34" width="96" height="44" rx="4" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
    <polyline
      points={springPointsV(106, 78, 152, 5, 8.5)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <DamperV x={154} y1={78} y2={152} w={9} />

    <polyline
      points="178,56 206,56 206,18"
      fill="none"
      stroke="#2563eb"
      strokeWidth="2"
      markerEnd="url(#arrow-blue)"
    />
    <text x="216" y="30" fontSize="14.5" fontStyle="italic" fontWeight="700" fill="#2563eb">
      x
    </text>
  </svg>
);

/**
 * 問2-13 図2-13：質量 m・ばね k・ダンパ c の鉛直1自由度系
 */
export const Diagram2_13: React.FC = () => (
  <svg
    viewBox="0 0 260 185"
    className="w-full max-w-[260px] h-auto"
    role="img"
    aria-label="図2-13 質量m、ばね定数k、減衰係数cの1自由度振動系"
  >
    <rect x="44" y="152" width="172" height="14" fill="url(#hatch)" />
    <line x1="44" y1="152" x2="216" y2="152" stroke="#1e293b" strokeWidth="2.4" />

    <rect x="82" y="34" width="96" height="44" rx="4" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <text x="130" y="62" textAnchor="middle" fontSize="16" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>

    <polyline
      points={springPointsV(106, 78, 152, 5, 8.5)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="88" y="119" textAnchor="end" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>

    <DamperV x={154} y1={78} y2={152} w={9} />
    <text x="172" y="119" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      c
    </text>

    <polyline
      points="178,56 206,56 206,18"
      fill="none"
      stroke="#2563eb"
      strokeWidth="2"
      markerEnd="url(#arrow-blue)"
    />
    <text x="216" y="30" fontSize="14.5" fontStyle="italic" fontWeight="700" fill="#2563eb">
      x
    </text>
  </svg>
);

/**
 * 問2-14 図2-14：両壁からばね 169N/m とダンパ 5Ns/m で挟まれた 0.5kg の物体
 */
export const Diagram2_14: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[440px]">
    <svg
      viewBox="0 0 460 155"
      className="w-full max-w-[460px] h-auto"
      role="img"
      aria-label="図2-14 質量0.5kgの物体を左右それぞれ169N/mのばねと5Ns/mのダンパで壁に接続した系"
    >
      {/* 床 */}
      <rect x="20" y="122" width="420" height="14" fill="url(#hatch)" />
      <line x1="20" y1="122" x2="440" y2="122" stroke="#1e293b" strokeWidth="2.4" />
      {/* 左壁・右壁 */}
      <rect x="20" y="30" width="14" height="92" fill="url(#hatch-dark)" />
      <line x1="34" y1="30" x2="34" y2="122" stroke="#1e293b" strokeWidth="2.4" />
      <rect x="426" y="30" width="14" height="92" fill="url(#hatch-dark)" />
      <line x1="426" y1="30" x2="426" y2="122" stroke="#1e293b" strokeWidth="2.4" />

      {/* 左：ばね・ダンパ */}
      <polyline
        points={springPointsH(34, 178, 56, 6, 8)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="106" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0f172a">
        169 N/m
      </text>
      <DamperH x1={34} x2={178} y={94} h={9} />
      <text x="106" y="114" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0f172a">
        5 Ns/m
      </text>

      {/* 質量 0.5kg */}
      <rect x="178" y="42" width="104" height="66" rx="4" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
      <text x="230" y="80" textAnchor="middle" fontSize="16" fontWeight="700" fill="#0f172a">
        0.5 kg
      </text>
      <circle cx="196" cy="115" r="6" fill="#fff" stroke="#1e293b" strokeWidth="1.9" />
      <circle cx="264" cy="115" r="6" fill="#fff" stroke="#1e293b" strokeWidth="1.9" />

      {/* 右：ばね・ダンパ */}
      <polyline
        points={springPointsH(282, 426, 56, 6, 8)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="354" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0f172a">
        169 N/m
      </text>
      <DamperH x1={282} x2={426} y={94} h={9} />
      <text x="354" y="114" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0f172a">
        5 Ns/m
      </text>

      {/* 変位 x */}
      <polyline
        points="230,36 230,18 282,18"
        fill="none"
        stroke="#2563eb"
        strokeWidth="2"
        markerEnd="url(#arrow-blue)"
      />
      <text x="290" y="23" fontSize="14.5" fontStyle="italic" fontWeight="700" fill="#2563eb">
        x
      </text>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問2-15 図2-15：棒 m（長さ L）と鉛直案内質量 2m の連成系
 */
export const Diagram2_15: React.FC = () => (
  <svg
    viewBox="0 0 380 220"
    className="w-full max-w-[380px] h-auto"
    role="img"
    aria-label="図2-15 壁に回転支持された長さL・質量mの棒と、鉛直運動する質量2mを回転ジョイント・ばねk・ダンパcで結んだ系"
  >
    {/* 左右の壁 */}
    <rect x="24" y="24" width="16" height="174" fill="url(#hatch-dark)" />
    <line x1="40" y1="24" x2="40" y2="198" stroke="#1e293b" strokeWidth="2.4" />
    <rect x="336" y="24" width="16" height="174" fill="url(#hatch-dark)" />
    <line x1="336" y1="24" x2="336" y2="198" stroke="#1e293b" strokeWidth="2.4" />

    {/* 棒（L = 225: x=54..279, y=68） */}
    <rect x="54" y="62" width="225" height="12" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2" />
    <circle cx="54" cy="68" r="4.5" fill="#fff" stroke="#1e293b" strokeWidth="2" />
    <polygon points="40,58 54,68 40,78" fill="#cbd5e1" stroke="#1e293b" strokeWidth="1.8" />
    <text x="166" y="72" textAnchor="middle" fontSize="11.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>

    {/* 鉛直案内質量 2m（L形、壁に沿うガイド付き） */}
    <rect x="122" y="148" width="206" height="24" rx="2" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <rect x="122" y="74" width="14" height="74" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2" />
    {/* ガイドローラ（右壁） */}
    <circle cx="331" cy="154" r="4" fill="#fff" stroke="#1e293b" strokeWidth="1.5" />
    <circle cx="331" cy="166" r="4" fill="#fff" stroke="#1e293b" strokeWidth="1.5" />
    <text x="230" y="165" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
      2<tspan fontStyle="italic">m</tspan>
    </text>

    {/* 回転ジョイント（L/3 = 75 → x=129） */}
    <circle cx="129" cy="68" r="4.5" fill="#fff" stroke="#dc2626" strokeWidth="2" />

    {/* ばね k（2L/3 = 150 → x=204） */}
    <polyline
      points={springPointsV(204, 74, 148, 5, 8.5)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="188" y="114" textAnchor="end" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>

    {/* ダンパ c（L = 225 → x=279） */}
    <DamperV x={279} y1={74} y2={148} w={9} />
    <text x="296" y="114" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      c
    </text>

    {/* 寸法 L/3 / L/3 / L/3 */}
    <line x1="54" y1="54" x2="54" y2="30" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
    <line x1="129" y1="54" x2="129" y2="30" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
    <line x1="204" y1="54" x2="204" y2="30" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
    <line x1="279" y1="54" x2="279" y2="30" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />

    <line x1="56" y1="38" x2="127" y2="38" stroke="#475569" strokeWidth="1.3" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
    <text x="91" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">L/3</text>
    <line x1="131" y1="38" x2="202" y2="38" stroke="#475569" strokeWidth="1.3" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
    <text x="166" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">L/3</text>
    <line x1="206" y1="38" x2="277" y2="38" stroke="#475569" strokeWidth="1.3" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
    <text x="241" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">L/3</text>

    {/* 変位 x（上向き） */}
    <polyline
      points="122,160 88,160 88,120"
      fill="none"
      stroke="#2563eb"
      strokeWidth="2"
      markerEnd="url(#arrow-blue)"
    />
    <text x="76" y="138" fontSize="14.5" fontStyle="italic" fontWeight="700" fill="#2563eb">
      x
    </text>
  </svg>
);

/**
 * 問2-16 図2-16：長さ 3l のてこリンク（支点から左 l に m, c、右 2l に k）
 */
export const Diagram2_16: React.FC = () => (
  <svg
    viewBox="0 0 380 205"
    className="w-full max-w-[380px] h-auto"
    role="img"
    aria-label="図2-16 支点から左に距離lで質量mとダンパc、右に距離2lでばねkに接続された長さ3lのリンク"
  >
    {/* 天井（右上） */}
    <rect x="248" y="14" width="110" height="12" fill="url(#hatch)" />
    <line x1="248" y1="26" x2="358" y2="26" stroke="#1e293b" strokeWidth="2.4" />
    {/* 床（下） */}
    <rect x="26" y="172" width="180" height="14" fill="url(#hatch)" />
    <line x1="26" y1="172" x2="206" y2="172" stroke="#1e293b" strokeWidth="2.4" />

    {/* 支点台（x=136, y=102） */}
    <polygon points="136,102 122,172 150,172" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2" />

    {/* 水平基準線 */}
    <line x1="136" y1="102" x2="322" y2="102" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 3" />

    {/* リンク（わずかに反時計回りに傾けて θ を表現） */}
    <line x1="68" y1="115" x2="306" y2="70" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
    <circle cx="136" cy="102" r="5" fill="#fff" stroke="#1e293b" strokeWidth="2" />

    {/* 質量 m（左端 68, 115） */}
    <circle cx="68" cy="115" r="15" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <text x="68" y="120" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>

    {/* ダンパ c（左端下 → 床） */}
    <DamperV x={68} y1={130} y2={172} w={8.5} />
    <text x="50" y="156" textAnchor="end" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      c
    </text>

    {/* ばね k（右端上 → 天井） */}
    <polyline
      points={springPointsV(306, 26, 70, 5, 8)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="288" y="50" textAnchor="end" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>

    {/* 角度 θ */}
    <path
      d="M 218 102 A 82 82 0 0 0 215 87"
      fill="none"
      stroke="#059669"
      strokeWidth="2"
      markerEnd="url(#arrow-emerald)"
    />
    <text x="226" y="96" fontSize="13" fontStyle="italic" fontWeight="700" fill="#059669">
      θ
    </text>

    {/* 寸法 l / 2l */}
    <line x1="68" y1="92" x2="134" y2="80" stroke="#475569" strokeWidth="1.3" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
    <text x="98" y="79" textAnchor="middle" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#334155">
      l
    </text>
    <line x1="150" y1="126" x2="306" y2="126" stroke="#475569" strokeWidth="1.3" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
    <text x="228" y="142" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#334155">
      2<tspan fontStyle="italic">l</tspan>
    </text>
  </svg>
);

/**
 * 問2-17（期末問1-1）図1-1：倒立振子（支点 O から l/2 にばね k・ダンパ c、先端 l に質量 m）
 */
export const Diagram2_17: React.FC = () => (
  <svg
    viewBox="0 0 340 230"
    className="w-full max-w-[340px] h-auto"
    role="img"
    aria-label="期末問1-1 支点Oから距離l/2をばねkとダンパcで支えられた長さl・質量mの倒立振子"
  >
    {/* 左壁 */}
    <rect x="28" y="28" width="14" height="162" fill="url(#hatch-dark)" />
    <line x1="42" y1="28" x2="42" y2="190" stroke="#1e293b" strokeWidth="2.4" />
    {/* 床 */}
    <rect x="28" y="190" width="234" height="14" fill="url(#hatch)" />
    <line x1="28" y1="190" x2="262" y2="190" stroke="#1e293b" strokeWidth="2.4" />

    {/* 鉛直基準線 */}
    <line x1="190" y1="22" x2="190" y2="190" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 3" />

    {/* 倒立振子の棒（支点 190,190 から右へ少し傾け、先端 222,42） */}
    <line x1="190" y1="190" x2="222" y2="42" stroke="#1e293b" strokeWidth="4" />
    {/* 質点 m */}
    <circle cx="222" cy="42" r="14" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <text x="222" y="47" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>

    {/* 支点 O */}
    <circle cx="190" cy="190" r="5" fill="#fff" stroke="#1e293b" strokeWidth="2.2" />
    <text x="190" y="218" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
      O
    </text>

    {/* ばね k・ダンパ c（l/2 の位置: y=116, x=206） */}
    <line x1="120" y1="116" x2="206" y2="116" stroke="#1e293b" strokeWidth="2" />
    <line x1="120" y1="98" x2="120" y2="134" stroke="#1e293b" strokeWidth="2" />
    <polyline
      points={springPointsH(42, 120, 98, 5, 7.5)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="80" y="83" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>
    <DamperH x1={42} x2={120} y={134} h={8.5} />
    <text x="80" y="156" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      c
    </text>
    <circle cx="206" cy="116" r="3" fill="#dc2626" />

    {/* 角度 θ（時計回り） */}
    <path
      d="M 190 92 A 98 98 0 0 1 211 94"
      fill="none"
      stroke="#059669"
      strokeWidth="2"
      markerEnd="url(#arrow-emerald)"
    />
    <text x="180" y="84" textAnchor="end" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#059669">
      θ
    </text>

    {/* 寸法 l/2, l/2 */}
    <text x="228" y="88" fontSize="12" fontWeight="700" fill="#334155">
      l/2
    </text>
    <text x="218" y="158" fontSize="12" fontWeight="700" fill="#334155">
      l/2
    </text>

    {/* 重力 g */}
    <line
      x1="286"
      y1="56"
      x2="286"
      y2="104"
      stroke="#1e293b"
      strokeWidth="2"
      markerEnd="url(#arrow)"
    />
    <text x="296" y="85" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      g
    </text>
  </svg>
);

/**
 * 問2-18（期末問1-2）図1-2：クッション付き物体の高さ h からの落下
 */
export const Diagram2_18: React.FC = () => (
  <svg
    viewBox="0 0 280 215"
    className="w-full max-w-[280px] h-auto"
    role="img"
    aria-label="期末問1-2 ばねと粘性減衰器からなるクッションを取り付け、床から高さhから落下する物体"
  >
    {/* 床 */}
    <rect x="46" y="180" width="188" height="14" fill="url(#hatch)" />
    <line x1="46" y1="180" x2="234" y2="180" stroke="#1e293b" strokeWidth="2.4" />

    {/* 物体 */}
    <rect x="86" y="34" width="108" height="46" rx="4" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <text x="140" y="62" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">
      物体 (<tspan fontStyle="italic">m</tspan>)
    </text>

    {/* クッション（ばね k・ダンパ c） */}
    <polyline
      points={springPointsV(114, 80, 128, 4, 8)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <DamperV x={166} y1={80} y2={128} w={8.5} />
    <rect x="92" y="128" width="96" height="8" rx="1" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.6" />

    {/* 高さ h */}
    <line
      x1="68"
      y1="138"
      x2="68"
      y2="178"
      stroke="#475569"
      strokeWidth="1.5"
      markerStart="url(#dim-arrow)"
      markerEnd="url(#dim-arrow)"
    />
    <text x="56" y="162" textAnchor="end" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#334155">
      h
    </text>

    {/* 重力 g */}
    <line
      x1="46"
      y1="40"
      x2="46"
      y2="86"
      stroke="#1e293b"
      strokeWidth="2"
      markerEnd="url(#arrow)"
    />
    <text x="33" y="68" textAnchor="end" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      g
    </text>

    {/* 座標 z（下向き正） */}
    <line
      x1="214"
      y1="136"
      x2="214"
      y2="176"
      stroke="#2563eb"
      strokeWidth="2"
      markerEnd="url(#arrow-blue)"
    />
    <text x="225" y="160" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">
      z
    </text>
  </svg>
);
