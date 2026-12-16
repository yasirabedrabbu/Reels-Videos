import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";

const rnd = (i: number): number => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

type Pal = { top: string; bot: string; far: string; ground: string; lamp: boolean; glow: string; rainy: boolean };
const PAL: Record<string, Pal> = {
  rain: { top: "#3d4b60", bot: "#8f9db0", far: "#56667b", ground: "#4d535c", lamp: true, glow: "#ffd27a", rainy: true },
  night: { top: "#08102a", bot: "#1d2a52", far: "#16213f", ground: "#262c3a", lamp: true, glow: "#ffc86b", rainy: false },
  golden: { top: "#f2a65a", bot: "#ffe3ad", far: "#c59a6d", ground: "#b9966c", lamp: false, glow: "#fff0c0", rainy: false },
  sunset: { top: "#ff7a45", bot: "#ffc980", far: "#a8573f", ground: "#8a6a5e", lamp: true, glow: "#ffd27a", rainy: false },
  dusk: { top: "#34466f", bot: "#e5a56c", far: "#4b5a80", ground: "#5f5964", lamp: true, glow: "#ffd27a", rainy: false },
};

type SP = { p: Pal; pan: number; t: number; id: string; wet: boolean; plane?: boolean };

const Street: React.FC<SP> = ({ p, pan, t, id, wet, plane }) => {
  const shops: [number, number, string][] = [[-100, 520, "#c98f5b"], [450, 280, "#6f8fa8"], [1230, 330, "#b5666a"], [1580, 400, "#7f9a6b"]];
  const dr = (t * 80) % 2400;
  return (
    <g>
      <rect width={1920} height={1080} fill={`url(#sky-${id})`} />
      {plane && (
        <g transform={`translate(${dr - 240} ${300 - dr * 0.04})`} fill="#eef2f8">
          <ellipse rx={64} ry={9} />
          <path d="M-8 0 L-44 -34 L-26 -34 L22 0 Z M-8 0 L-44 34 L-26 34 L22 0 Z M-54 -2 L-72 -26 L-60 -26 L-40 -2 Z" />
        </g>
      )}
      <g transform={`translate(${pan * 0.25} 0)`} fill={p.far}>
        {Array.from({ length: 17 }, (_, i) => {
          const w = 110 + rnd(i) * 70;
          const h = 180 + rnd(i + 9) * 300;
          return (
            <g key={i}>
              <rect x={i * 125 - 120} y={720 - h} width={w} height={h} />
              {Array.from({ length: 6 }, (_, j) => (
                <rect key={j} x={i * 125 - 106 + (j % 2) * 44} y={720 - h + 20 + Math.floor(j / 2) * 46} width={22} height={26}
                  fill={p.lamp && rnd(i * 7 + j) > 0.55 ? "#ffd27a" : "#000"} opacity={p.lamp ? 0.9 : 0.1} />
              ))}
            </g>
          );
        })}
      </g>
      <g transform={`translate(${pan * 0.5} 0)`}>
        <g fill="#2b4a3a" opacity={0.92}>
          <circle cx={330} cy={470} r={170} /><circle cx={410} cy={540} r={130} />
          <circle cx={1560} cy={450} r={190} /><circle cx={1650} cy={520} r={140} />
        </g>
        {shops.map(([x, w, c], i) => (
          <g key={i} stroke="#2b1a10" strokeWidth={4}>
            <rect x={x} y={330} width={w} height={400} fill={c} />
            <rect x={x} y={318} width={w} height={22} fill="#00000033" />
            <rect x={x + 20} y={360} width={w - 40} height={58} fill={["#d9a94a", "#e8e0c8", "#4a7c59", "#c2455f"][i]} />
            {[0, 1].map((j) => (
              <rect key={j} x={x + 30 + j * ((w - 100) / 1)} y={440} width={50} height={60}
                fill={p.lamp ? "#ffd27a" : "#9bb7c9"} />
            ))}
            <rect x={x + 15} y={520} width={w - 30} height={210} fill="#7d838a" />
            <path d={Array.from({ length: 14 }, (_, j) => `M${x + 15} ${534 + j * 15} H${x + w - 15}`).join(" ")} stroke="#5d636a" strokeWidth={2} />
          </g>
        ))}
        <g stroke="#2b1a10" strokeWidth={4}>
          <path d="M740 430 H1200 L1230 500 H710 Z" fill="#7d4a35" />
          <path d={Array.from({ length: 12 }, (_, j) => `M${745 + j * 40} 432 L${728 + j * 42} 498`).join(" ")} stroke="#5a3322" />
          <rect x={750} y={500} width={16} height={230} fill="#4a2f1f" />
          <rect x={1160} y={500} width={16} height={230} fill="#4a2f1f" />
          <rect x={780} y={620} width={380} height={110} fill="#6b4a2f" />
          <rect x={770} y={606} width={400} height={22} fill="#a37246" />
          <ellipse cx={900} cy={588} rx={46} ry={32} fill="#8e989e" />
          <path d={`M900 556 q-22 -40 0 -80 t0 -${80 + Math.sin(t * 3) * 14}`} stroke="white" fill="none" opacity={0.55} />
          {[1000, 1040, 1080].map((x) => <rect key={x} x={x} y={574} width={26} height={32} fill="#d9e6e2" />)}
        </g>
        <g>
          <rect x={1200} y={380} width={14} height={350} fill="#222" />
          <path d="M1207 384 Q1207 350 1160 350" stroke="#222" strokeWidth={12} fill="none" />
          <ellipse cx={1150} cy={356} rx={34} ry={14} fill="#333" />
          {p.lamp && <circle cx={1150} cy={380} r={230} fill={`url(#glow-${id})`} />}
        </g>
      </g>
      <rect y={700} width={1920} height={380} fill={p.ground} />
      <rect y={700} width={1920} height={22} fill="#00000044" />
      <path d={`M0 800 H1920 M0 920 H1920 M0 1050 H1920 ${Array.from({ length: 16 }, (_, i) => `M${i * 160} 700 L${960 + (i * 160 - 960) * 1.7} 1080`).join(" ")}`}
        stroke="#00000033" strokeWidth={3} />
      {(wet || p.rainy) && [[700, 880, 190], [1300, 960, 250], [1000, 1030, 200]].map(([x, y, r], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={r} ry={26} fill={p.bot} opacity={0.55} />
          {[0, 1].map((j) => {
            const c = (t * 0.9 + j * 0.5 + i * 0.3) % 1;
            return <ellipse key={j} cx={x + 20 * i} cy={y} rx={r * 0.4 * c} ry={8 * c} fill="none" stroke="#fff" opacity={0.6 * (1 - c)} />;
          })}
        </g>
      ))}
    </g>
  );
};

