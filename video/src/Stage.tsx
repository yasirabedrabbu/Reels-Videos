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

// character er unchota = SIZE_H * video unchota (long), SIZE_W * video choura (reel e shimana)
const SIZE_H: Record<string, number> = { wide: 0.42, medium: 0.72, close: 1.75, xclose: 3.3 };
const SIZE_W: Record<string, number> = { wide: 0.55, medium: 0.95, close: 2.0, xclose: 3.6 };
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
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

type Props = { shot: ShotData; tl: Timeline; shapes: string; t: number; now: number; pan: number; seed: string };

export const Stage: React.FC<Props> = ({ shot, tl, shapes, t, now, pan, seed }) => {
  const { width: W, height: H } = useVideoConfig();
  const vertical = H > W;
  const dur = Math.max(0.1, shot.end - shot.start);
  const k = Math.min(1, now / dur);
  const farShot = shot.cam === "wide" || shot.cam === "medium";

  // koyjon, chhata ache kina dekhe size chhoto kora
  const n = shot.cast.length;
  const umbrella = shot.cast.some((a) => (a.item ?? "").includes("umbrella"));
  let fit = 1;
  if (farShot) {
    if (umbrella && shot.cam === "medium") fit *= 0.68;
    if (vertical) fit *= n >= 3 ? 0.62 : n === 2 ? 0.85 : 1;
  }
  const hSize = (SIZE_H[shot.cam] ?? 0.72) * H;
  const wSize = vertical ? (SIZE_W[shot.cam] ?? 0.95) * W : Infinity;
  const s = (Math.min(hSize, wSize) / 990) * fit;
  // pa mati te thake, niche caption er jaiga rakha
  const gy = farShot ? H * (vertical ? 0.7 : 0.8) : H * (HEAD[shot.cam] ?? 0.14) + s * 990;
  const X = (x: number) => (vertical ? clamp(0.5 + (x - 0.5) * 1.3, 0.14, 0.86) : x);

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
      <g key={`p${i}`} transform={`translate(${X(p.x0) * W} ${gy}) scale(${s})`}>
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
            const xr = X(a.walk ? a.walk[0] + (a.walk[1] - a.walk[0]) * ease(k) : a.x);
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
                {sit && !bench && (
                  <g stroke="#00000033" strokeWidth={3}>
                    <ellipse cx={0} cy={-22} rx={230} ry={52} fill={def.outfit.bottom} />
                    <ellipse cx={-150} cy={-62} rx={78} ry={56} fill={def.outfit.bottom} />
                    <ellipse cx={150} cy={-62} rx={78} ry={56} fill={def.outfit.bottom} />
                  </g>
                )}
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