import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { Character } from "./rig/Character";
import { buildFor } from "./rig/build";
import { CAST } from "./rig/cast";
import type { ArmPose } from "./rig/pose";
import { Car, Desk, renderItems } from "./Props";
import { SceneBg } from "./Scenes";
import { CLOSED, blendAt } from "./lib/lipsync";
import { speakersAt, type Timeline } from "./lib/timeline";
import type { ShotData } from "./data";

const SIZE: Record<string, number> = { wide: 0.42, medium: 0.78, close: 1.75, xclose: 3.3 };
const HEAD: Record<string, number> = { wide: 0.5, medium: 0.14, close: 0.08, xclose: -0.05 };

type Hold = { l?: ArmPose; r?: ArmPose };
const HOLDS: Record<string, Hold> = {
  umbrella: { r: { u: 20, f: 165 } },
  bagarm: { l: { u: 6, f: 10 } },
  phoneup: { r: { u: 30, f: 140 } },
  paperarm: { r: { u: 14, f: 60 } },
  clasp: { l: { u: 40, f: 250 }, r: { u: 40, f: 250 } },
  point: { r: { u: 75, f: 82 } },
  hug: { l: { u: 80, f: 200 }, r: { u: 80, f: 200 } },
  reach: { l: { u: 110, f: 110 }, r: { u: 110, f: 110 } },
  trolley: { r: { u: 20, f: 32 } },
};
const mergeHolds = (names: string | null): Hold | undefined =>
  names ? names.split(",").reduce<Hold>((acc, n) => ({ ...acc, ...(HOLDS[n] ?? {}) }), {}) : undefined;
const ease = (p: number) => p * p * (3 - 2 * p);

type Props = { shot: ShotData; tl: Timeline; shapes: string; t: number; now: number; pan: number; seed: string };

export const Stage: React.FC<Props> = ({ shot, tl, shapes, t, now, pan, seed }) => {
  const { width: W, height: H } = useVideoConfig();
  const dur = Math.max(0.1, shot.end - shot.start);
  const k = Math.min(1, now / dur);
  const s = ((SIZE[shot.cam] ?? 0.78) * H) / 990;
  const gy = H * (HEAD[shot.cam] ?? 0.14) + s * 990;
  const speakers = speakersAt(tl, t);
  const blend = blendAt(shapes, t);

  const propNode = (p: ShotData["props"][number], i: number) => {
    const x = (p.x0 + (p.x1 - p.x0) * ease(k)) * W;
    if (p.kind === "car") {
      const dir = p.x1 >= p.x0 ? 1 : -1;
      return (
        <g key={`p${i}`} transform={`translate(${x} ${gy - (p.back ? s * 40 : 0)}) scale(${s * 0.5 * dir} ${s * 0.5})`}>
          <Car lights={p.lights} id={`${shot.id}-${i}`} />
        </g>
      );
    }
    return (
      <g key={`p${i}`} transform={`translate(${x} ${gy}) scale(${s})`}>
        <Desk />
      </g>
    );
  };

  return (
    <AbsoluteFill>
      <SceneBg id={shot.id} scene={shot.scene} mood={shot.mood} pan={pan} t={t}
        wet={shot.fx.includes("rain")} plane={shot.fx.includes("plane")} />
      <AbsoluteFill>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          {shot.props.map((p, i) => (p.back ? propNode(p, i) : null))}
          {shot.cast.map((a, i) => {
            const def = CAST[a.who];
            if (!def) return null;
            const b = buildFor(def);
            const xr = a.walk ? a.walk[0] + (a.walk[1] - a.walk[0]) * ease(k) : a.x;
            const hop = a.walk && k < 1 ? Math.abs(Math.sin(now * 8)) * 18 : 0;
            const sit = a.pose === "sit";
            const bench = (a.item ?? "").includes("bench");
            const dy = sit ? (bench ? 125 : 255) : -hop;
            const seatY = bench ? -130 : 0;
            const mouth = speakers.includes(def.id) ? blend : CLOSED;
            const cid = `clip-${shot.id}-${i}`;
            return (
              <g key={`${a.who}-${i}`}
                transform={`translate(${(xr * W).toFixed(1)} ${gy.toFixed(1)}) scale(${(s * b.height).toFixed(4)}) rotate(${a.lean})`}>
                <clipPath id={cid}>
                  <rect x={-700} y={-1700} width={1400} height={1700 + seatY} />
                </clipPath>
                {renderItems(a.item, "back", def)}
                <g clipPath={sit ? `url(#${cid})` : undefined}>
                  <g transform={`translate(0 ${dy})`}>
                    <Character def={def} tl={tl} t={t} mouth={mouth} seed={seed} hold={mergeHolds(a.hold)} />
                  </g>
                </g>
                {sit && !bench && <ellipse cx={0} cy={-18} rx={150} ry={42} fill={def.outfit.bottom} />}
                {renderItems(a.item, "front", def)}
              </g>
            );
          })}
          {shot.props.map((p, i) => (p.back ? null : propNode(p, i)))}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};