const Tea: React.FC<SP> = ({ p, pan, t, id, wet }) => (
  <g>
    <rect width={1920} height={1080} fill="#6b4630" />
    {Array.from({ length: 17 }, (_, i) => <path key={i} d={`M${i * 120} 0 V780`} stroke="#4f3220" strokeWidth={3} />)}
    <rect width={1920} height={120} fill="#3d2616" />
    <g transform={`translate(${pan * 0.4} 0)`}>
      <rect x={1330} y={160} width={400} height={330} fill="#2a2018" />
      <rect x={1346} y={176} width={368} height={298} fill={`url(#sky-${id})`} />
      <path d="M1530 176 V474 M1346 325 H1714" stroke="#2a2018" strokeWidth={10} />
      {(wet || p.rainy || true) && Array.from({ length: 14 }, (_, i) => (
        <path key={i} d={`M${1360 + i * 26} ${176 + ((i * 61 + t * 500) % 270)} l-5 28`} stroke="#cfe6ff" strokeWidth={2} opacity={0.6} />
      ))}
      {[300, 450].map((y) => (
        <g key={y}>
          <rect x={240} y={y} width={860} height={16} fill="#2e1c10" />
          {Array.from({ length: 10 }, (_, j) => (
            <rect key={j} x={270 + j * 80} y={y - 52} width={46} height={52} fill={["#c2455f", "#d9a94a", "#4a7c59", "#e8e0c8", "#6f8fa8"][j % 5]} stroke="#2b1a10" strokeWidth={3} />
          ))}
        </g>
      ))}
      <path d="M780 0 V205" stroke="#222" strokeWidth={4} />
      <circle cx={780} cy={225} r={22} fill="#fff3b0" />
      <circle cx={780} cy={225} r={200} fill={`url(#glow-${id})`} />
    </g>
    <rect x={200} y={640} width={980} height={140} fill="#7b5232" stroke="#2b1a10" strokeWidth={4} />
    <rect x={185} y={622} width={1010} height={26} fill="#a37246" stroke="#2b1a10" strokeWidth={4} />
    <ellipse cx={520} cy={595} rx={52} ry={36} fill="#8e989e" stroke="#2b1a10" strokeWidth={4} />
    <path d={`M520 558 q-24 -44 0 -88 t0 -${88 + Math.sin(t * 3) * 14}`} stroke="white" fill="none" opacity={0.55} strokeWidth={4} />
    {[700, 750, 800, 850].map((x) => <rect key={x} x={x} y={586} width={28} height={36} fill="#d9e6e2" stroke="#2b1a10" strokeWidth={3} />)}
    <rect y={780} width={1920} height={300} fill="#3a2a22" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M0 ${800 + i * 45} H1920`} stroke="#2a1d17" strokeWidth={3} />)}
  </g>
);

const Factory: React.FC<SP & { closed: boolean }> = ({ p, pan, t, id, closed }) => (
  <g>
    <rect width={1920} height={1080} fill={`url(#sky-${id})`} />
    <g transform={`translate(${pan * 0.2} 0)`}><path d="M0 700 Q300 560 600 660 T1200 640 T1920 680 V760 H0 Z" fill={p.far} /></g>
    <g transform={`translate(${pan * 0.5} 0)`}>
      {[0, 1, 2].map((i) => {
        const x0 = 300 + i * 470;
        return (
          <g key={i} stroke="#2b1a10" strokeWidth={5}>
            <rect x={x0} y={520} width={400} height={240} fill={closed ? "#4b4038" : "#8a6a4c"} />
            <path d={`M${x0} 520 L${x0} 440 L${x0 + 100} 520 L${x0 + 100} 440 L${x0 + 200} 520 L${x0 + 200} 440 L${x0 + 300} 520 L${x0 + 300} 440 L${x0 + 400} 520 Z`} fill={closed ? "#3a312b" : "#6b4c2c"} />
            <rect x={x0 + 330} y={200} width={56} height={320} fill="#9a4a35" />
            <rect x={x0 + 330} y={260} width={56} height={26} fill="#eee" strokeWidth={0} />
            {[0, 1, 2].map((j) => <rect key={j} x={x0 + 40 + j * 110} y={600} width={70} height={60} fill={closed ? "#222" : "#ffd27a"} />)}
            {!closed && [0, 1, 2, 3, 4].map((j) => {
              const c = (t * 40 + j * 52) % 260;
              return <circle key={j} cx={x0 + 358 + Math.sin(c * 0.05 + j) * 20 + c * 0.3} cy={200 - c} r={22 + c * 0.12} fill="#d8d3cc" opacity={0.6 * (1 - c / 260)} strokeWidth={0} />;
            })}
          </g>
        );
      })}
    </g>
    <rect y={740} width={1920} height={340} fill={p.ground} />
    <g stroke="#1b1b1b" strokeWidth={8}>
      <rect x={760} y={540} width={40} height={220} fill="#444" />
      <rect x={1120} y={540} width={40} height={220} fill="#444" />
      {closed ? (
        <g>
          <path d={Array.from({ length: 9 }, (_, i) => `M${805 + i * 34} 560 V750`).join(" ")} />
          <path d="M800 600 L1120 700 M1120 600 L800 700" stroke="#9aa3a8" strokeWidth={10} />
          <rect x={940} y={640} width={50} height={44} rx={6} fill="#d9a94a" />
        </g>
      ) : (
        <g><path d="M760 560 L640 740 M1160 560 L1280 740" /></g>
      )}
    </g>
  </g>
);

const Office: React.FC<SP> = ({ pan, id }) => (
  <g>
    <rect width={1920} height={1080} fill="#4a3322" />
    <g transform={`translate(${pan * 0.3} 0)`}>
      <rect x={1180} y={140} width={420} height={380} fill="#d9b574" stroke="#2b1a10" strokeWidth={6} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={1190} y={150 + i * 31} width={400} height={14} fill="#8a6a3a" />)}
      <rect x={200} y={180} width={500} height={420} fill="#3a2616" stroke="#2b1a10" strokeWidth={5} />
      {Array.from({ length: 4 }, (_, i) => (
        <g key={i}>
          <rect x={200} y={180 + i * 105} width={500} height={10} fill="#241509" />
          {Array.from({ length: 8 }, (_, j) => <rect key={j} x={220 + j * 58} y={190 + i * 105 + (j % 3) * 8} width={40} height={85 - (j % 3) * 8} fill={["#7a2e2e", "#2e4a7a", "#4a6b3a", "#c9a24a"][(i + j) % 4]} />)}
        </g>
      ))}
    </g>
    <path d="M900 0 V230" stroke="#222" strokeWidth={4} />
    <path d="M840 230 L960 230 L1100 560 L700 560 Z" fill={`url(#glow-${id})`} opacity={0.5} />
    <rect y={780} width={1920} height={300} fill="#2a1b12" />
  </g>
);

