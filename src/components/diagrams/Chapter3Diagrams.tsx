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
}> = ({ x1, x2, y, h = 9 }) => {
  const mid = (x1 + x2) / 2;
  const cylLeft = mid - 15;
  const cylRight = mid + 13;
  const pistonX = mid - 1;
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

/** 鉛直粘性ダンパ（ダッシュポット）：y1 上端ピストン側, y2 下端シリンダ側 */
const DamperV: React.FC<{
  x: number;
  y1: number;
  y2: number;
  w?: number;
  invert?: boolean;
}> = ({ x, y1, y2, w = 9, invert = false }) => {
  const mid = (y1 + y2) / 2;
  if (!invert) {
    const cylTop = mid - 10;
    const cylBot = mid + 12;
    const pistonY = mid + 1;
    return (
      <g stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round">
        <line x1={x} y1={y1} x2={x} y2={pistonY} />
        <line x1={x - w + 3} y1={pistonY} x2={x + w - 3} y2={pistonY} />
        <polyline
          points={`${x - w},${cylTop} ${x - w},${cylBot} ${x + w},${cylBot} ${x + w},${cylTop}`}
        />
        <line x1={x} y1={cylBot} x2={x} y2={y2} />
      </g>
    );
  }
  const cylTop = mid - 12;
  const cylBot = mid + 10;
  const pistonY = mid - 1;
  return (
    <g stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round">
      <line x1={x} y1={y1} x2={x} y2={cylTop} />
      <polyline
        points={`${x - w},${cylBot} ${x - w},${cylTop} ${x + w},${cylTop} ${x + w},${cylBot}`}
      />
      <line x1={x - w + 3} y1={pistonY} x2={x + w - 3} y2={pistonY} />
      <line x1={x} y1={pistonY} x2={x} y2={y2} />
    </g>
  );
};

/** 水平加振正弦波マーク */
const SineWaveMiniV: React.FC<{ x: number; y: number; h?: number }> = ({
  x,
  y,
  h = 12,
}) => (
  <path
    d={`M ${x} ${y} C ${x + 5} ${y - h}, ${x + 10} ${y - h}, ${x + 14} ${y} C ${x + 18} ${y + h}, ${x + 23} ${y + h}, ${x + 28} ${y}`}
    fill="none"
    stroke="#dc2626"
    strokeWidth="1.8"
  />
);

/** 車輪付き質量ブロック */
const RollingMass: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  floorY: number;
}> = ({ x, y, w, h, label, floorY }) => {
  const wheelR = (floorY - (y + h)) / 2;
  const cy = y + h + wheelR;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="2"
        fill="#f1f5f9"
        stroke="#1e293b"
        strokeWidth="2.2"
      />
      <text
        x={x + w / 2}
        y={y + h / 2 + 5}
        textAnchor="middle"
        fontSize="14"
        fontStyle="italic"
        fontWeight="700"
        fill="#0f172a"
      >
        {label}
      </text>
      <circle
        cx={x + w * 0.24}
        cy={cy}
        r={wheelR}
        fill="#ffffff"
        stroke="#1e293b"
        strokeWidth="2"
      />
      <circle
        cx={x + w * 0.76}
        cy={cy}
        r={wheelR}
        fill="#ffffff"
        stroke="#1e293b"
        strokeWidth="2"
      />
    </g>
  );
};

/** ハンマー衝撃アイコン（上から質量を叩く） */
const HammerAbove: React.FC<{ cx: number; massTopY: number }> = ({
  cx,
  massTopY,
}) => (
  <g>
    {/* ハンマー柄 */}
    <line
      x1={cx + 10}
      y1={massTopY - 46}
      x2={cx + 46}
      y2={massTopY - 68}
      stroke="#475569"
      strokeWidth="6"
      strokeLinecap="round"
    />
    {/* ハンマーヘッド */}
    <rect
      x={cx - 10}
      y={massTopY - 56}
      width={20}
      height={26}
      rx="3"
      fill="#cbd5e1"
      stroke="#1e293b"
      strokeWidth="2"
      transform={`rotate(-28 ${cx} ${massTopY - 43})`}
    />
    {/* 衝撃矢印 */}
    <line
      x1={cx}
      y1={massTopY - 26}
      x2={cx}
      y2={massTopY - 4}
      stroke="#dc2626"
      strokeWidth="3"
      markerEnd="url(#arrow-red)"
    />
  </g>
);

/**
 * 問3-1（問題集図2-1）：壁 - k1 - m - k2 - x0 = X0 cos ωt
 */
