import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";

type Props = { kind: string; id: string; now: number };

export const Insert: React.FC<Props> = ({ kind, id, now }) => {
  const { width, height } = useVideoConfig();
  const g = (n: string) => `${n}-${id}`;
  return (
    <AbsoluteFill style={{ background: "#05070d" }}>
      <svg width={width} height={height} viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={g("gold")} cx="35%" cy="30%">
            <stop offset="0" stopColor="#fff1b0" /><stop offset="0.5" stopColor="#e0b04a" /><stop offset="1" stopColor="#8a6414" />
          </radialGradient>
          <radialGradient id={g("dial")}>
            <stop offset="0" stopColor="#2f8a5e" /><stop offset="1" stopColor="#0c3322" />
          </radialGradient>
          <radialGradient id={g("aura")}>
            <stop offset="0" stopColor="#ffcf6b" stopOpacity="0.55" /><stop offset="1" stopColor="#ffcf6b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={g("skin")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c99066" /><stop offset="1" stopColor="#8f5d3c" />
          </linearGradient>
          <linearGradient id={g("steel")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f1f4f6" /><stop offset="0.5" stopColor="#8d979e" /><stop offset="1" stopColor="#d6dce0" />
          </linearGradient>
          <clipPath id={g("case")}><circle cx={500} cy={500} r={180} /></clipPath>
        </defs>
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx={230 + ((i * 97) % 540)} cy={230 + ((i * 163) % 540)} r={20 + (i % 4) * 14}
            fill={["#4a7cc9", "#ffcf6b", "#7aa2c9"][i % 3]} opacity={0.12 + 0.06 * Math.sin(now * 2 + i)} />
        ))}

        {kind === "watch" && (
          <g>
            <circle cx={500} cy={500} r={360} fill={`url(#${g("aura")})`} />
            <g transform="rotate(-14 500 500)">
              <rect x={-120} y={395} width={900} height={210} rx={90} fill={`url(#${g("skin")})`} />
              <path d="M-120 330 L120 340 L90 380 L130 420 L90 470 L130 520 L90 570 L130 620 L-120 680 Z" fill="#e9e0c8" stroke="#a39878" strokeWidth={5} />
              <ellipse cx={800} cy={500} rx={130} ry={110} fill={`url(#${g("skin")})`} />
              <rect x={410} y={340} width={180} height={320} rx={16} fill={`url(#${g("gold")})`} stroke="#6b4a10" strokeWidth={4} />
              {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M412 ${356 + i * 34} H588`} stroke="#6b4a10" strokeWidth={3} opacity={0.6} />)}
              <rect x={660} y={470} width={36} height={60} rx={8} fill={`url(#${g("gold")})`} transform="translate(-95 0)" />
              <circle cx={500} cy={500} r={180} fill={`url(#${g("gold")})`} stroke="#6b4a10" strokeWidth={6} />
              <circle cx={500} cy={500} r={150} fill="none" stroke="#fff1b0" strokeWidth={10} opacity={0.8} />
              <circle cx={500} cy={500} r={132} fill={`url(#${g("dial")})`} />
              {Array.from({ length: 12 }, (_, i) => <rect key={i} x={494} y={380} width={12} height={i % 3 === 0 ? 34 : 22} fill="#fff1b0" transform={`rotate(${i * 30} 500 500)`} />)}
              <rect x={570} y={485} width={36} height={30} fill="#f5ead2" stroke="#6b4a10" strokeWidth={3} />
              <path d="M500 500 L450 462" stroke="#fff8d6" strokeWidth={12} strokeLinecap="round" />
              <path d="M500 500 L562 428" stroke="#fff8d6" strokeWidth={8} strokeLinecap="round" />
              <path d="M500 530 V392" stroke="#ff5a4f" strokeWidth={4} transform={`rotate(${(now * 6) % 360} 500 500)`} />
              <circle cx={500} cy={500} r={12} fill="#fff1b0" />
              <g clipPath={`url(#${g("case")})`}>
                <rect x={((now * 400) % 900) - 250} y={300} width={60} height={400} fill="#fff" opacity={0.28} transform="rotate(20 500 500)" />
                {[[430, 420, 9], [560, 560, 7], [470, 590, 6], [600, 440, 8], [520, 380, 5]].map(([x, y, r], i) => (
                  <circle key={i} cx={x} cy={y + ((now * 20 + i * 9) % 14)} r={r} fill="#cfe6ff" opacity={0.45} stroke="#fff" strokeWidth={1.5} />
                ))}
              </g>
            </g>
          </g>
        )}

        {kind === "padlock" && (
          <g>
            <rect x={0} y={0} width={1000} height={1000} fill="#3a2616" />
            {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 110} 0 V1000`} stroke="#241509" strokeWidth={6} />)}
            <rect x={380} y={380} width={240} height={90} rx={10} fill="#6f777d" stroke="#222" strokeWidth={5} />
            <path d="M420 560 V470 a80 80 0 0 1 160 0 V560" fill="none" stroke="#cfd6db" strokeWidth={34} />
            <rect x={380} y={540} width={240} height={200} rx={26} fill={`url(#${g("gold")})`} stroke="#4a3208" strokeWidth={6} />
            <circle cx={500} cy={620} r={24} fill="#1b1206" /><path d="M500 630 V690" stroke="#1b1206" strokeWidth={16} />
            <rect x={((now * 300) % 800) + 100} y={520} width={34} height={240} fill="#fff" opacity={0.25} transform="rotate(18 500 620)" />
          </g>
        )}

        {kind === "ring" && (
          <g>
            <rect y={720} width={1000} height={280} fill="#171c38" />
            <circle cx={500} cy={520} r={380} fill={`url(#${g("aura")})`} />
            <g transform={`translate(${Math.sin(now * 45) * 4} 0) rotate(-6 500 620)`}>
              <rect x={370} y={300} width={260} height={460} rx={34} fill="#0e0f14" stroke="#2a2d3a" strokeWidth={6} />
              <rect x={384} y={324} width={232} height={410} rx={20} fill="#17203e" />
              <circle cx={500} cy={470} r={54} fill="#3a4a7a" />
              <circle cx={500} cy={448} r={20} fill="#9fb0e0" /><ellipse cx={500} cy={494} rx={34} ry={22} fill="#9fb0e0" />
              <circle cx={440} cy={650} r={38} fill="#e0242f" /><circle cx={560} cy={650} r={38} fill="#2fbf71" />
            </g>
            {[0, 1, 2].map((i) => {
              const c = (now * 1.4 + i / 3) % 1;
              return <circle key={i} cx={500} cy={520} r={260 + c * 120} fill="none" stroke="#9fb0e0" strokeWidth={5} opacity={0.5 * (1 - c)} />;
            })}
          </g>
        )}

        {kind === "engrave" && (
          <g>
            <circle cx={500} cy={500} r={420} fill={`url(#${g("aura")})`} />
            <circle cx={500} cy={500} r={330} fill={`url(#${g("gold")})`} stroke="#6b4a10" strokeWidth={8} />
            {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={500 + 300 * Math.cos((i * Math.PI) / 4)} cy={500 + 300 * Math.sin((i * Math.PI) / 4)} r={13} fill="#8a6414" stroke="#4a3208" strokeWidth={3} />)}
            <circle cx={500} cy={500} r={250} fill="#f0d68a" stroke="#8a6414" strokeWidth={6} />
            <circle cx={500} cy={500} r={236} fill="none" stroke="#fff4c4" strokeWidth={3} opacity={0.8} />
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};