const Hospital: React.FC<SP> = ({ pan, t }) => (
  <g>
    <rect width={1920} height={1080} fill="#cfe3e8" />
    <rect y={560} width={1920} height={220} fill="#9fc7b5" />
    <g transform={`translate(${pan * 0.3} 0)`}>
      <rect x={1250} y={150} width={420} height={330} fill="#f4fbff" stroke="#6b8a96" strokeWidth={8} />
      <path d="M1460 150 V480 M1250 315 H1670" stroke="#6b8a96" strokeWidth={6} />
      <circle cx={600} cy={240} r={70} fill="#fff" stroke="#6b8a96" strokeWidth={8} />
      <path d="M600 240 V190 M600 240 L640 262" stroke="#333" strokeWidth={6} />
      <rect x={1050} y={340} width={110} height={90} rx={8} fill="#1a2a2a" stroke="#6b8a96" strokeWidth={5} />
      <path d={`M1062 388 h20 l8 -34 l12 60 l10 -26 h26`} stroke="#4dff9a" strokeWidth={4} fill="none"
        strokeDasharray="200" strokeDashoffset={-(t * 120) % 200} />
      <path d="M1330 500 V780" stroke="#9aa3a8" strokeWidth={10} />
      <rect x={1300} y={520} width={60} height={90} rx={12} fill="#cfeaff" stroke="#6b8a96" strokeWidth={4} />
    </g>
    <rect y={780} width={1920} height={300} fill="#8aa3ad" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M0 ${800 + i * 50} H1920`} stroke="#7a929c" strokeWidth={3} />)}
  </g>
);

const Door: React.FC<SP> = ({ p, pan, id }) => (
  <g>
    <rect width={1920} height={1080} fill={`url(#sky-${id})`} />
    <g transform={`translate(${pan * 0.4} 0)`} stroke="#2b1a10" strokeWidth={5}>
      <rect x={300} y={230} width={1320} height={540} fill="#b89a78" />
      <path d="M270 230 L960 130 L1650 230 Z" fill="#7d3c2e" />
      <rect x={860} y={330} width={200} height={440} fill="#5a3a26" />
      <path d="M960 330 V770 M880 400 H940 M980 400 H1040" stroke="#2b1a10" />
      <rect x={430} y={360} width={200} height={190} fill={p.lamp ? "#ffd27a" : "#9bb7c9"} />
      <path d="M530 360 V550 M430 455 H630" />
      <rect x={1230} y={360} width={200} height={190} fill={p.lamp ? "#ffd27a" : "#9bb7c9"} />
      <circle cx={1010} cy={560} r={9} fill="#d9a94a" />
      <circle cx={960} cy={300} r={170} fill={`url(#glow-${id})`} stroke="none" />
    </g>
    <rect y={760} width={1920} height={320} fill="#6f6048" />
    <rect x={820} y={750} width={280} height={30} fill="#9a8a70" stroke="#2b1a10" strokeWidth={4} />
  </g>
);

const Room: React.FC<SP> = ({ pan, id }) => (
  <g>
    <rect width={1920} height={1080} fill="#1b2547" />
    <g transform={`translate(${pan * 0.3} 0)`}>
      <rect x={1330} y={140} width={340} height={420} fill="#9fb4e8" opacity={0.85} stroke="#0e1530" strokeWidth={8} />
      <path d="M1500 140 V560" stroke="#0e1530" strokeWidth={6} />
      <path d="M1290 130 Q1360 340 1300 580 H1250 V130 Z M1710 130 Q1640 340 1700 580 H1750 V130 Z" fill="#3a3f78" />
      <rect x={140} y={540} width={760} height={230} rx={20} fill="#3e4c8a" stroke="#0e1530" strokeWidth={5} />
      <rect x={120} y={400} width={60} height={370} fill="#2a2f5a" />
      <ellipse cx={260} cy={540} rx={110} ry={40} fill="#e8ecff" />
      <rect x={980} y={640} width={170} height={140} fill="#2f2a52" stroke="#0e1530" strokeWidth={5} />
      <circle cx={1060} cy={590} r={40} fill="#ffd27a" opacity={0.9} />
      <circle cx={1060} cy={590} r={190} fill={`url(#glow-${id})`} opacity={0.6} />
    </g>
    <rect y={780} width={1920} height={300} fill="#10172e" />
  </g>
);

const Apt: React.FC<SP> = ({ pan, t }) => (
  <g>
    <rect width={1920} height={1080} fill="#1f1d2b" />
    <g transform={`translate(${pan * 0.3} 0)`}>
      <rect x={260} y={140} width={900} height={560} fill="#0b1230" stroke="#0e0e18" strokeWidth={10} />
      {Array.from({ length: 22 }, (_, i) => {
        const h = 120 + rnd(i) * 300;
        return (
          <g key={i}>
            <rect x={270 + i * 40} y={700 - h} width={36} height={h} fill="#141a3d" />
            {Array.from({ length: 5 }, (_, j) => <rect key={j} x={276 + i * 40 + (j % 2) * 14} y={710 - h + 16 + j * 40} width={9} height={12} fill={rnd(i * 5 + j + Math.floor(t * 0.2)) > 0.5 ? "#ffd27a" : "#2a3260"} />)}
          </g>
        );
      })}
      <path d="M200 130 Q290 400 220 710 H160 V130 Z M1220 130 Q1130 400 1200 710 H1260 V130 Z" fill="#5a2f4a" />
      <rect x={1300} y={560} width={420} height={220} rx={30} fill="#3a3560" stroke="#0e0e18" strokeWidth={5} />
      <rect x={1280} y={480} width={80} height={300} rx={30} fill="#3a3560" />
      <circle cx={1760} cy={600} r={70} fill="#2f6b4a" />
    </g>
    <rect y={780} width={1920} height={300} fill="#14121f" />
  </g>
);

const Lounge: React.FC<SP> = ({ pan, id }) => (
  <g>
    <rect width={1920} height={1080} fill="#c7a37a" />
    <g transform={`translate(${pan * 0.3} 0)`}>
      <path d="M300 640 V300 Q500 120 700 300 V640 Z" fill={`url(#sky-${id})`} stroke="#6b4a2a" strokeWidth={12} />
      <path d="M500 190 V640" stroke="#6b4a2a" strokeWidth={8} />
      {[[900, 220], [1030, 260], [1160, 220]].map(([x, y], i) => <rect key={i} x={x} y={y} width={100} height={130} fill="#e8d8b8" stroke="#6b4a2a" strokeWidth={8} />)}
      <rect x={1100} y={500} width={560} height={240} rx={40} fill="#4a2f2f" stroke="#2b1a10" strokeWidth={5} />
      <rect x={1080} y={430} width={90} height={310} rx={40} fill="#4a2f2f" />
      <path d="M1780 280 V740" stroke="#222" strokeWidth={10} />
      <circle cx={1780} cy={270} r={44} fill="#ffe29a" />
      <circle cx={1780} cy={270} r={200} fill={`url(#glow-${id})`} />
    </g>
    <rect y={760} width={1920} height={320} fill="#6a4a35" />
    <ellipse cx={900} cy={920} rx={520} ry={80} fill="#8a3a3a" opacity={0.8} />
  </g>
);

type BgProps = { id: string; scene: string; mood: string; pan: number; t: number; wet: boolean; plane: boolean };

export const SceneBg: React.FC<BgProps> = ({ id, scene, mood, pan, t, wet, plane }) => {
  const { width, height } = useVideoConfig();
  const p = PAL[mood] ?? PAL.dusk;
  const sp: SP = { p, pan, t, id, wet, plane };
  return (
    <AbsoluteFill>
      <svg width={width} height={height} viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={p.top} />
            <stop offset="0.65" stopColor={p.bot} />
          </linearGradient>
          <radialGradient id={`glow-${id}`}>
            <stop offset="0" stopColor={p.glow} stopOpacity="0.85" />
            <stop offset="1" stopColor={p.glow} stopOpacity="0" />
          </radialGradient>
        </defs>
        {scene === "street" && <Street {...sp} />}
        {scene === "tea" && <Tea {...sp} />}
        {scene === "factory" && <Factory {...sp} closed={false} />}
        {scene === "factory_closed" && <Factory {...sp} closed />}
        {scene === "office" && <Office {...sp} />}
        {scene === "hospital" && <Hospital {...sp} />}
        {scene === "door" && <Door {...sp} />}
        {scene === "room" && <Room {...sp} />}
        {scene === "apt" && <Apt {...sp} />}
        {scene === "lounge" && <Lounge {...sp} />}
      </svg>
    </AbsoluteFill>
  );
};