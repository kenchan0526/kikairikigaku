import React from 'react';
import { ScrollableSvgBox } from '../common/ScrollableSvgBox';

/** 水平コイルばねの polyline points を生成 */
function springPointsH(
  x1: number,
  x2: number,
  y: number,
  coils = 5,
  amp = 8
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
  amp = 9
): string {
  const lead = Math.min(10, Math.abs(y2 - y1) * 0.14);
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

/** 鉛直粘性ダンパ（ダッシュポット） */
const DamperV: React.FC<{
  x: number;
  y1: number;
  y2: number;
  w?: number;
}> = ({ x, y1, y2, w = 8 }) => {
  const mid = (y1 + y2) / 2;
  const cylTop = mid - 4;
  const cylBottom = mid + 11;
  const pistonY = mid + 2;
  return (
    <g stroke="#1e293b" strokeWidth="1.9" fill="none" strokeLinecap="round">
      <line x1={x} y1={y1} x2={x} y2={pistonY} />
      <line x1={x - w + 2.5} y1={pistonY} x2={x + w - 2.5} y2={pistonY} />
      <polyline
        points={`${x - w},${cylTop} ${x - w},${cylBottom} ${x + w},${cylBottom} ${x + w},${cylTop}`}
      />
      <line x1={x} y1={cylBottom} x2={x} y2={y2} />
    </g>
  );
};

/**
 * 問5-1 問題図：図5-1(a) 縦型2自由度強制振動系
 */
export const Diagram5_1Problem: React.FC = () => (
  <svg
    viewBox="0 0 280 235"
    className="w-full max-w-[280px] h-auto"
    role="img"
    aria-label="下端を固定したばねk1の上に質量m1、その上にばねk2と質量m2を載せ、m1に上向きの調和外力P0 cos ωtを加える2自由度振動系"
  >
    {/* 固定床 */}
    <rect x="38" y="194" width="124" height="16" fill="url(#hatch-dark)" />
    <line x1="38" y1="194" x2="162" y2="194" stroke="#1e293b" strokeWidth="2.4" />

    {/* ばね k1 */}
    <polyline
      points={springPointsV(100, 142, 194, 4, 11)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="78" y="172" textAnchor="end" fontSize="14" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">k</tspan>
      <tspan dy="3" fontSize="10">1</tspan>
    </text>

    {/* 質量 m1 */}
    <rect
      x="62"
      y="108"
      width="76"
      height="34"
      rx="3"
      fill="#e0f2fe"
      stroke="#1e293b"
      strokeWidth="2.2"
    />
    <text x="100" y="130" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">m</tspan>
      <tspan dy="3" fontSize="10.5">1</tspan>
    </text>

    {/* ばね k2 */}
    <polyline
      points={springPointsV(100, 56, 108, 4, 11)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="78" y="86" textAnchor="end" fontSize="14" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">k</tspan>
      <tspan dy="3" fontSize="10">2</tspan>
    </text>

    {/* 質量 m2 */}
    <rect
      x="62"
      y="22"
      width="76"
      height="34"
      rx="3"
      fill="#dbeafe"
      stroke="#1e293b"
      strokeWidth="2.2"
    />
    <text x="100" y="44" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">m</tspan>
      <tspan dy="3" fontSize="10.5">2</tspan>
    </text>

    {/* 外力 P0 cos ωt（m1 に上向き） */}
    <line
      x1="158"
      y1="125"
      x2="138"
      y2="125"
      stroke="#dc2626"
      strokeWidth="1.5"
      strokeDasharray="3 2"
    />
    <line
      x1="158"
      y1="125"
      x2="158"
      y2="82"
      stroke="#dc2626"
      strokeWidth="2.2"
      markerEnd="url(#arrow-red)"
    />
    <text x="168" y="102" fontSize="14" fontWeight="700" fill="#dc2626">
      <tspan fontStyle="italic">P</tspan>
      <tspan dy="3" fontSize="10">0</tspan>
      <tspan dy="-3">cos</tspan>
      <tspan fontStyle="italic">ωt</tspan>
    </text>

    {/* 座標案内（上向き正） */}
    <line
      x1="34"
      y1="138"
      x2="34"
      y2="108"
      stroke="#2563eb"
      strokeWidth="1.7"
      markerEnd="url(#arrow-blue)"
    />
    <text x="27" y="126" textAnchor="end" fontSize="12.5" fontWeight="700" fill="#2563eb">
      <tspan fontStyle="italic">x</tspan>
      <tspan dy="3" fontSize="9">1</tspan>
    </text>
    <line
      x1="34"
      y1="52"
      x2="34"
      y2="22"
      stroke="#2563eb"
      strokeWidth="1.7"
      markerEnd="url(#arrow-blue)"
    />
    <text x="27" y="40" textAnchor="end" fontSize="12.5" fontWeight="700" fill="#2563eb">
      <tspan fontStyle="italic">x</tspan>
      <tspan dy="3" fontSize="9">2</tspan>
    </text>

    <text x="100" y="227" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475569">
      図5-1(a)
    </text>
  </svg>
);

/**
 * 問5-1 解答図：質量 m₁・質量 m₂ の共振曲線と位相遅れ図（配布解答集 p.20 準拠）
 * ※代表パラメータ μ = 1, ν₁ = ν₂ = 1 で計算（ω₁ ≈ 0.618ν₂, ν₂ = 1, ω₂ ≈ 1.618ν₂）
 */
export const Diagram5_1Answer: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[600px]">
    <svg
      viewBox="0 0 640 315"
      className="w-full max-w-[640px] h-auto"
      role="img"
      aria-label="問5-1の解答図。質量m1と質量m2の振幅倍率および位相遅れの加振角振動数ωに対する概形"
    >
      {/* 見出し */}
      <text x="18" y="20" fontSize="13" fontWeight="700" fill="#0f172a">
        振幅倍率
      </text>
      <text x="18" y="196" fontSize="13" fontWeight="700" fill="#0f172a">
        位相遅れ
      </text>

      {/* ==================== 左列：質量 m1 ==================== */}
      <g transform="translate(22, 18)">
        <text x="151" y="6" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0f172a">
          質量 <tspan fontStyle="italic">m</tspan>
          <tspan dy="3" fontSize="10">1</tspan>
        </text>

        {/* 上枠：振幅倍率 */}
        <rect x="48" y="16" width="206" height="124" fill="#ffffff" stroke="#64748b" strokeWidth="1.2" />
        {/* 破線（ω₁, ν₂, ω₂） */}
        <g stroke="#475569" strokeWidth="1" strokeDasharray="3 3">
          <line x1="97.9" y1="16" x2="97.9" y2="140" />
          <line x1="128.8" y1="16" x2="128.8" y2="140" />
          <line x1="178.7" y1="16" x2="178.7" y2="140" />
        </g>
        {/* 振幅倍率=1 補助線 */}
        <line x1="48" y1="109" x2="54" y2="109" stroke="#1e293b" strokeWidth="1.2" />
        <line x1="48" y1="109" x2="254" y2="109" stroke="#cbd5e1" strokeWidth="0.9" strokeDasharray="3 3" />

        {/* 軸 */}
        <line x1="48" y1="140" x2="262" y2="140" stroke="#1e293b" strokeWidth="1.6" markerEnd="url(#arrow)" />
        <line x1="48" y1="140" x2="48" y2="14" stroke="#1e293b" strokeWidth="1.6" />

        {/* m1 共振曲線（4区間） */}
        <g fill="none" stroke="#1d4ed8" strokeWidth="2.1" strokeLinejoin="round">
          <path d="M 48.0,109.0 L 50.0,109.0 L 52.1,108.8 L 54.1,108.6 L 56.1,108.4 L 58.2,108.0 L 60.2,107.5 L 62.2,106.9 L 64.3,106.2 L 66.3,105.3 L 68.3,104.3 L 70.4,103.1 L 72.4,101.6 L 74.4,99.9 L 76.5,97.7 L 78.5,95.1 L 80.6,91.8 L 82.6,87.7 L 84.6,82.1 L 86.7,74.6 L 88.7,63.7 L 90.7,46.6 L 92.8,16.0" />
          <path d="M 101.9,16.0 L 103.3,51.1 L 104.6,72.1 L 106.0,86.2 L 107.3,96.2 L 108.6,103.7 L 110.0,109.6 L 111.3,114.4 L 112.7,118.3 L 114.0,121.5 L 115.4,124.3 L 116.7,126.7 L 118.0,128.9 L 119.4,130.7 L 120.7,132.4 L 122.1,133.9 L 123.4,135.3 L 124.8,136.6 L 126.1,137.8 L 127.4,138.9 L 128.8,140.0" />
          <path d="M 128.8,140.0 L 130.9,138.5 L 132.9,137.0 L 135.0,135.6 L 137.1,134.3 L 139.1,133.0 L 141.2,131.6 L 143.3,130.2 L 145.3,128.8 L 147.4,127.3 L 149.5,125.6 L 151.5,123.8 L 153.6,121.8 L 155.7,119.5 L 157.7,116.8 L 159.8,113.7 L 161.9,109.8 L 163.9,105.0 L 166.0,98.6 L 168.1,89.9 L 170.1,77.0 L 172.2,56.1 L 174.3,16.0" />
          <path d="M 183.3,16.0 L 186.2,64.2 L 189.2,85.3 L 192.1,97.2 L 195.1,104.9 L 198.0,110.2 L 201.0,114.1 L 203.9,117.2 L 206.9,119.6 L 209.8,121.5 L 212.7,123.2 L 215.7,124.6 L 218.6,125.7 L 221.6,126.8 L 224.5,127.7 L 227.5,128.4 L 230.4,129.1 L 233.4,129.8 L 236.3,130.3 L 239.3,130.9 L 242.2,131.3 L 245.2,131.7 L 248.1,132.1 L 251.1,132.5 L 254.0,132.8" />
        </g>

        {/* 反共振点 ν₂ の白丸 */}
        <circle cx="128.8" cy="140" r="3.8" fill="#ffffff" stroke="#1d4ed8" strokeWidth="1.9" />

        {/* 縦軸ラベル |X1/Xst| */}
        <line x1="12" y1="22" x2="12" y2="54" stroke="#1e293b" strokeWidth="1.1" />
        <line x1="40" y1="22" x2="40" y2="54" stroke="#1e293b" strokeWidth="1.1" />
        <text x="26" y="34" textAnchor="middle" fontSize="11.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
          X<tspan dy="2.5" fontSize="8.5" fontStyle="normal">1</tspan>
        </text>
        <line x1="15" y1="39" x2="37" y2="39" stroke="#1e293b" strokeWidth="1" />
        <text x="26" y="51" textAnchor="middle" fontSize="11" fontStyle="italic" fontWeight="700" fill="#0f172a">
          X<tspan dy="2.5" fontSize="8" fontStyle="normal">st</tspan>
        </text>
        <text x="41" y="113" textAnchor="end" fontSize="12" fontWeight="600" fill="#0f172a">
          1
        </text>
        <text x="41" y="144" textAnchor="end" fontSize="12" fontWeight="600" fill="#0f172a">
          0
        </text>

        {/* 横軸目盛り・ラベル */}
        <text x="97.9" y="155" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">
          <tspan fontStyle="italic">ω</tspan>
          <tspan dy="2.5" fontSize="8.5">1</tspan>
        </text>
        <text x="128.8" y="155" textAnchor="middle" fontSize="12" fontWeight="700" fill="#059669">
          <tspan fontStyle="italic">ν</tspan>
          <tspan dy="2.5" fontSize="8.5">2</tspan>
        </text>
        <text x="178.7" y="155" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">
          <tspan fontStyle="italic">ω</tspan>
          <tspan dy="2.5" fontSize="8.5">2</tspan>
        </text>
        <text x="262" y="154" textAnchor="middle" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
          ω
        </text>
        <text x="224" y="169" textAnchor="middle" fontSize="10.5" fill="#475569">
          加振角振動数
        </text>

        {/* 下枠：位相遅れ（m1） */}
        <g transform="translate(0, 188)">
          <rect x="48" y="0" width="206" height="72" fill="#ffffff" stroke="#64748b" strokeWidth="1.2" />
          {/* 90° 補助線 */}
          <line x1="48" y1="36" x2="254" y2="36" stroke="#94a3b8" strokeWidth="0.9" strokeDasharray="3 3" />
          {/* 縦破線（ω₁, ν₂, ω₂） */}
          <g stroke="#475569" strokeWidth="1" strokeDasharray="3 3">
            <line x1="97.9" y1="0" x2="97.9" y2="72" />
            <line x1="128.8" y1="0" x2="128.8" y2="72" />
            <line x1="178.7" y1="0" x2="178.7" y2="72" />
          </g>
          {/* 軸 */}
          <line x1="48" y1="72" x2="262" y2="72" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <line x1="48" y1="72" x2="48" y2="-2" stroke="#1e293b" strokeWidth="1.5" />

          {/* 位相遅れ線（0° -> 180° -> 0° -> 180°） */}
          <g stroke="#0f766e" strokeWidth="2.8" fill="none">
            <line x1="48" y1="72" x2="97.9" y2="72" />
            <line x1="97.9" y1="0" x2="128.8" y2="0" />
            <line x1="128.8" y1="72" x2="178.7" y2="72" />
            <line x1="178.7" y1="0" x2="254" y2="0" />
          </g>
          {/* 不連続ジャンプの細線 */}
          <g stroke="#0f766e" strokeWidth="1.2" strokeDasharray="2 2">
            <line x1="97.9" y1="0" x2="97.9" y2="72" />
            <line x1="128.8" y1="0" x2="128.8" y2="72" />
            <line x1="178.7" y1="0" x2="178.7" y2="72" />
          </g>

          {/* 縦軸ラベル */}
          <text x="42" y="4" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#0f172a">
            180°
          </text>
          <text x="42" y="40" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#475569">
            90°
          </text>
          <text x="42" y="75" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#0f172a">
            0°
          </text>

          {/* 横軸目盛り */}
          <text x="97.9" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">
            <tspan fontStyle="italic">ω</tspan>
            <tspan dy="2.5" fontSize="8.5">1</tspan>
          </text>
          <text x="128.8" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="#059669">
            <tspan fontStyle="italic">ν</tspan>
            <tspan dy="2.5" fontSize="8.5">2</tspan>
          </text>
          <text x="178.7" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">
            <tspan fontStyle="italic">ω</tspan>
            <tspan dy="2.5" fontSize="8.5">2</tspan>
          </text>
          <text x="262" y="87" textAnchor="middle" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
            ω
          </text>
        </g>
      </g>

      {/* ==================== 右列：質量 m2 ==================== */}
      <g transform="translate(332, 18)">
        <text x="151" y="6" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0f172a">
          質量 <tspan fontStyle="italic">m</tspan>
          <tspan dy="3" fontSize="10">2</tspan>
        </text>

        {/* 上枠：振幅倍率 */}
        <rect x="48" y="16" width="206" height="124" fill="#ffffff" stroke="#64748b" strokeWidth="1.2" />
        {/* 破線（ω₁, ν₂, ω₂） */}
        <g stroke="#475569" strokeWidth="1" strokeDasharray="3 3">
          <line x1="97.9" y1="16" x2="97.9" y2="140" />
          <line x1="128.8" y1="16" x2="128.8" y2="140" />
          <line x1="178.7" y1="16" x2="178.7" y2="140" />
        </g>
        {/* 振幅倍率=1 補助線 */}
        <line x1="48" y1="109" x2="54" y2="109" stroke="#1e293b" strokeWidth="1.2" />
        <line x1="48" y1="109" x2="254" y2="109" stroke="#cbd5e1" strokeWidth="0.9" strokeDasharray="3 3" />

        {/* 軸 */}
        <line x1="48" y1="140" x2="262" y2="140" stroke="#1e293b" strokeWidth="1.6" markerEnd="url(#arrow)" />
        <line x1="48" y1="140" x2="48" y2="14" stroke="#1e293b" strokeWidth="1.6" />

        {/* m2 共振曲線（3区間） */}
        <g fill="none" stroke="#1d4ed8" strokeWidth="2.1" strokeLinejoin="round">
          <path d="M 48.0,109.0 L 49.9,108.9 L 51.9,108.8 L 53.8,108.5 L 55.7,108.1 L 57.6,107.6 L 59.6,107.0 L 61.5,106.2 L 63.4,105.3 L 65.3,104.1 L 67.3,102.8 L 69.2,101.2 L 71.1,99.3 L 73.0,97.0 L 75.0,94.3 L 76.9,91.0 L 78.8,87.0 L 80.8,81.9 L 82.7,75.6 L 84.6,67.3 L 86.5,56.1 L 88.5,40.2 L 90.4,16.0" />
          <path d="M 105.1,16.0 L 107.2,43.9 L 109.3,61.5 L 111.4,73.6 L 113.4,82.3 L 115.5,89.0 L 117.6,94.1 L 119.7,98.2 L 121.7,101.5 L 123.8,104.2 L 125.9,106.5 L 128.0,108.3 L 130.0,109.9 L 132.1,111.2 L 134.2,112.3 L 136.3,113.2 L 138.4,113.9 L 140.4,114.5 L 142.5,114.9 L 144.6,115.1 L 146.7,115.2 L 148.7,115.1 L 150.8,114.9 L 152.9,114.5 L 155.0,113.9 L 157.0,113.0 L 159.1,111.7 L 161.2,110.1 L 163.3,107.8 L 165.3,104.7 L 167.4,100.3 L 169.5,93.7 L 171.6,83.0 L 173.7,63.4 L 175.7,16.0" />
          <path d="M 181.3,16.0 L 184.4,85.8 L 187.4,106.8 L 190.4,116.8 L 193.5,122.6 L 196.5,126.4 L 199.5,129.0 L 202.5,130.9 L 205.6,132.4 L 208.6,133.5 L 211.6,134.4 L 214.6,135.1 L 217.7,135.7 L 220.7,136.2 L 223.7,136.6 L 226.8,137.0 L 229.8,137.3 L 232.8,137.6 L 235.8,137.8 L 238.9,138.0 L 241.9,138.2 L 244.9,138.3 L 247.9,138.5 L 251.0,138.6 L 254.0,138.7" />
        </g>

        {/* 縦軸ラベル |X2/Xst| */}
        <line x1="12" y1="22" x2="12" y2="54" stroke="#1e293b" strokeWidth="1.1" />
        <line x1="40" y1="22" x2="40" y2="54" stroke="#1e293b" strokeWidth="1.1" />
        <text x="26" y="34" textAnchor="middle" fontSize="11.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
          X<tspan dy="2.5" fontSize="8.5" fontStyle="normal">2</tspan>
        </text>
        <line x1="15" y1="39" x2="37" y2="39" stroke="#1e293b" strokeWidth="1" />
        <text x="26" y="51" textAnchor="middle" fontSize="11" fontStyle="italic" fontWeight="700" fill="#0f172a">
          X<tspan dy="2.5" fontSize="8" fontStyle="normal">st</tspan>
        </text>
        <text x="41" y="113" textAnchor="end" fontSize="12" fontWeight="600" fill="#0f172a">
          1
        </text>
        <text x="41" y="144" textAnchor="end" fontSize="12" fontWeight="600" fill="#0f172a">
          0
        </text>

        {/* 横軸目盛り・ラベル */}
        <text x="97.9" y="155" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">
          <tspan fontStyle="italic">ω</tspan>
          <tspan dy="2.5" fontSize="8.5">1</tspan>
        </text>
        <text x="128.8" y="155" textAnchor="middle" fontSize="12" fontWeight="700" fill="#059669">
          <tspan fontStyle="italic">ν</tspan>
          <tspan dy="2.5" fontSize="8.5">2</tspan>
        </text>
        <text x="178.7" y="155" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">
          <tspan fontStyle="italic">ω</tspan>
          <tspan dy="2.5" fontSize="8.5">2</tspan>
        </text>
        <text x="262" y="154" textAnchor="middle" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
          ω
        </text>
        <text x="224" y="169" textAnchor="middle" fontSize="10.5" fill="#475569">
          加振角振動数
        </text>

        {/* 下枠：位相遅れ（m2） */}
        <g transform="translate(0, 188)">
          <rect x="48" y="0" width="206" height="72" fill="#ffffff" stroke="#64748b" strokeWidth="1.2" />
          {/* 90° 参考線（薄め） */}
          <line x1="48" y1="36" x2="254" y2="36" stroke="#cbd5e1" strokeWidth="0.9" strokeDasharray="3 3" />
          {/* 縦破線（ω₁, ν₂, ω₂） */}
          <g stroke="#475569" strokeWidth="1" strokeDasharray="3 3">
            <line x1="97.9" y1="0" x2="97.9" y2="72" />
            <line x1="128.8" y1="0" x2="128.8" y2="72" />
            <line x1="178.7" y1="0" x2="178.7" y2="72" />
          </g>
          {/* 軸 */}
          <line x1="48" y1="72" x2="262" y2="72" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <line x1="48" y1="72" x2="48" y2="-2" stroke="#1e293b" strokeWidth="1.5" />

          {/* 位相遅れ線（0° -> 180° -> 0°） */}
          <g stroke="#0f766e" strokeWidth="2.8" fill="none">
            <line x1="48" y1="72" x2="97.9" y2="72" />
            <line x1="97.9" y1="0" x2="178.7" y2="0" />
            <line x1="178.7" y1="72" x2="254" y2="72" />
          </g>
          {/* 不連続ジャンプの細線 */}
          <g stroke="#0f766e" strokeWidth="1.2" strokeDasharray="2 2">
            <line x1="97.9" y1="0" x2="97.9" y2="72" />
            <line x1="178.7" y1="0" x2="178.7" y2="72" />
          </g>

          {/* 縦軸ラベル */}
          <text x="42" y="4" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#0f172a">
            180°
          </text>
          <text x="42" y="75" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#0f172a">
            0°
          </text>

          {/* 横軸目盛り */}
          <text x="97.9" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">
            <tspan fontStyle="italic">ω</tspan>
            <tspan dy="2.5" fontSize="8.5">1</tspan>
          </text>
          <text x="128.8" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="#059669">
            <tspan fontStyle="italic">ν</tspan>
            <tspan dy="2.5" fontSize="8.5">2</tspan>
          </text>
          <text x="178.7" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">
            <tspan fontStyle="italic">ω</tspan>
            <tspan dy="2.5" fontSize="8.5">2</tspan>
          </text>
          <text x="262" y="87" textAnchor="middle" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
            ω
          </text>
        </g>
      </g>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問5-2 問題図：図5-2 両端固定の2質点3ばね系に逆向き外力 F₀cosωt
 */
export const Diagram5_2: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[490px]">
    <svg
      viewBox="0 0 510 175"
      className="w-full max-w-[510px] h-auto"
      role="img"
      aria-label="左右の固定壁との間にばねk、質量3m、ばね2k、質量2m、ばね3kが直列につながり、2質点間に互いに逆向きの外力F0 cos ωtが加わる2自由度振動系"
    >
      {/* 床 */}
      <rect x="26" y="128" width="458" height="14" fill="url(#hatch)" />
      <line x1="26" y1="128" x2="484" y2="128" stroke="#1e293b" strokeWidth="2.2" />

      {/* 左右固定壁 */}
      <rect x="26" y="54" width="14" height="74" fill="url(#hatch-dark)" />
      <line x1="40" y1="54" x2="40" y2="128" stroke="#1e293b" strokeWidth="2.2" />
      <rect x="470" y="54" width="14" height="74" fill="url(#hatch-dark)" />
      <line x1="470" y1="54" x2="470" y2="128" stroke="#1e293b" strokeWidth="2.2" />

      {/* ばね k */}
      <polyline
        points={springPointsH(40, 118, 92, 5, 9)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="79" y="75" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
        k
      </text>

      {/* 質点1 (3m) */}
      <rect x="118" y="64" width="84" height="52" rx="3" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
      <text x="160" y="96" textAnchor="middle" fontSize="16" fontWeight="700" fill="#0f172a">
        3<tspan fontStyle="italic">m</tspan>
      </text>
      <circle cx="134" cy="122" r="6" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
      <circle cx="186" cy="122" r="6" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />

      {/* ばね 2k */}
      <polyline
        points={springPointsH(202, 308, 100, 6, 8)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="255" y="121" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0f172a">
        2<tspan fontStyle="italic">k</tspan>
      </text>

      {/* 互いに逆向きの外力 F0 cos ωt */}
      <line x1="234" y1="74" x2="204" y2="74" stroke="#dc2626" strokeWidth="2.2" markerEnd="url(#arrow-red)" />
      <line x1="276" y1="74" x2="306" y2="74" stroke="#dc2626" strokeWidth="2.2" markerEnd="url(#arrow-red)" />
      <text x="255" y="62" textAnchor="middle" fontSize="13" fontWeight="700" fill="#dc2626">
        <tspan fontStyle="italic">F</tspan>
        <tspan dy="2.5" fontSize="9.5">0</tspan>
        <tspan dy="-2.5">cos</tspan>
        <tspan fontStyle="italic">ωt</tspan>
      </text>

      {/* 質点2 (2m) */}
      <rect x="308" y="64" width="84" height="52" rx="3" fill="#dbeafe" stroke="#1e293b" strokeWidth="2.2" />
      <text x="350" y="96" textAnchor="middle" fontSize="16" fontWeight="700" fill="#0f172a">
        2<tspan fontStyle="italic">m</tspan>
      </text>
      <circle cx="324" cy="122" r="6" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
      <circle cx="376" cy="122" r="6" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />

      {/* ばね 3k */}
      <polyline
        points={springPointsH(392, 470, 92, 5, 9)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="431" y="75" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
        3<tspan fontStyle="italic">k</tspan>
      </text>

      {/* 座標 x1, x2 */}
      <polyline points="160,64 160,34 196,34" fill="none" stroke="#2563eb" strokeWidth="1.9" markerEnd="url(#arrow-blue)" />
      <text x="160" y="25" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563eb">
        <tspan fontStyle="italic">x</tspan>
        <tspan dy="3" fontSize="10">1</tspan>
      </text>

      <polyline points="350,64 350,34 386,34" fill="none" stroke="#2563eb" strokeWidth="1.9" markerEnd="url(#arrow-blue)" />
      <text x="350" y="25" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563eb">
        <tspan fontStyle="italic">x</tspan>
        <tspan dy="3" fontSize="10">2</tspan>
      </text>

      <text x="255" y="164" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475569">
        図5-2
      </text>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問5-3 問題図：図5-3 片端固定の2質点2ばね系（A:3m, B:2m）
 */
export const Diagram5_3: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[440px]">
    <svg
      viewBox="0 0 460 175"
      className="w-full max-w-[460px] h-auto"
      role="img"
      aria-label="左固定壁からばね3k、質点A(3m)、ばねk、質点B(2m)が直列につながった片端固定2自由度振動系"
    >
      {/* 床 */}
      <rect x="28" y="128" width="404" height="14" fill="url(#hatch)" />
      <line x1="28" y1="128" x2="432" y2="128" stroke="#1e293b" strokeWidth="2.2" />

      {/* 左固定壁 */}
      <rect x="28" y="54" width="14" height="74" fill="url(#hatch-dark)" />
      <line x1="42" y1="54" x2="42" y2="128" stroke="#1e293b" strokeWidth="2.2" />

      {/* ばね 3k */}
      <polyline
        points={springPointsH(42, 130, 92, 5, 9)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="86" y="75" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
        3<tspan fontStyle="italic">k</tspan>
      </text>

      {/* 質点 A (3m) */}
      <rect x="130" y="64" width="84" height="52" rx="3" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
      <text x="172" y="96" textAnchor="middle" fontSize="16" fontWeight="700" fill="#0f172a">
        3<tspan fontStyle="italic">m</tspan>
      </text>
      <text x="142" y="56" fontSize="13.5" fontWeight="700" fill="#102a43">
        A
      </text>
      <circle cx="146" cy="122" r="6" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
      <circle cx="198" cy="122" r="6" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />

      {/* ばね k */}
      <polyline
        points={springPointsH(214, 304, 92, 5, 9)}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x="259" y="75" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
        k
      </text>

      {/* 質点 B (2m) */}
      <rect x="304" y="64" width="84" height="52" rx="3" fill="#dbeafe" stroke="#1e293b" strokeWidth="2.2" />
      <text x="346" y="96" textAnchor="middle" fontSize="16" fontWeight="700" fill="#0f172a">
        2<tspan fontStyle="italic">m</tspan>
      </text>
      <text x="316" y="56" fontSize="13.5" fontWeight="700" fill="#102a43">
        B
      </text>
      <circle cx="320" cy="122" r="6" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
      <circle cx="372" cy="122" r="6" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />

      {/* 座標 x1, x2 */}
      <polyline points="172,64 172,34 208,34" fill="none" stroke="#2563eb" strokeWidth="1.9" markerEnd="url(#arrow-blue)" />
      <text x="172" y="25" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563eb">
        <tspan fontStyle="italic">x</tspan>
        <tspan dy="3" fontSize="10">1</tspan>
      </text>

      <polyline points="346,64 346,34 382,34" fill="none" stroke="#2563eb" strokeWidth="1.9" markerEnd="url(#arrow-blue)" />
      <text x="346" y="25" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563eb">
        <tspan fontStyle="italic">x</tspan>
        <tspan dy="3" fontSize="10">2</tspan>
      </text>

      <text x="230" y="164" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475569">
        図5-3
      </text>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問5-4 問題図：図5-4(a) 1自由度系と (b) B(m2)・k2 を追加した2自由度系
 */
export const Diagram5_4: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[580px]">
    <svg
      viewBox="0 0 600 178"
      className="w-full max-w-[600px] h-auto"
      role="img"
      aria-label="図5-4(a)はばねk1と物体A(m1)に外力F0 cos ωtを加えた1自由度系、図5-4(b)は壁とばねk1の間にばねk2と物体B(m2)を追加した2自由度系"
    >
      {/* ===== (a) 1自由度系 ===== */}
      <g transform="translate(0, 0)">
        <rect x="20" y="128" width="196" height="13" fill="url(#hatch)" />
        <line x1="20" y1="128" x2="216" y2="128" stroke="#1e293b" strokeWidth="2.2" />
        <rect x="20" y="60" width="13" height="68" fill="url(#hatch-dark)" />
        <line x1="33" y1="60" x2="33" y2="128" stroke="#1e293b" strokeWidth="2.2" />

        <polyline
          points={springPointsH(33, 98, 95, 5, 8)}
          fill="none"
          stroke="#1e293b"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <text x="65" y="79" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0f172a">
          <tspan fontStyle="italic">k</tspan>
          <tspan dy="2.5" fontSize="9.5">1</tspan>
        </text>

        <rect x="98" y="68" width="60" height="48" rx="3" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
        <text x="128" y="97" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">
          <tspan fontStyle="italic">m</tspan>
          <tspan dy="3" fontSize="10">1</tspan>
        </text>
        <text x="108" y="60" fontSize="13" fontWeight="700" fill="#102a43">
          A
        </text>
        <circle cx="110" cy="122" r="5.5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.9" />
        <circle cx="146" cy="122" r="5.5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.9" />

        <polyline points="128,68 128,38 162,38" fill="none" stroke="#2563eb" strokeWidth="1.8" markerEnd="url(#arrow-blue)" />
        <text x="128" y="29" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#2563eb">
          <tspan fontStyle="italic">x</tspan>
          <tspan dy="2.5" fontSize="9.5">1</tspan>
        </text>

        <line x1="158" y1="92" x2="196" y2="92" stroke="#dc2626" strokeWidth="2.1" markerEnd="url(#arrow-red)" />
        <text x="180" y="79" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">
          <tspan fontStyle="italic">F</tspan>
          <tspan dy="2" fontSize="9">0</tspan>
          <tspan dy="-2">cos</tspan>
          <tspan fontStyle="italic">ωt</tspan>
        </text>

        <text x="118" y="164" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">
          (a) 元の1自由度系
        </text>
      </g>

      {/* 区切り線 */}
      <line x1="234" y1="24" x2="234" y2="164" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 4" />

      {/* ===== (b) 2自由度系 ===== */}
      <g transform="translate(248, 0)">
        <rect x="16" y="128" width="320" height="13" fill="url(#hatch)" />
        <line x1="16" y1="128" x2="336" y2="128" stroke="#1e293b" strokeWidth="2.2" />
        <rect x="16" y="60" width="13" height="68" fill="url(#hatch-dark)" />
        <line x1="29" y1="60" x2="29" y2="128" stroke="#1e293b" strokeWidth="2.2" />

        {/* ばね k2 */}
        <polyline
          points={springPointsH(29, 92, 95, 5, 8)}
          fill="none"
          stroke="#1e293b"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <text x="60" y="79" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0f172a">
          <tspan fontStyle="italic">k</tspan>
          <tspan dy="2.5" fontSize="9.5">2</tspan>
        </text>

        {/* 物体 B (m2) */}
        <rect x="92" y="68" width="56" height="48" rx="3" fill="#dbeafe" stroke="#1e293b" strokeWidth="2.2" />
        <text x="120" y="97" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">
          <tspan fontStyle="italic">m</tspan>
          <tspan dy="3" fontSize="10">2</tspan>
        </text>
        <text x="102" y="60" fontSize="13" fontWeight="700" fill="#102a43">
          B
        </text>
        <circle cx="104" cy="122" r="5.5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.9" />
        <circle cx="136" cy="122" r="5.5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.9" />

        {/* ばね k1 */}
        <polyline
          points={springPointsH(148, 214, 95, 5, 8)}
          fill="none"
          stroke="#1e293b"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <text x="181" y="79" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0f172a">
          <tspan fontStyle="italic">k</tspan>
          <tspan dy="2.5" fontSize="9.5">1</tspan>
        </text>

        {/* 物体 A (m1) */}
        <rect x="214" y="68" width="60" height="48" rx="3" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
        <text x="244" y="97" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">
          <tspan fontStyle="italic">m</tspan>
          <tspan dy="3" fontSize="10">1</tspan>
        </text>
        <text x="224" y="60" fontSize="13" fontWeight="700" fill="#102a43">
          A
        </text>
        <circle cx="226" cy="122" r="5.5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.9" />
        <circle cx="262" cy="122" r="5.5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.9" />

        {/* 座標 x2, x1 */}
        <polyline points="120,68 120,38 154,38" fill="none" stroke="#2563eb" strokeWidth="1.8" markerEnd="url(#arrow-blue)" />
        <text x="120" y="29" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#2563eb">
          <tspan fontStyle="italic">x</tspan>
          <tspan dy="2.5" fontSize="9.5">2</tspan>
        </text>

        <polyline points="244,68 244,38 278,38" fill="none" stroke="#2563eb" strokeWidth="1.8" markerEnd="url(#arrow-blue)" />
        <text x="244" y="29" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#2563eb">
          <tspan fontStyle="italic">x</tspan>
          <tspan dy="2.5" fontSize="9.5">1</tspan>
        </text>

        {/* 外力 F0 cos ωt */}
        <line x1="274" y1="92" x2="314" y2="92" stroke="#dc2626" strokeWidth="2.1" markerEnd="url(#arrow-red)" />
        <text x="298" y="79" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">
          <tspan fontStyle="italic">F</tspan>
          <tspan dy="2" fontSize="9">0</tspan>
          <tspan dy="-2">cos</tspan>
          <tspan fontStyle="italic">ωt</tspan>
        </text>

        <text x="176" y="164" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">
          (b) B・k₂ を挿入した2自由度系（図5-4）
        </text>
      </g>
    </svg>
  </ScrollableSvgBox>
);

/**
 * 問5-5 問題図：図5-5 可動壁・台車 A(m1)・振り子小球 B(m2) の2自由度系
 */
export const Diagram5_5: React.FC = () => (
  <svg
    viewBox="0 0 360 230"
    className="w-full max-w-[360px] h-auto"
    role="img"
    aria-label="x0=X0 sin ωtで加振される可動壁にばねkで連結された台車A(m1)と、台車重心から長さlの棒で吊るされた小球B(m2)の振り子系"
  >
    {/* 床（左右に分割：振り子が通れる隙間） */}
    <rect x="30" y="128" width="178" height="13" fill="url(#hatch)" />
    <line x1="30" y1="128" x2="208" y2="128" stroke="#1e293b" strokeWidth="2.2" />
    <rect x="242" y="128" width="88" height="13" fill="url(#hatch)" />
    <line x1="242" y1="128" x2="330" y2="128" stroke="#1e293b" strokeWidth="2.2" />

    {/* 可動壁 */}
    <rect x="64" y="64" width="13" height="62" fill="url(#hatch-dark)" />
    <line x1="77" y1="64" x2="77" y2="126" stroke="#1e293b" strokeWidth="2.2" />
    <text x="77" y="25" textAnchor="middle" fontSize="13" fontWeight="700" fill="#dc2626">
      <tspan fontStyle="italic">x</tspan>
      <tspan dy="2.5" fontSize="9.5">0</tspan>
      <tspan dy="-2.5">=</tspan>
      <tspan fontStyle="italic">X</tspan>
      <tspan dy="2.5" fontSize="9.5">0</tspan>
      <tspan dy="-2.5">sin</tspan>
      <tspan fontStyle="italic">ωt</tspan>
    </text>
    <polyline
      points="70,58 70,40 100,40"
      fill="none"
      stroke="#dc2626"
      strokeWidth="1.9"
      markerEnd="url(#arrow-red)"
    />
    <line
      x1="70"
      y1="40"
      x2="48"
      y2="40"
      stroke="#dc2626"
      strokeWidth="1.9"
      markerEnd="url(#arrow-red)"
    />

    {/* ばね k */}
    <polyline
      points={springPointsH(77, 174, 96, 5, 9)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="125" y="79" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>

    {/* 台車 A (m1) */}
    <rect x="174" y="70" width="96" height="46" rx="3" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <text x="249" y="87" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">m</tspan>
      <tspan dy="2.5" fontSize="9.5">1</tspan>
    </text>
    <text x="186" y="87" fontSize="12.5" fontWeight="700" fill="#102a43">
      A
    </text>
    <circle cx="192" cy="122" r="6" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
    <circle cx="252" cy="122" r="6" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />

    {/* 変位 x */}
    <polyline points="222,70 222,42 276,42" fill="none" stroke="#2563eb" strokeWidth="1.9" markerEnd="url(#arrow-blue)" />
    <text x="249" y="34" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#2563eb">
      x
    </text>

    {/* 振り子支点（台車重心）と鉛直基準破線 */}
    <line x1="222" y1="93" x2="222" y2="198" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 3" />
    <line x1="222" y1="93" x2="246" y2="180" stroke="#1e293b" strokeWidth="2.2" />
    <circle cx="222" cy="93" r="4.5" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />

    {/* 角度 θ の弧 */}
    <path
      d="M 222 162 A 69 69 0 0 0 240 160"
      fill="none"
      stroke="#059669"
      strokeWidth="1.7"
      markerEnd="url(#arrow-emerald)"
    />
    <text x="234" y="177" textAnchor="middle" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#059669">
      θ
    </text>

    {/* 長さ l ラベル */}
    <text x="243" y="150" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      l
    </text>

    {/* 小球 B (m2) */}
    <circle cx="246" cy="180" r="10" fill="#dbeafe" stroke="#1e293b" strokeWidth="2.1" />
    <text x="262" y="191" fontSize="13.5" fontWeight="700" fill="#0f172a">
      <tspan fontStyle="italic">m</tspan>
      <tspan dy="2.5" fontSize="9.5">2</tspan>
    </text>
    <text x="246" y="202" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#102a43">
      B
    </text>

    {/* 重力加速度 g */}
    <line x1="306" y1="154" x2="306" y2="192" stroke="#1e293b" strokeWidth="1.8" markerEnd="url(#arrow)" />
    <text x="296" y="177" textAnchor="end" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      g
    </text>

    <text x="180" y="222" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475569">
      図5-5
    </text>
  </svg>
);

/**
 * 問5-6 問題図：図5-6 転がり円柱 A(2m, 半径r) の上端ばね加振＋振り子小球 B(m)
 */
export const Diagram5_6: React.FC = () => (
  <svg
    viewBox="0 0 360 258"
    className="w-full max-w-[360px] h-auto"
    role="img"
    aria-label="X0 cos ωtで加振される可動壁に上端をばねkで繋がれた質量2m半径rの円柱Aと、中心から長さlの糸で吊るされた質量mの小球Bの2自由度系"
  >
    {/* 床（隙間あり） */}
    <rect x="30" y="128" width="176" height="14" fill="url(#hatch-dark)" />
    <line x1="30" y1="128" x2="206" y2="128" stroke="#1e293b" strokeWidth="2.2" />
    <rect x="244" y="128" width="88" height="14" fill="url(#hatch-dark)" />
    <line x1="244" y1="128" x2="332" y2="128" stroke="#1e293b" strokeWidth="2.2" />

    {/* 可動壁 */}
    <rect x="64" y="42" width="13" height="62" fill="url(#hatch-dark)" />
    <line x1="77" y1="42" x2="77" y2="104" stroke="#1e293b" strokeWidth="2.2" />
    <text x="77" y="18" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#dc2626">
      <tspan fontStyle="italic">X</tspan>
      <tspan dy="2.5" fontSize="9.5">0</tspan>
      <tspan dy="-2.5">cos</tspan>
      <tspan fontStyle="italic">ωt</tspan>
    </text>
    <line x1="70" y1="30" x2="48" y2="30" stroke="#dc2626" strokeWidth="1.9" markerEnd="url(#arrow-red)" />
    <line x1="70" y1="30" x2="96" y2="30" stroke="#dc2626" strokeWidth="1.9" markerEnd="url(#arrow-red)" />

    {/* ばね k（円柱 A の上端に接続） */}
    <polyline
      points={springPointsH(77, 224, 52, 6, 9)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="150" y="75" textAnchor="middle" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>

    {/* 円柱 A (2m, 半径 r = 38) */}
    <circle cx="224" cy="90" r="38" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.3" />
    <circle cx="224" cy="52" r="3.5" fill="#1e293b" />
    <text x="276" y="76" fontSize="14" fontWeight="700" fill="#0f172a">
      2<tspan fontStyle="italic">m</tspan>
    </text>
    <text x="266" y="114" fontSize="13" fontWeight="700" fill="#102a43">
      A
    </text>

    {/* 半径 r */}
    <line x1="224" y1="90" x2="195" y2="112" stroke="#475569" strokeWidth="1.5" markerEnd="url(#dim-arrow)" />
    <text x="205" y="102" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#334155">
      r
    </text>

    {/* 反時計回り回転角 θ₁ */}
    <path
      d="M 244 74 A 24 24 0 0 0 218 66"
      fill="none"
      stroke="#2563eb"
      strokeWidth="1.8"
      markerEnd="url(#arrow-blue)"
    />
    <text x="234" y="76" textAnchor="middle" fontSize="13" fontWeight="700" fill="#2563eb">
      <tspan fontStyle="italic">θ</tspan>
      <tspan dy="2.5" fontSize="9">1</tspan>
    </text>

    {/* 振り子（中心から長さ l, 反時計回り θ₂） */}
    <line x1="224" y1="90" x2="224" y2="218" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 3" />
    <line x1="224" y1="90" x2="254" y2="204" stroke="#1e293b" strokeWidth="2.1" />
    <circle cx="224" cy="90" r="4" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />

    <text x="249" y="160" fontSize="13.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      l
    </text>

    {/* 角度 θ₂ の弧（反時計回り） */}
    <path
      d="M 224 180 A 90 90 0 0 0 247 177"
      fill="none"
      stroke="#059669"
      strokeWidth="1.8"
      markerEnd="url(#arrow-emerald)"
    />
    <text x="236" y="196" textAnchor="middle" fontSize="13" fontWeight="700" fill="#059669">
      <tspan fontStyle="italic">θ</tspan>
      <tspan dy="2.5" fontSize="9">2</tspan>
    </text>

    {/* 小球 B (m) */}
    <circle cx="254" cy="204" r="11" fill="#dbeafe" stroke="#1e293b" strokeWidth="2.1" />
    <text x="254" y="209" textAnchor="middle" fontSize="12.5" fontStyle="italic" fontWeight="700" fill="#0f172a">
      m
    </text>
    <text x="275" y="209" fontSize="13" fontWeight="700" fill="#102a43">
      B
    </text>

    {/* 重力加速度 g */}
    <line x1="92" y1="168" x2="92" y2="206" stroke="#1e293b" strokeWidth="1.8" markerEnd="url(#arrow)" />
    <text x="82" y="191" textAnchor="end" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      g
    </text>

    <text x="180" y="248" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475569">
      図5-6（θ₁, θ₂ とも反時計回りを正）
    </text>
  </svg>
);

/**
 * 問6-1 問題図：図6-1 粘性減衰付き動吸振器
 */
export const Diagram6_1Problem: React.FC = () => (
  <svg
    viewBox="0 0 280 250"
    className="w-full max-w-[280px] h-auto"
    role="img"
    aria-label="質量100kg・ばね定数3600N/mの主系に、質量20kg・ばね定数k・粘性減衰係数cの動吸振器を取り付けた図6-1"
  >
    {/* 固定床 */}
    <rect x="64" y="206" width="152" height="16" fill="url(#hatch-dark)" />
    <line x1="64" y1="206" x2="216" y2="206" stroke="#1e293b" strokeWidth="2.4" />

    {/* 主系ばね 3600 N/m */}
    <polyline
      points={springPointsV(140, 152, 206, 4, 12)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <text x="116" y="182" textAnchor="end" fontSize="12.5" fontWeight="700" fill="#0f172a">
      3600 N/m
    </text>

    {/* 主系質量 100kg */}
    <rect x="86" y="112" width="108" height="40" rx="3" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" />
    <text x="140" y="137" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">
      100 kg
    </text>
    <text x="204" y="136" fontSize="11.5" fontWeight="600" fill="#475569">
      主系
    </text>

    {/* 付加系ばね k（左）とダンパ c（右） */}
    <polyline
      points={springPointsV(114, 58, 112, 4, 9)}
      fill="none"
      stroke="#1e293b"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="96" y="89" textAnchor="end" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      k
    </text>

    <DamperV x={166} y1={58} y2={112} w={9} />
    <text x="184" y="89" fontSize="14" fontStyle="italic" fontWeight="700" fill="#0f172a">
      c
    </text>

    {/* 付加系質量 20kg */}
    <rect x="92" y="22" width="96" height="36" rx="3" fill="#d1fae5" stroke="#065f46" strokeWidth="2.2" />
    <text x="140" y="45" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#064e3b">
      20 kg
    </text>
    <text x="198" y="44" fontSize="11.5" fontWeight="600" fill="#047857">
      付加系
    </text>

    <text x="140" y="242" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475569">
      図6-1
    </text>
  </svg>
);

/**
 * 問6-1 解答補足図：定点理論の共振曲線（μ = 0.2, 最適同調 g = 5/6, ζ_opt = 5/24）
 */
export const Diagram6_1Answer: React.FC = () => (
  <ScrollableSvgBox minWidthClass="min-w-[490px]">
    <svg
      viewBox="0 0 510 250"
      className="w-full max-w-[510px] h-auto"
      role="img"
      aria-label="質量比0.2・最適同調時の定点理論共振曲線。減衰比0、最適減衰比0.208、減衰比無限大の3曲線がいずれも定点PとQを通る"
    >
      {/* 枠 */}
      <rect x="58" y="22" width="360" height="176" fill="#ffffff" stroke="#64748b" strokeWidth="1.2" />

      {/* グリッド補助線 */}
      <g stroke="#e2e8f0" strokeWidth="0.9">
        <line x1="130" y1="22" x2="130" y2="198" />
        <line x1="202" y1="22" x2="202" y2="198" />
        <line x1="274" y1="22" x2="274" y2="198" />
        <line x1="346" y1="22" x2="346" y2="198" />
        <line x1="58" y1="154" x2="418" y2="154" />
        <line x1="58" y1="110" x2="418" y2="110" />
        <line x1="58" y1="66" x2="418" y2="66" />
      </g>

      {/* P・Q 共通高さの破線（√11 ≈ 3.32） */}
      <line x1="58" y1="125" x2="418" y2="125" stroke="#059669" strokeWidth="1" strokeDasharray="4 3" />

      {/* ζ = ∞（破線：m1+m2一体の1自由度系） */}
      <g fill="none" stroke="#64748b" strokeWidth="1.7" strokeDasharray="6 4">
        <path d="M 58.0,170.8 L 65.4,170.1 L 72.9,169.3 L 80.3,168.4 L 87.7,167.5 L 95.1,166.4 L 102.6,165.2 L 110.0,163.9 L 117.4,162.3 L 124.8,160.6 L 132.3,158.6 L 139.7,156.4 L 147.1,153.7 L 154.6,150.6 L 162.0,146.9 L 169.4,142.4 L 176.8,136.9 L 184.3,130.0 L 191.7,121.1 L 199.1,109.0 L 206.6,92.0 L 214.0,66.1 L 221.4,22.0" />
        <path d="M 262.6,22.0 L 269.0,66.4 L 275.5,93.3 L 282.0,111.4 L 288.5,124.3 L 295.0,134.0 L 301.4,141.6 L 307.9,147.6 L 314.4,152.6 L 320.9,156.7 L 327.3,160.2 L 333.8,163.2 L 340.3,165.8 L 346.8,168.0 L 353.2,170.0 L 359.7,171.8 L 366.2,173.4 L 372.7,174.8 L 379.1,176.1 L 385.6,177.2 L 392.1,178.3 L 398.6,179.3 L 405.0,180.2 L 411.5,181.0 L 418.0,181.7" />
      </g>

      {/* ζ = 0（点線：非減衰動吸振器、ω/ν₁=5/6≈0.833 で0） */}
      <g fill="none" stroke="#dc2626" strokeWidth="1.6" strokeDasharray="2.5 3">
        <path d="M 58.0,170.4 L 64.2,169.8 L 70.4,169.0 L 76.6,168.2 L 82.8,167.3 L 89.1,166.2 L 95.3,165.0 L 101.5,163.6 L 107.7,162.0 L 113.9,160.1 L 120.1,157.9 L 126.3,155.1 L 132.5,151.6 L 138.8,147.1 L 145.0,141.0 L 151.2,132.2 L 157.4,118.1 L 163.6,91.7 L 169.8,22.0" />
        <path d="M 182.9,22.0 L 186.8,105.6 L 190.8,140.8 L 194.7,160.3 L 198.6,172.9 L 202.6,181.8 L 206.5,188.6 L 210.4,194.0 L 214.0,198.0 L 218.3,193.8 L 222.3,190.4 L 226.2,187.3 L 230.1,184.5 L 234.1,181.7 L 238.0,179.1 L 242.0,176.5 L 245.9,173.8 L 249.8,171.1 L 253.8,168.2 L 257.7,165.2 L 261.7,162.0 L 265.6,158.5 L 269.5,154.6 L 273.5,150.2 L 277.4,145.2 L 281.3,139.5 L 285.3,132.6 L 289.2,124.3 L 293.2,114.1 L 297.1,100.9 L 301.0,83.4 L 305.0,58.9 L 308.9,22.0" />
        <path d="M 340.0,22.0 L 344.4,59.6 L 348.7,83.9 L 353.0,100.9 L 357.4,113.6 L 361.7,123.3 L 366.0,131.0 L 370.4,137.3 L 374.7,142.5 L 379.0,146.9 L 383.3,150.7 L 387.7,153.9 L 392.0,156.8 L 396.3,159.3 L 400.7,161.5 L 405.0,163.6 L 409.3,165.4 L 413.7,167.0 L 418.0,168.5" />
      </g>

      {/* ζ = ζ_opt（太実線） */}
      <path
        d="M 58.0,170.5 L 65.2,169.7 L 72.4,168.8 L 79.6,167.9 L 86.8,166.8 L 94.0,165.5 L 101.2,164.1 L 108.4,162.4 L 115.6,160.5 L 122.8,158.3 L 130.0,155.7 L 137.2,152.6 L 144.4,149.1 L 151.6,145.0 L 158.8,140.4 L 166.0,135.6 L 173.2,130.9 L 180.4,127.2 L 187.6,125.2 L 194.8,125.0 L 202.0,126.4 L 209.2,128.6 L 216.4,130.8 L 223.6,132.5 L 230.8,133.6 L 238.0,134.0 L 245.2,133.7 L 252.4,132.8 L 259.6,131.4 L 266.8,129.6 L 274.0,127.8 L 281.2,126.2 L 288.4,125.1 L 295.6,124.8 L 302.8,125.6 L 310.0,127.6 L 317.2,130.6 L 324.4,134.3 L 331.6,138.4 L 338.8,142.7 L 346.0,146.8 L 353.2,150.7 L 360.4,154.3 L 367.6,157.6 L 374.8,160.6 L 382.0,163.2 L 389.2,165.6 L 396.4,167.8 L 403.6,169.7 L 410.8,171.5 L 418.0,173.1"
        fill="none"
        stroke="#0f766e"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* 定点 P・Q */}
      <circle cx="188.7" cy="125" r="4.5" fill="#059669" stroke="#ffffff" strokeWidth="1.5" />
      <text x="176" y="116" textAnchor="end" fontSize="13" fontWeight="700" fill="#065f46">
        P
      </text>
      <circle cx="288.9" cy="125" r="4.5" fill="#059669" stroke="#ffffff" strokeWidth="1.5" />
      <text x="301" y="116" fontSize="13" fontWeight="700" fill="#065f46">
        Q
      </text>

      {/* 軸 */}
      <line x1="58" y1="198" x2="430" y2="198" stroke="#1e293b" strokeWidth="1.8" markerEnd="url(#arrow)" />
      <line x1="58" y1="198" x2="58" y2="16" stroke="#1e293b" strokeWidth="1.8" />

      {/* 縦軸目盛り */}
      <text x="50" y="202" textAnchor="end" fontSize="11" fill="#334155">0</text>
      <text x="50" y="158" textAnchor="end" fontSize="11" fill="#334155">2</text>
      <text x="50" y="129" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#059669">3.32</text>
      <text x="50" y="114" textAnchor="end" fontSize="11" fill="#334155">4</text>
      <text x="50" y="70" textAnchor="end" fontSize="11" fill="#334155">6</text>
      <text x="50" y="26" textAnchor="end" fontSize="11" fill="#334155">8</text>

      {/* 縦軸ラベル |X1/Xst| */}
      <text x="20" y="106" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a" transform="rotate(-90 20 106)">
        振幅倍率 |X₁ / Xst|
      </text>

      {/* 横軸目盛り */}
      <text x="58" y="214" textAnchor="middle" fontSize="11" fill="#334155">0.4</text>
      <text x="130" y="214" textAnchor="middle" fontSize="11" fill="#334155">0.6</text>
      <text x="202" y="214" textAnchor="middle" fontSize="11" fill="#334155">0.8</text>
      <text x="274" y="214" textAnchor="middle" fontSize="11" fill="#334155">1.0</text>
      <text x="346" y="214" textAnchor="middle" fontSize="11" fill="#334155">1.2</text>
      <text x="418" y="214" textAnchor="middle" fontSize="11" fill="#334155">1.4</text>
      <text x="454" y="203" textAnchor="middle" fontSize="12" fontStyle="italic" fontWeight="700" fill="#0f172a">
        ω / ν<tspan dy="2.5" fontSize="8.5" fontStyle="normal">1</tspan>
      </text>

      {/* 凡例 */}
      <g transform="translate(426, 36)" fontSize="11" fontWeight="600">
        <line x1="0" y1="0" x2="22" y2="0" stroke="#0f766e" strokeWidth="2.6" />
        <text x="27" y="4" fill="#0f766e">ζ = ζopt</text>

        <line x1="0" y1="20" x2="22" y2="20" stroke="#dc2626" strokeWidth="1.6" strokeDasharray="2.5 3" />
        <text x="27" y="24" fill="#b91c1c">ζ = 0</text>

        <line x1="0" y1="40" x2="22" y2="40" stroke="#64748b" strokeWidth="1.7" strokeDasharray="6 4" />
        <text x="27" y="44" fill="#475569">ζ = ∞</text>
      </g>

      <text x="238" y="238" textAnchor="middle" fontSize="11" fill="#475569">
        μ = 0.2, ν₂/ν₁ = 5/6, ζopt = 5/24 ≈ 0.208（定点 P, Q の高さ √(1 + 2/μ) = √11 ≈ 3.32）
      </text>
    </svg>
  </ScrollableSvgBox>
);
