import React from "react";
import type { CharacterDef } from "./types";

type Draw = (d: CharacterDef) => React.ReactNode;
const ITEMS: Record<string, { back?: Draw; front?: Draw }> = {
  plate: {
    front: () => (
      <g>
        <ellipse cx={0} cy={18} rx={100} ry={25} fill="#8e989e" stroke="#2b2b2b" strokeWidth={4} />
        <ellipse cx={0} cy={15} rx={78} ry={15} fill="#c9d0d4" />
        <circle cx={-20} cy={14} r={6} fill="#d9a94a" />
        <circle cx={14} cy={17} r={6} fill="#bfc5c9" />
      </g>
    ),
  },
  umbrella: {
    front: () => (
      <g>
        <path d="M169 -794 L120 -1090" stroke="#222" strokeWidth={9} strokeLinecap="round" />
        <path d="M-210 -1090 Q120 -1420 450 -1090 Q370 -1060 285 -1090 Q202 -1050 120 -1090 Q38 -1050 -45 -1090 Q-130 -1060 -210 -1090 Z"
          fill="#24324f" stroke="#0f1830" strokeWidth={5} />
        <path d="M120 -1325 L-210 -1090 M120 -1325 L-45 -1090 M120 -1325 L120 -1090 M120 -1325 L285 -1090 M120 -1325 L450 -1090"
          stroke="#0f1830" strokeWidth={3} opacity={0.6} />
        <circle cx={120} cy={-1330} r={8} fill="#222" />
      </g>
    ),
  },
  bag: {
    front: () => (
      <g stroke="#2b1a10" strokeWidth={4}>
        <path d="M-160 -440 Q-125 -520 -90 -440" fill="none" strokeWidth={8} />
        <rect x={-180} y={-440} width={110} height={100} rx={12} fill="#7a533a" />
        <path d="M-180 -400 H-70" />
      </g>
    ),
  },
  trolley: {
    front: () => (
      <g stroke="#2b1a10" strokeWidth={4}>
        <path d="M209 -522 V-470" stroke="#555" strokeWidth={10} />
        <rect x={150} y={-480} width={115} height={456} rx={18} fill="#c2455f" />
        <path d="M185 -450 V-50 M230 -450 V-50" opacity={0.35} />
        <circle cx={175} cy={-16} r={17} fill="#222" />
        <circle cx={240} cy={-16} r={17} fill="#222" />
      </g>
    ),
  },
  paper: {
    front: () => (
      <g transform="rotate(8 244 -570)">
        <rect x={208} y={-650} width={76} height={104} fill="#f5ead2" stroke="#8d7a5a" strokeWidth={3} />
        <path d="M222 -625 H270 M222 -605 H270 M222 -585 H258" stroke="#8d7a5a" strokeWidth={3} />
      </g>
    ),
  },
  phone: {
    front: () => (
      <g transform="rotate(-12 252 -776)">
        <rect x={222} y={-846} width={62} height={108} rx={10} fill="#111" />
        <rect x={228} y={-838} width={50} height={90} rx={6} fill="#bfe3ff" />
      </g>
    ),
  },
  gift: {
    front: () => (
      <g stroke="#6b1a2b" strokeWidth={3}>
        <rect x={-50} y={-740} width={100} height={66} rx={6} fill="#c2455f" />
        <path d="M0 -740 V-674 M-50 -707 H50" stroke="#e8c26a" strokeWidth={8} />
      </g>
    ),
  },
  bundle: {
    front: () => (
      <g stroke="#3a2a1c" strokeWidth={4}>
        <ellipse cx={-125} cy={-440} rx={58} ry={50} fill="#8a6f55" />
        <path d="M-125 -490 Q-140 -520 -112 -515" fill="none" />
      </g>
    ),
  },
  bench: {
    front: () => (
      <g stroke="#3a2314" strokeWidth={4} fill="#8a5a32">
        <rect x={-330} y={-142} width={660} height={36} rx={6} />
        <rect x={-290} y={-106} width={26} height={106} />
        <rect x={264} y={-106} width={26} height={106} />
      </g>
    ),
  },
  blanket: {
    back: () => (
      <g>
        <rect x={-400} y={-740} width={800} height={740} rx={34} fill="#8a6a4c" />
        <ellipse cx={0} cy={-600} rx={190} ry={80} fill="#f4f6f8" />
      </g>
    ),
    front: () => (
      <g stroke="#9fb0ba" strokeWidth={4}>
        <path d="M-380 -300 Q-200 -350 0 -340 Q200 -350 380 -300 L380 0 H-380 Z" fill="#dfe8ee" />
        <path d="M-250 -300 Q-230 -150 -250 0 M0 -340 Q20 -160 0 0 M250 -300 Q270 -150 250 0" fill="none" opacity={0.5} />
      </g>
    ),
  },
};

export const renderItems = (names: string | null, where: "back" | "front", def: CharacterDef): React.ReactNode =>
  (names ?? "").split(",").filter(Boolean).map((n) => <g key={`${where}-${n}`}>{ITEMS[n]?.[where]?.(def)}</g>);

export const Car: React.FC<{ lights: boolean; id: string }> = ({ lights, id }) => (
  <g>
    <defs>
      <linearGradient id={`beam-${id}`} x1="0" x2="1">
        <stop offset="0" stopColor="#fff7c2" stopOpacity="0.7" />
        <stop offset="1" stopColor="#fff7c2" stopOpacity="0" />
      </linearGradient>
    </defs>
    <ellipse cx={0} cy={8} rx={800} ry={40} fill="#000" opacity={0.3} />
    {lights && <path d="M760 -270 L2200 -520 L2200 -20 L760 -220 Z" fill={`url(#beam-${id})`} />}
    <path d="M-700 -120 L-700 -260 Q-690 -330 -560 -340 L-300 -350 Q-150 -560 120 -560 L360 -540 Q520 -480 600 -350 L720 -330 Q780 -300 780 -200 L780 -120 Z"
      fill="#15171c" stroke="#000" strokeWidth={6} />
    <path d="M-260 -360 Q-140 -520 100 -520 L130 -360 Z M190 -360 L170 -520 L340 -510 Q440 -470 500 -360 Z" fill="#6f8aa6" />
    {[-420, 460].map((x) => (
      <g key={x}>
        <circle cx={x} cy={-90} r={115} fill="#0c0c0f" />
        <circle cx={x} cy={-90} r={55} fill="#8a8f96" />
      </g>
    ))}
    <ellipse cx={765} cy={-250} rx={26} ry={34} fill="#fff7c2" />
  </g>
);

export const Desk: React.FC = () => (
  <g stroke="#2b1a10" strokeWidth={4}>
    <rect x={-330} y={-315} width={660} height={315} fill="#4f331f" />
    <rect x={-360} y={-348} width={720} height={34} rx={6} fill="#7a5233" />
    <rect x={-120} y={-376} width={140} height={30} fill="#f5ead2" transform="rotate(-4 -50 -360)" />
    <path d="M60 -362 L150 -380" stroke="#1d3a8a" strokeWidth={8} strokeLinecap="round" />
  </g>
);