export const Diagram3_1: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[440px]">
    <svg
      viewBox="0 0 460 155"
      className="w-full max-w-[460px] h-auto"
      role="img"
      aria-label="質量mを左の壁にばねk1で、右の強制変位x0=X0cosωtにばねk2で接続した1自由度系"
    >
      {/* 床 */}
      <rect x="30" y="122" width="400" height="16" fill="url(#hatch)" />
      <line x1="30" y1="122" x2="430" y2="122" stroke="#1e293b" strokeWidth="2.4" />
      {/* 左壁 */}
      <rect x="36" y="42" width="16" height="80" fill="url(#hatch-dark)" />
      <line x1="52" y1="42" x2="52" y2="122" stroke="#1e293b" strokeWidth="2.4" />

      {/* k1 ばね */}
      <polyline
        points={springPointsH(52, 162, 86, 5, 10)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="107" y="66" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">
        k<tspan dy="3" fontSize="10" fontStyle="normal">1</tspan>
      </text>

      {/* 質量 m */}
      <RollingMass x={162} y={56} w={76} h={52} label="m" floorY={122} />

      {/* k2 ばね */}
      <polyline
        points={springPointsH(238, 340, 86, 5, 10)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="289" y="66" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">
        k<tspan dy="3" fontSize="10" fontStyle="normal">2</tspan>
      </text>
      <circle cx="344" cy="86" r="4" fill="#ffffff" stroke="#dc2626" strokeWidth="2" />

      {/* 変位 x */}
      <polyline points="200,52 200,32 232,32" fill="none" stroke="#2563eb" strokeWidth="1.9" markerEnd="url(#arrow-blue)" />
      <text x="200" y="24" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">
        x
      </text>

      {/* 強制変位 x0 = X0 cos ωt */}
      <polyline points="344,80 344,58 378,58" fill="none" stroke="#dc2626" strokeWidth="1.9" markerEnd="url(#arrow-red)" />
      <text x="382" y="52" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#dc2626">
        <tspan fontStyle="italic">x</tspan><tspan dy="3" fontSize="9.5">0</tspan>
        <tspan dy="-3"> = </tspan>
        <tspan fontStyle="italic">X</tspan><tspan dy="3" fontSize="9.5">0</tspan>
        <tspan dy="-3">cos</tspan><tspan fontStyle="italic">ωt</tspan>
      </text>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問3-2（図3-2）：天井 h cos ωt - ダンパ c - m - ばね k - 床
 */
export const Diagram3_2: React.FC = () => (
  <svg
    viewBox="0 0 280 230"
    className="w-full max-w-[280px] h-auto"
    role="img"
    aria-label="天井の強制変位h cos ωtにダンパcで接続され、床にばねkで支えられた質量m"
  >
    {/* 天井 */}
    <rect x="46" y="18" width="120" height="14" fill="url(#hatch)" />
    <line x1="46" y1="32" x2="166" y2="32" stroke="#1e293b" strokeWidth="2.4" />
    <SineWaveMiniV x={170} y={24} h={9} />
    <text x="206" y="29" fontSize="13.5" fontWeight="700" fill="#dc2626">
      <tspan fontStyle="italic">h</tspan>cos<tspan fontStyle="italic">ωt</tspan>
    </text>

    {/* 上ダンパ c */}
    <DamperV x={106} y1={32} y2={92} invert />
    <text x="78" y="68" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">
      c
    </text>

    {/* 質量 m */}
    <rect x="70" y="92" width="72" height="44" rx="2" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
    <text x="106" y="120" textAnchor="middle" fontSize="15" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>

    {/* 下ばね k */}
    <polyline
      points={springPointsV(106, 136, 196, 5, 10)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="78" y="170" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">
      k
    </text>

    {/* 床 */}
    <rect x="46" y="196" width="120" height="14" fill="url(#hatch)" />
    <line x1="46" y1="196" x2="166" y2="196" stroke="#1e293b" strokeWidth="2.4" />

    {/* 変位 y */}
    <polyline points="146,114 176,114 176,82" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
    <text x="188" y="92" fontSize="15" fontStyle="italic" fontWeight="700" fill="#2563eb">
      y
    </text>
  </svg>
);

/**
 * 問3-3（図3-3）：壁 - (k // c) - m - k - A0 cos ωt
 */
export const Diagram3_3: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[440px]">
    <svg
      viewBox="0 0 460 168"
      className="w-full max-w-[460px] h-auto"
      role="img"
      aria-label="左壁とばねk・ダンパcの並列、右端にばねkを介して強制変位A0 cos ωtを与えた質量m"
    >
      {/* 床 */}
      <rect x="26" y="128" width="408" height="16" fill="url(#hatch)" />
      <line x1="26" y1="128" x2="434" y2="128" stroke="#1e293b" strokeWidth="2.4" />
      {/* 左壁 */}
      <rect x="34" y="34" width="16" height="94" fill="url(#hatch-dark)" />
      <line x1="50" y1="34" x2="50" y2="128" stroke="#1e293b" strokeWidth="2.4" />

      {/* 並列分岐 */}
      <line x1="50" y1="86" x2="72" y2="86" stroke="#1e293b" strokeWidth="2" />
      <line x1="72" y1="62" x2="72" y2="108" stroke="#1e293b" strokeWidth="2" />
      <line x1="166" y1="62" x2="166" y2="108" stroke="#1e293b" strokeWidth="2" />
      <line x1="166" y1="86" x2="184" y2="86" stroke="#1e293b" strokeWidth="2" />

      {/* 上ばね k */}
      <polyline
        points={springPointsH(72, 166, 62, 5, 8)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="119" y="47" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">
        k
      </text>

      {/* 下ダンパ c */}
      <DamperH x1={72} x2={166} y={108} h={8} />
      <text x="119" y="96" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#1e293b">
        c
      </text>

      {/* 質量 m */}
      <RollingMass x={184} y={58} w={74} h={54} label="m" floorY={128} />

      {/* 右ばね k */}
      <polyline
        points={springPointsH(258, 366, 86, 5, 9)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="312" y="68" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">
        k
      </text>

      {/* 右端強制変位板 */}
      <line x1="366" y1="62" x2="366" y2="110" stroke="#1e293b" strokeWidth="2.4" />
      <path
        d="M 352 120 L 380 120 M 358 116 L 352 120 L 358 124 M 374 116 L 380 120 L 374 124"
        fill="none"
        stroke="#dc2626"
        strokeWidth="1.6"
      />
      <text x="394" y="92" fontSize="13" fontWeight="700" fill="#dc2626">
        <tspan fontStyle="italic">A</tspan><tspan dy="3" fontSize="9.5">0</tspan>
        <tspan dy="-3">cos</tspan><tspan fontStyle="italic">ωt</tspan>
      </text>

      {/* 変位 x */}
      <polyline points="221,54 221,30 256,30" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
      <text x="221" y="22" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">
        x
      </text>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問3-4（図3-4）：(a) 自由振動系 / (b) 調和外力 P0 cos ωt 加振系
 */
export const Diagram3_4: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[360px]">
    <svg
      viewBox="0 0 380 220"
      className="w-full max-w-[380px] h-auto"
      role="img"
      aria-label="図3-4 (a)自由振動系と(b)調和外力P0cosωtを加えた1自由度減衰系"
    >
      {/* (a) */}
      <g transform="translate(0, 0)">
        <rect x="60" y="64" width="66" height="40" rx="2" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
        <text x="93" y="89" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">m</text>
        <line x1="93" y1="104" x2="93" y2="116" stroke="#1e293b" strokeWidth="2" />
        <line x1="68" y1="116" x2="118" y2="116" stroke="#1e293b" strokeWidth="2" />
        <polyline points={springPointsV(68, 116, 168, 5, 8)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
        <text x="48" y="148" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#1e293b">k</text>
        <DamperV x={118} y1={116} y2={168} w={8} />
        <text x="140" y="148" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#1e293b">c</text>
        <line x1="68" y1="168" x2="118" y2="168" stroke="#1e293b" strokeWidth="2" />
        <line x1="93" y1="168" x2="93" y2="180" stroke="#1e293b" strokeWidth="2" />
        <rect x="40" y="180" width="106" height="14" fill="url(#hatch)" />
        <line x1="40" y1="180" x2="146" y2="180" stroke="#1e293b" strokeWidth="2.4" />
        <polyline points="130,84 156,84 156,56" fill="none" stroke="#2563eb" strokeWidth="1.9" markerEnd="url(#arrow-blue)" />
        <text x="156" y="48" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>
        <text x="93" y="212" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#334155">(a)</text>
      </g>

      {/* (b) */}
      <g transform="translate(195, 0)">
        <line x1="93" y1="62" x2="93" y2="30" stroke="#dc2626" strokeWidth="3.2" markerEnd="url(#arrow-red)" />
        <text x="93" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill="#dc2626">
          <tspan fontStyle="italic">P</tspan><tspan dy="3" fontSize="9.5">0</tspan>
          <tspan dy="-3">cos</tspan><tspan fontStyle="italic">ωt</tspan>
        </text>
        <rect x="60" y="64" width="66" height="40" rx="2" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
        <text x="93" y="89" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">m</text>
        <line x1="93" y1="104" x2="93" y2="116" stroke="#1e293b" strokeWidth="2" />
        <line x1="68" y1="116" x2="118" y2="116" stroke="#1e293b" strokeWidth="2" />
        <polyline points={springPointsV(68, 116, 168, 5, 8)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
        <text x="48" y="148" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#1e293b">k</text>
        <DamperV x={118} y1={116} y2={168} w={8} />
        <text x="140" y="148" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#1e293b">c</text>
        <line x1="68" y1="168" x2="118" y2="168" stroke="#1e293b" strokeWidth="2" />
        <line x1="93" y1="168" x2="93" y2="180" stroke="#1e293b" strokeWidth="2" />
        <rect x="40" y="180" width="106" height="14" fill="url(#hatch)" />
        <line x1="40" y1="180" x2="146" y2="180" stroke="#1e293b" strokeWidth="2.4" />
        <polyline points="130,84 156,84 156,56" fill="none" stroke="#2563eb" strokeWidth="1.9" markerEnd="url(#arrow-blue)" />
        <text x="156" y="48" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>
        <text x="93" y="212" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#334155">(b)</text>
      </g>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問3-5（図3-5）：床振動計測装置（地震計モデル）
 */
export const Diagram3_5: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[440px]">
    <svg
      viewBox="0 0 460 190"
      className="w-full max-w-[460px] h-auto"
      role="img"
      aria-label="床の変位x0に固定された台とばねk・ダンパcで結ばれた質量m、ペン先の相対変位xrを表す振動計測装置"
    >
      {/* 床 */}
      <rect x="26" y="150" width="380" height="14" fill="url(#hatch)" />
      <line x1="26" y1="150" x2="406" y2="150" stroke="#1e293b" strokeWidth="2.4" />

      {/* 台（床に固定） */}
      <rect x="46" y="110" width="82" height="40" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2.2" />
      <rect x="46" y="70" width="22" height="40" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2.2" />
      <text x="87" y="135" textAnchor="middle" fontSize="13" fontWeight="700" fill="#334155">台</text>

      {/* 並列接続 k, c */}
      <line x1="128" y1="122" x2="146" y2="122" stroke="#1e293b" strokeWidth="2" />
      <line x1="146" y1="100" x2="146" y2="140" stroke="#1e293b" strokeWidth="2" />
      <line x1="234" y1="100" x2="234" y2="140" stroke="#1e293b" strokeWidth="2" />
      <line x1="234" y1="122" x2="250" y2="122" stroke="#1e293b" strokeWidth="2" />
      <polyline points={springPointsH(146, 234, 100, 5, 8)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
      <text x="190" y="84" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#1e293b">k</text>
      <DamperH x1={146} x2={234} y={138} h={7} />
      <text x="190" y="125" textAnchor="middle" fontSize="13" fontStyle="italic" fontWeight="700" fill="#1e293b">c</text>

      {/* 質量 m */}
      <RollingMass x={250} y={84} w={82} h={52} label="m" floorY={150} />

      {/* ペン腕とペン先 */}
      <polyline points="250,90 250,62 114,62 114,90" fill="none" stroke="#0f172a" strokeWidth="2.4" />
      <polygon points="114,108 110,90 118,90" fill="#0f172a" />
      <text x="90" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">ペン</text>

      {/* 相対変位 xr */}
      <line x1="68" y1="90" x2="110" y2="90" stroke="#059669" strokeWidth="1.8" markerEnd="url(#arrow-emerald)" />
      <text x="89" y="84" textAnchor="middle" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#059669">
        x<tspan dy="3" fontSize="9.5" fontStyle="normal">r</tspan>
      </text>

      {/* 絶対変位 x */}
      <polyline points="291,80 291,34 342,34" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
      <text x="354" y="39" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>

      {/* 床変位 x0 */}
      <polyline points="384,160 384,174 422,174" fill="none" stroke="#dc2626" strokeWidth="2" markerEnd="url(#arrow-red)" />
      <text x="434" y="179" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#dc2626">
        x<tspan dy="3" fontSize="9.5" fontStyle="normal">0</tspan>
      </text>
      <text x="58" y="178" fontSize="12.5" fontWeight="700" fill="#334155">床</text>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問3-6（図3-6）：天井 H cos ωt - ダンパ c - m - 並列(k, c) - 床
 */
export const Diagram3_6: React.FC = () => (
  <svg
    viewBox="0 0 280 240"
    className="w-full max-w-[280px] h-auto"
    role="img"
    aria-label="天井にダンパcで接続され、床にばねkとダンパcの並列で支えられた質量m"
  >
    {/* 天井 */}
    <rect x="44" y="16" width="120" height="14" fill="url(#hatch)" />
    <line x1="44" y1="30" x2="164" y2="30" stroke="#1e293b" strokeWidth="2.4" />
    <SineWaveMiniV x={168} y={22} h={9} />
    <text x="204" y="27" fontSize="13.5" fontWeight="700" fill="#dc2626">
      <tspan fontStyle="italic">H</tspan>cos<tspan fontStyle="italic">ωt</tspan>
    </text>

    {/* 上ダンパ c */}
    <DamperV x={104} y1={30} y2={88} invert />
    <text x="76" y="64" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">
      c
    </text>

    {/* 質量 m */}
    <rect x="68" y="88" width="72" height="42" rx="2" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
    <text x="104" y="114" textAnchor="middle" fontSize="15" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>

    {/* 下並列 k // c */}
    <line x1="104" y1="130" x2="104" y2="142" stroke="#1e293b" strokeWidth="2" />
    <line x1="76" y1="142" x2="132" y2="142" stroke="#1e293b" strokeWidth="2" />
    <polyline points={springPointsV(76, 142, 198, 5, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <text x="54" y="176" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">k</text>
    <DamperV x={132} y1={142} y2={198} w={8} />
    <text x="156" y="176" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">c</text>
    <line x1="76" y1="198" x2="132" y2="198" stroke="#1e293b" strokeWidth="2" />
    <line x1="104" y1="198" x2="104" y2="210" stroke="#1e293b" strokeWidth="2" />

    {/* 床 */}
    <rect x="44" y="210" width="120" height="14" fill="url(#hatch)" />
    <line x1="44" y1="210" x2="164" y2="210" stroke="#1e293b" strokeWidth="2.4" />

    {/* 変位 x */}
    <polyline points="146,109 178,109 178,76" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
    <text x="190" y="88" fontSize="15" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>
  </svg>
);

/**
 * 問3-7（図3-7）：1自由度減衰系（m=1kg, ζ=0.5）
 */
export const Diagram3_7: React.FC = () => (
  <svg
    viewBox="0 0 240 200"
    className="w-full max-w-[240px] h-auto"
    role="img"
    aria-label="ばねとダンパが並列接続された1自由度振動系"
  >
    <rect x="64" y="42" width="76" height="44" rx="2" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
    <text x="102" y="69" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">m</tspan>=1 kg
    </text>
    <line x1="102" y1="86" x2="102" y2="98" stroke="#1e293b" strokeWidth="2" />
    <line x1="74" y1="98" x2="130" y2="98" stroke="#1e293b" strokeWidth="2" />
    <polyline points={springPointsV(74, 98, 158, 5, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <text x="52" y="132" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">k</text>
    <DamperV x={130} y1={98} y2={158} w={9} />
    <text x="154" y="132" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">c</text>
    <line x1="74" y1="158" x2="130" y2="158" stroke="#1e293b" strokeWidth="2" />
    <line x1="102" y1="158" x2="102" y2="170" stroke="#1e293b" strokeWidth="2" />
    <rect x="44" y="170" width="116" height="14" fill="url(#hatch)" />
    <line x1="44" y1="170" x2="160" y2="170" stroke="#1e293b" strokeWidth="2.4" />
    <polyline points="146,64 176,64 176,34" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
    <text x="190" y="42" fontSize="15" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>
  </svg>
);

/**
 * 問3-8（図3-8）：(a) 不減衰 1.0kg / (b) ダンパ追加 1.0kg
 */
export const Diagram3_8: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[340px]">
    <svg
      viewBox="0 0 360 218"
      className="w-full max-w-[360px] h-auto"
      role="img"
      aria-label="図3-8 (a)ばねのみの1.0kg系と(b)ダンパを追加した1.0kg系にP0cos6.0tが作用"
    >
      {/* (a) */}
      <g transform="translate(0, 0)">
        <line x1="90" y1="62" x2="90" y2="30" stroke="#dc2626" strokeWidth="3.2" markerEnd="url(#arrow-red)" />
        <text x="90" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill="#dc2626">
          <tspan fontStyle="italic">P</tspan><tspan dy="3" fontSize="9.5">0</tspan>
          <tspan dy="-3">cos6.0</tspan><tspan fontStyle="italic">t</tspan>
        </text>
        <rect x="52" y="64" width="76" height="40" rx="2" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
        <text x="90" y="89" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0f172a">1.0 kg</text>
        <polyline points={springPointsV(90, 104, 176, 6, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
        <text x="68" y="144" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#1e293b">k</text>
        <rect x="42" y="176" width="96" height="14" fill="url(#hatch)" />
        <line x1="42" y1="176" x2="138" y2="176" stroke="#1e293b" strokeWidth="2.4" />
        <text x="90" y="210" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#334155">(a)</text>
      </g>

      {/* (b) */}
      <g transform="translate(180, 0)">
        <line x1="90" y1="62" x2="90" y2="30" stroke="#dc2626" strokeWidth="3.2" markerEnd="url(#arrow-red)" />
        <text x="90" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill="#dc2626">
          <tspan fontStyle="italic">P</tspan><tspan dy="3" fontSize="9.5">0</tspan>
          <tspan dy="-3">cos6.0</tspan><tspan fontStyle="italic">t</tspan>
        </text>
        <rect x="52" y="64" width="76" height="40" rx="2" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
        <text x="90" y="89" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0f172a">1.0 kg</text>
        <line x1="90" y1="104" x2="90" y2="114" stroke="#1e293b" strokeWidth="2" />
        <line x1="66" y1="114" x2="114" y2="114" stroke="#1e293b" strokeWidth="2" />
        <polyline points={springPointsV(66, 114, 166, 5, 8)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
        <text x="46" y="144" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#1e293b">k</text>
        <DamperV x={114} y1={114} y2={166} w={8} />
        <text x="136" y="144" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#1e293b">c</text>
        <line x1="66" y1="166" x2="114" y2="166" stroke="#1e293b" strokeWidth="2" />
        <line x1="90" y1="166" x2="90" y2="176" stroke="#1e293b" strokeWidth="2" />
        <rect x="42" y="176" width="96" height="14" fill="url(#hatch)" />
        <line x1="42" y1="176" x2="138" y2="176" stroke="#1e293b" strokeWidth="2.4" />
        <text x="90" y="210" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#334155">(b)</text>
      </g>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問3-9（図3-9）：正弦波状路面（振幅 Y0, 波長 L）を速度 V で走行する1自由度系
 */
export const Diagram3_9: React.FC = () => {
  // 正弦波パス生成（x=50 から x=400, 波長 L=150, 振幅 16, y=166 が基準）
  const wavePts: string[] = [];
  const startX = 50;
  const endX = 400;
  const baseY = 166;
  const L = 150;
  const amp = 16;
  for (let x = startX; x <= endX; x += 2) {
    const y = baseY - amp * Math.sin(((x - startX) / L) * 2 * Math.PI);
    wavePts.push(`${x},${y.toFixed(1)}`);
  }
  // 接触点 P は x=228
  const pX = 228;
  const pY = baseY - amp * Math.sin(((pX - startX) / L) * 2 * Math.PI);
  const hatchPath = `M ${wavePts.join(' L ')} L ${endX},${baseY + 28} L ${startX},${baseY + 28} Z`;

  return (
    <ScrollableSvgBox minWidthClass="min-w-[440px]">
      <svg
        viewBox="0 0 460 220"
        className="w-full max-w-[460px] h-auto"
        role="img"
        aria-label="振幅Y0・波長Lの正弦波状路面を一定速度Vで走行する1自由度振動系"
      >
        {/* 路面ハッチング */}
        <path d={hatchPath} fill="url(#hatch)" opacity="0.65" />
        <polyline
          points={wavePts.join(' ')}
          fill="none"
          stroke="#1e293b"
          strokeWidth="2.4"
        />

        {/* X-Y 座標軸 */}
        <line x1={startX} y1={baseY} x2={426} y2={baseY} stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <text x="436" y={baseY + 4} fontSize="13" fontStyle="italic" fontWeight="700" fill="#334155">X</text>
        <line x1={startX} y1={baseY + 6} x2={startX} y2={24} stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <text x={startX - 14} y="30" fontSize="13" fontStyle="italic" fontWeight="700" fill="#334155">Y</text>
        <text x={startX - 14} y={baseY + 14} fontSize="12.5" fontWeight="700" fill="#334155">O</text>

        {/* 振幅 Y0 寸法 */}
        <line x1={startX + L / 4} y1={baseY} x2={startX + L / 4} y2={baseY - amp} stroke="#059669" strokeWidth="1.5" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
        <text x={startX + L / 4 + 14} y={baseY - 4} fontSize="12" fontStyle="italic" fontWeight="700" fill="#059669">
          Y<tspan dy="3" fontSize="9" fontStyle="normal">0</tspan>
        </text>

        {/* 波長 L 寸法（1周期: startX+L/2 -> startX+3L/2） */}
        <line x1={startX + L / 2} y1={baseY + 34} x2={startX + 1.5 * L} y2={baseY + 34} stroke="#475569" strokeWidth="1.4" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
        <line x1={startX + L / 2} y1={baseY} x2={startX + L / 2} y2={baseY + 40} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={startX + 1.5 * L} y1={baseY} x2={startX + 1.5 * L} y2={baseY + 40} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
        <text x={startX + L} y={baseY + 48} textAnchor="middle" fontSize="13" fontStyle="italic" fontWeight="700" fill="#334155">
          L
        </text>

        {/* 接触点 P */}
        <circle cx={pX} cy={pY} r="4.5" fill="#dc2626" stroke="#ffffff" strokeWidth="1.2" />
        <text x={pX - 16} y={pY - 6} fontSize="12.5" fontWeight="700" fill="#dc2626">P</text>

        {/* ばね k とダンパ c（並列） */}
        <line x1={pX} y1={pY - 4} x2={pX} y2="128" stroke="#1e293b" strokeWidth="2" />
        <line x1={pX - 24} y1="128" x2={pX + 24} y2="128" stroke="#1e293b" strokeWidth="2" />
        <polyline points={springPointsV(pX - 24, 78, 128, 4, 8)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
        <text x={pX - 42} y="108" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#1e293b">k</text>
        <DamperV x={pX + 24} y1={78} y2={128} w={8} />
        <text x={pX + 44} y="108" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#1e293b">c</text>
        <line x1={pX - 24} y1="78" x2={pX + 24} y2="78" stroke="#1e293b" strokeWidth="2" />
        <line x1={pX} y1="78" x2={pX} y2="66" stroke="#1e293b" strokeWidth="2" />

        {/* 質量 m */}
        <rect x={pX - 36} y="28" width="72" height="38" rx="2" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
        <text x={pX} y="52" textAnchor="middle" fontSize="14.5" fontStyle="italic" fontWeight="700" fill="#0f172a">m</text>

        {/* 速度 V */}
        <line x1={pX + 42} y1="47" x2={pX + 86} y2="47" stroke="#dc2626" strokeWidth="2.4" markerEnd="url(#arrow-red)" />
        <text x={pX + 98} y="52" fontSize="14" fontStyle="italic" fontWeight="700" fill="#dc2626">V</text>

        {/* 変位 y */}
        <polyline points={`${pX - 40},47 ${pX - 64},47 ${pX - 64},20`} fill="none" stroke="#2563eb" strokeWidth="1.9" markerEnd="url(#arrow-blue)" />
        <text x={pX - 78} y="30" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">y</text>
      </svg>
    </ScrollableSvgBox>
  );
};

/**
 * 問4-1（図4-1）：不減衰系にハンマーで真上から衝撃力（力積 D）
 */
export const Diagram4_1: React.FC = () => (
  <svg
    viewBox="0 0 240 230"
    className="w-full max-w-[240px] h-auto"
    role="img"
    aria-label="不減衰1自由度系の質量mにハンマーで真上から力積Dの衝撃を与える図"
  >
    <HammerAbove cx={114} massTopY={88} />
    <text x="150" y="76" fontSize="12" fontWeight="700" fill="#dc2626">
      力積 <tspan fontStyle="italic">D</tspan>
    </text>
    <rect x="78" y="88" width="72" height="40" rx="2" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
    <text x="114" y="113" textAnchor="middle" fontSize="15" fontStyle="italic" fontWeight="700" fill="#0f172a">m</text>
    <polyline points={springPointsV(114, 128, 198, 6, 10)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <text x="86" y="166" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">k</text>
    <rect x="54" y="198" width="120" height="14" fill="url(#hatch)" />
    <line x1="54" y1="198" x2="174" y2="198" stroke="#1e293b" strokeWidth="2.4" />
    <polyline points="72,108 46,108 46,72" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
    <text x="34" y="82" fontSize="14.5" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>
  </svg>
);

/**
 * 問4-2（図4-2）：減衰系にハンマーで真上から衝撃力（力積 12 Ns）
 */
export const Diagram4_2: React.FC = () => (
  <svg
    viewBox="0 0 260 232"
    className="w-full max-w-[260px] h-auto"
    role="img"
    aria-label="減衰1自由度系の質量mにハンマーで真上から12Nsの衝撃を与える図"
  >
    <HammerAbove cx={114} massTopY={86} />
    <text x="150" y="74" fontSize="12" fontWeight="700" fill="#dc2626">
      12 Ns
    </text>
    <rect x="78" y="86" width="72" height="40" rx="2" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
    <text x="114" y="111" textAnchor="middle" fontSize="15" fontStyle="italic" fontWeight="700" fill="#0f172a">m</text>
    <line x1="114" y1="126" x2="114" y2="138" stroke="#1e293b" strokeWidth="2" />
    <line x1="86" y1="138" x2="142" y2="138" stroke="#1e293b" strokeWidth="2" />
    <polyline points={springPointsV(86, 138, 190, 5, 8)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <text x="64" y="168" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">k</text>
    <DamperV x={142} y1={138} y2={190} w={8} />
    <text x="166" y="168" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">c</text>
    <line x1="86" y1="190" x2="142" y2="190" stroke="#1e293b" strokeWidth="2" />
    <line x1="114" y1="190" x2="114" y2="202" stroke="#1e293b" strokeWidth="2" />
    <rect x="54" y="202" width="120" height="14" fill="url(#hatch)" />
    <line x1="54" y1="202" x2="174" y2="202" stroke="#1e293b" strokeWidth="2.4" />
    <polyline points="154,106 184,106 184,70" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
    <text x="196" y="80" fontSize="14.5" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>
  </svg>
);

/**
 * 問4-3（図4-3）：インパルス応答計測の1自由度減衰系
 */
export const Diagram4_3: React.FC = () => (
  <svg
    viewBox="0 0 240 198"
    className="w-full max-w-[240px] h-auto"
    role="img"
    aria-label="インパルス応答を計測する1自由度減衰振動系"
  >
    <rect x="66" y="40" width="72" height="42" rx="2" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
    <text x="102" y="66" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">m</text>
    <line x1="102" y1="82" x2="102" y2="94" stroke="#1e293b" strokeWidth="2" />
    <line x1="74" y1="94" x2="130" y2="94" stroke="#1e293b" strokeWidth="2" />
    <polyline points={springPointsV(74, 94, 154, 5, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <text x="52" y="128" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">k</text>
    <DamperV x={130} y1={94} y2={154} w={9} />
    <text x="154" y="128" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">c</text>
    <line x1="74" y1="154" x2="130" y2="154" stroke="#1e293b" strokeWidth="2" />
    <line x1="102" y1="154" x2="102" y2="166" stroke="#1e293b" strokeWidth="2" />
    <rect x="44" y="166" width="116" height="14" fill="url(#hatch)" />
    <line x1="44" y1="166" x2="160" y2="166" stroke="#1e293b" strokeWidth="2.4" />
    <polyline points="144,60 176,60 176,28" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
    <text x="190" y="38" fontSize="15" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>
  </svg>
);

/**
 * 問4-4（図4-4）：(a) 不減衰系 ＋ (b) 方形波1波（0〜t1, 高さ P0）
 */
export const Diagram4_4: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[430px]">
    <svg
      viewBox="0 0 450 205"
      className="w-full max-w-[450px] h-auto"
      role="img"
      aria-label="図4-4 (a)不減衰1自由度系と(b)時間0からt1まで大きさP0の方形波1波"
    >
      {/* (a) */}
      <g transform="translate(0, 0)">
        <line x1="90" y1="62" x2="90" y2="26" stroke="#dc2626" strokeWidth="3.2" markerEnd="url(#arrow-red)" />
        <text x="72" y="42" fontSize="14" fontStyle="italic" fontWeight="700" fill="#dc2626">P</text>
        <rect x="56" y="64" width="68" height="38" rx="2" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
        <text x="90" y="88" textAnchor="middle" fontSize="14.5" fontStyle="italic" fontWeight="700" fill="#0f172a">m</text>
        <polyline points={springPointsV(90, 102, 166, 5, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
        <text x="68" y="138" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">k</text>
        <rect x="44" y="166" width="92" height="13" fill="url(#hatch)" />
        <line x1="44" y1="166" x2="136" y2="166" stroke="#1e293b" strokeWidth="2.4" />
        <polyline points="128,83 152,83 152,52" fill="none" stroke="#2563eb" strokeWidth="1.9" markerEnd="url(#arrow-blue)" />
        <text x="152" y="44" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>
        <text x="90" y="198" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#334155">(a)</text>
      </g>

      {/* (b) 方形波 */}
      <g transform="translate(205, 16)">
        {/* 軸 */}
        <line x1="28" y1="138" x2="220" y2="138" stroke="#1e293b" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="28" y1="138" x2="28" y2="18" stroke="#1e293b" strokeWidth="2" markerEnd="url(#arrow)" />
        <text x="16" y="24" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">P</text>
        <text x="226" y="142" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">t</text>
        <text x="16" y="152" fontSize="12.5" fontWeight="600" fill="#475569">O</text>

        {/* 波形塗り */}
        <rect x="28" y="64" width="96" height="74" fill="#fee2e2" opacity="0.7" />
        {/* 波形線 */}
        <polyline
          points="28,64 124,64 124,138 206,138"
          fill="none"
          stroke="#dc2626"
          strokeWidth="2.8"
          strokeLinejoin="miter"
        />
        <text x="12" y="69" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#dc2626">
          <tspan fontStyle="italic">P</tspan><tspan dy="3" fontSize="9.5">0</tspan>
        </text>
        <text x="124" y="156" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#1e293b">
          <tspan fontStyle="italic">t</tspan><tspan dy="3" fontSize="9.5">1</tspan>
        </text>
        <text x="118" y="182" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#334155">(b) 方形波1波</text>
      </g>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問4-5（図4-5）：(a) 不減衰系 ＋ (b) 三角波1波（0〜T, 高さ P0→0）
 */
export const Diagram4_5: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[430px]">
    <svg
      viewBox="0 0 450 205"
      className="w-full max-w-[450px] h-auto"
      role="img"
      aria-label="図4-5 (a)不減衰1自由度系と(b)t=0でP0からt=Tで0へ直線減少する三角波1波"
    >
      {/* (a) */}
      <g transform="translate(0, 0)">
        <line x1="90" y1="62" x2="90" y2="26" stroke="#dc2626" strokeWidth="3.2" markerEnd="url(#arrow-red)" />
        <text x="72" y="42" fontSize="14" fontStyle="italic" fontWeight="700" fill="#dc2626">P</text>
        <rect x="56" y="64" width="68" height="38" rx="2" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
        <text x="90" y="88" textAnchor="middle" fontSize="14.5" fontStyle="italic" fontWeight="700" fill="#0f172a">m</text>
        <polyline points={springPointsV(90, 102, 166, 5, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
        <text x="68" y="138" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">k</text>
        <rect x="44" y="166" width="92" height="13" fill="url(#hatch)" />
        <line x1="44" y1="166" x2="136" y2="166" stroke="#1e293b" strokeWidth="2.4" />
        <polyline points="128,83 152,83 152,52" fill="none" stroke="#2563eb" strokeWidth="1.9" markerEnd="url(#arrow-blue)" />
        <text x="152" y="44" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>
        <text x="90" y="198" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#334155">(a)</text>
      </g>

      {/* (b) 三角波 */}
      <g transform="translate(205, 16)">
        <line x1="28" y1="138" x2="220" y2="138" stroke="#1e293b" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="28" y1="138" x2="28" y2="18" stroke="#1e293b" strokeWidth="2" markerEnd="url(#arrow)" />
        <text x="16" y="24" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">P</text>
        <text x="226" y="142" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">t</text>
        <text x="16" y="152" fontSize="12.5" fontWeight="600" fill="#475569">O</text>

        {/* 波形塗り */}
        <polygon points="28,138 28,64 138,138" fill="#fef3c7" opacity="0.8" />
        {/* 波形線 */}
        <polyline
          points="28,64 138,138 206,138"
          fill="none"
          stroke="#d97706"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <text x="12" y="69" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#d97706">
          <tspan fontStyle="italic">P</tspan><tspan dy="3" fontSize="9.5">0</tspan>
        </text>
        <text x="138" y="156" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#1e293b">T</text>
        <text x="118" y="182" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#334155">(b) 三角波1波</text>
      </g>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問4-6（図4-6）：(a) 水平ばね質量系 ＋ (b) 時刻 0〜T1 のステップ状方形波外力 F0
 */
export const Diagram4_6: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[500px]">
    <svg
      viewBox="0 0 520 175"
      className="w-full max-w-[520px] h-auto"
      role="img"
      aria-label="図4-6 (a)水平ばね質量系と(b)時刻0からT1の間だけ一定外力F0を加えるステップ波形"
    >
      {/* (a) */}
      <g transform="translate(0, 0)">
        <rect x="20" y="122" width="236" height="14" fill="url(#hatch)" />
        <line x1="20" y1="122" x2="256" y2="122" stroke="#1e293b" strokeWidth="2.4" />
        <rect x="24" y="42" width="14" height="80" fill="url(#hatch-dark)" />
        <line x1="38" y1="42" x2="38" y2="122" stroke="#1e293b" strokeWidth="2.4" />
        <polyline points={springPointsH(38, 128, 86, 5, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
        <text x="83" y="68" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">k</text>
        <RollingMass x={128} y={56} w={68} h={52} label="m" floorY={122} />
        <line x1="196" y1="86" x2="240" y2="86" stroke="#dc2626" strokeWidth="3" markerEnd="url(#arrow-red)" />
        <text x="224" y="72" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#dc2626">F(t)</text>
        <polyline points="162,52 162,28 196,28" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
        <text x="162" y="20" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>
        <text x="138" y="162" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#334155">(a)</text>
      </g>

      {/* (b) */}
      <g transform="translate(285, 8)">
        <line x1="28" y1="118" x2="212" y2="118" stroke="#1e293b" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="28" y1="118" x2="28" y2="14" stroke="#1e293b" strokeWidth="2" markerEnd="url(#arrow)" />
        <text x="14" y="20" fontSize="13" fontStyle="italic" fontWeight="700" fill="#1e293b">F(t)</text>
        <text x="220" y="122" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#1e293b">t</text>
        <text x="16" y="132" fontSize="12.5" fontWeight="600" fill="#475569">O</text>

        {/* 塗り */}
        <rect x="28" y="52" width="96" height="66" fill="#dbeafe" opacity="0.8" />
        {/* 波形 */}
        <polyline
          points="28,52 124,52 124,118 200,118"
          fill="none"
          stroke="#2563eb"
          strokeWidth="2.8"
          strokeLinejoin="miter"
        />
        <text x="12" y="57" textAnchor="middle" fontSize="13" fontWeight="700" fill="#2563eb">
          <tspan fontStyle="italic">F</tspan><tspan dy="3" fontSize="9.5">0</tspan>
        </text>
        <text x="124" y="136" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e293b">
          <tspan fontStyle="italic">T</tspan><tspan dy="3" fontSize="9.5">1</tspan>
        </text>
        <text x="118" y="154" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#334155">(b) ステップ状外力</text>
      </g>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問5-1（図5-1）：不減衰系・床の強制変位 x0 = h cos ωt
 */
export const Diagram5_1: React.FC = () => (
  <svg
    viewBox="0 0 280 210"
    className="w-full max-w-[280px] h-auto"
    role="img"
    aria-label="ばねkで支えられた質量mの床に強制変位x0=hcosωtを与える1自由度系"
  >
    <rect x="64" y="42" width="76" height="42" rx="2" fill="#f1f5f9" stroke="#1e293b" strokeWidth="2.2" />
    <text x="102" y="68" textAnchor="middle" fontSize="15" fontStyle="italic" fontWeight="700" fill="#0f172a">m</text>
    <polyline points={springPointsV(102, 84, 166, 6, 10)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <text x="74" y="128" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">k</text>

    {/* 動く床 */}
    <line x1="56" y1="166" x2="148" y2="166" stroke="#1e293b" strokeWidth="2.8" />
    <SineWaveMiniV x={154} y={166} h={9} />
    <text x="190" y="171" fontSize="12.5" fontWeight="700" fill="#dc2626">
      <tspan fontStyle="italic">x</tspan><tspan dy="3" fontSize="9.5">0</tspan>
      <tspan dy="-3">=</tspan><tspan fontStyle="italic">h</tspan>cos<tspan fontStyle="italic">ωt</tspan>
    </text>

    {/* 変位 x */}
    <polyline points="146,63 176,63 176,30" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
    <text x="190" y="40" fontSize="15" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>
  </svg>
);

/**
 * 問5-2（図5-2）：壁 - ダンパ c - m - ばね k - x0 = h cos ωt
 */
export const Diagram5_2: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[450px]">
    <svg
      viewBox="0 0 470 165"
      className="w-full max-w-[470px] h-auto"
      role="img"
      aria-label="左壁にダンパcで接続され、右端にばねkを介して強制変位x0=hcosωtを与えた質量m"
    >
      <rect x="34" y="126" width="380" height="14" fill="url(#hatch)" />
      <line x1="34" y1="126" x2="414" y2="126" stroke="#1e293b" strokeWidth="2.4" />
      <rect x="42" y="40" width="16" height="86" fill="url(#hatch-dark)" />
      <line x1="58" y1="40" x2="58" y2="126" stroke="#1e293b" strokeWidth="2.4" />

      {/* 伝達力 Ts 表示 */}
      <line x1="58" y1="86" x2="36" y2="86" stroke="#059669" strokeWidth="2.4" markerEnd="url(#arrow-emerald)" />
      <text x="20" y="91" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#059669">
        <tspan fontStyle="italic">T</tspan><tspan dy="3" fontSize="9.5">s</tspan>
      </text>

      {/* 左ダンパ c */}
      <DamperH x1={58} x2={166} y={86} h={9} />
      <text x="112" y="66" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">c</text>

      {/* 質量 m */}
      <RollingMass x={166} y={56} w={74} h={54} label="m" floorY={126} />

      {/* 右ばね k */}
      <polyline points={springPointsH(240, 344, 86, 5, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
      <text x="292" y="66" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">k</text>

      {/* 右端強制変位板 */}
      <line x1="344" y1="62" x2="344" y2="110" stroke="#1e293b" strokeWidth="2.4" />
      <path
        d="M 330 118 L 358 118 M 336 114 L 330 118 L 336 122 M 352 114 L 358 118 L 352 122"
        fill="none"
        stroke="#dc2626"
        strokeWidth="1.6"
      />
      <text x="364" y="91" fontSize="12.5" fontWeight="700" fill="#dc2626">
        <tspan fontStyle="italic">x</tspan><tspan dy="3" fontSize="9.5">0</tspan>
        <tspan dy="-3">=</tspan><tspan fontStyle="italic">h</tspan>cos<tspan fontStyle="italic">ωt</tspan>
      </text>

      {/* 変位 x */}
      <polyline points="203,52 203,28 238,28" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
      <text x="203" y="20" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問5-3（図5-3）：壁 - ばね k - m - ダンパ c - x0 = A sin ωt
 */
export const Diagram5_3: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[450px]">
    <svg
      viewBox="0 0 470 165"
      className="w-full max-w-[470px] h-auto"
      role="img"
      aria-label="左壁にばねkで接続され、右端にダンパcを介して強制変位x0=Asinωtを与えた質量m"
    >
      <rect x="34" y="126" width="380" height="14" fill="url(#hatch)" />
      <line x1="34" y1="126" x2="414" y2="126" stroke="#1e293b" strokeWidth="2.4" />
      <rect x="42" y="40" width="16" height="86" fill="url(#hatch-dark)" />
      <line x1="58" y1="40" x2="58" y2="126" stroke="#1e293b" strokeWidth="2.4" />

      {/* 伝達力 Tf 表示 */}
      <line x1="58" y1="86" x2="36" y2="86" stroke="#059669" strokeWidth="2.4" markerEnd="url(#arrow-emerald)" />
      <text x="20" y="91" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#059669">
        <tspan fontStyle="italic">T</tspan><tspan dy="3" fontSize="9.5">f</tspan>
      </text>

      {/* 左ばね k */}
      <polyline points={springPointsH(58, 166, 86, 5, 9)} fill="none" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
      <text x="112" y="66" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">k</text>

      {/* 質量 m */}
      <RollingMass x={166} y={56} w={74} h={54} label="m" floorY={126} />

      {/* 右ダンパ c */}
      <DamperH x1={240} x2={344} y={86} h={9} />
      <text x="292" y="66" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#1e293b">c</text>

      {/* 右端強制変位板 */}
      <line x1="344" y1="62" x2="344" y2="110" stroke="#1e293b" strokeWidth="2.4" />
      <path
        d="M 330 118 L 358 118 M 336 114 L 330 118 L 336 122 M 352 114 L 358 118 L 352 122"
        fill="none"
        stroke="#dc2626"
        strokeWidth="1.6"
      />
      <text x="364" y="91" fontSize="12.5" fontWeight="700" fill="#dc2626">
        <tspan fontStyle="italic">x</tspan><tspan dy="3" fontSize="9.5">0</tspan>
        <tspan dy="-3">=</tspan><tspan fontStyle="italic">A</tspan>sin<tspan fontStyle="italic">ωt</tspan>
      </text>

      {/* 変位 x */}
      <polyline points="203,52 203,28 238,28" fill="none" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
      <text x="203" y="20" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">x</text>
    </svg>
  </ScrollableSvgBox>
);
