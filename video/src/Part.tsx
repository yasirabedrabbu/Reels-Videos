import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Captions } from "./Captions";
import { Dust, Fireflies, Glow, Hearts, Rain, TextOverlay, Tint, Vignette } from "./Fx";
import { Insert } from "./Inserts";
import { Stage } from "./Stage";
import type { Timeline } from "./lib/timeline";
import { FPS, ShotData, shotsOf, timeline } from "./data";

const FADE = 10;
// [scale start, scale end, x start %, x end %, y start %, y end %]
const MOVES: Record<string, number[]> = {
  push: [1.04, 1.18, 0, 0, 0, 0],
  pull: [1.18, 1.04, 0, 0, 0, 0],
  left: [1.15, 1.15, 3, -3, 0, 0],
  right: [1.15, 1.15, -3, 3, 0, 0],
  up: [1.15, 1.15, 0, 0, 3, -3],
  down: [1.15, 1.15, 0, 0, -3, 3],
};
const ease = (p: number) => p * p * (3 - 2 * p);

type PartData = { lines: Timeline["lines"]; duration: number; mouth: string };

const ShotView = ({ shot, dur, first, tl, shapes, part }: {
  shot: ShotData; dur: number; first: boolean; tl: Timeline; shapes: string; part: number;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fx = shot.fx.split(",");
  const p = ease(Math.min(1, frame / dur));
  const now = frame / fps;
  const t = shot.start + now;
  const m = MOVES[shot.move] ?? MOVES.push;
  const mix = (a: number, b: number) => a + (b - a) * p;
  const zoom = mix(m[0], m[1]);
  const opacity = first ? 1 : interpolate(frame, [0, FADE], [0, 1], { extrapolateRight: "clamp" });
  const filter = fx.includes("sepia")
    ? "sepia(0.85) contrast(1.05) saturate(0.9) brightness(0.95)"
    : "contrast(1.05) saturate(1.08)";
  const pan = (shot.move === "left" ? mix(70, -70) : shot.move === "right" ? mix(-70, 70) : 0) + Math.sin(t * 0.4) * 18;
  const flash = Math.max(0, 1 - frame / 14) * (fx.includes("flash") ? 0.85 : 0)
    + (fx.includes("storm") && (t + 2) % 3.5 < 0.12 ? 0.5 : 0);
  const transform = shot.insert
    ? `translate(${mix(m[2], m[3])}%, ${mix(m[4], m[5])}%) scale(${zoom})`
    : `scale(${1 + (zoom - 1) * 0.6})`;

  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden" }}>
      <AbsoluteFill style={{ filter, transform, transformOrigin: "50% 60%" }}>
        {shot.insert ? (
          <Insert kind={shot.insert} id={shot.id} now={now} />
        ) : (
          <Stage shot={shot} tl={tl} shapes={shapes} t={t} now={now} pan={pan} seed={String(part)} />
        )}
      </AbsoluteFill>
      <Tint mood={shot.mood} />
      {fx.includes("rain") && <Rain />}
      {fx.includes("glow") && <Glow />}
      {fx.includes("fireflies") && <Fireflies />}
      {fx.includes("hearts") && <Hearts />}
      <Dust />
      {flash > 0 && <AbsoluteFill style={{ background: "white", opacity: flash }} />}
      {shot.text && shot.tstyle && <TextOverlay style={shot.tstyle} text={shot.text} />}
    </AbsoluteFill>
  );
};

export const Part = ({ part }: { part: number }) => {
  const data = timeline[part - 1] as unknown as PartData & { cues: { time: number; sound: string }[] };
  const tl: Timeline = { lines: data.lines, duration: data.duration };
  const shots = shotsOf(part);

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {shots.map((s, i) => {
        const dur = Math.max(1, Math.round((s.end - s.start) * FPS)) + FADE;
        return (
          <Sequence key={s.id} from={Math.round(s.start * FPS)} durationInFrames={dur}>
            <ShotView shot={s} dur={dur} first={i === 0} tl={tl} shapes={data.mouth} part={part} />
          </Sequence>
        );
      })}
      <Vignette />

      <Audio src={staticFile(`part${part}.wav`)} />
      <Audio src={staticFile("bgm.wav")} loop volume={0.2} />
      {data.cues.map((cue, i) => (
        <Sequence key={i} from={Math.round(cue.time * FPS)} layout="none">
          <Audio src={staticFile(`${cue.sound}.wav`)} volume={0.30} />
        </Sequence>
      ))}
      {part === 1 && (
        <Sequence durationInFrames={3 * FPS} layout="none">
          <Audio src={staticFile("heartbeat.wav")} volume={0.30} />
        </Sequence>
      )}
      <Captions captions={timeline[part - 1].captions} />
    </AbsoluteFill>
  );
};