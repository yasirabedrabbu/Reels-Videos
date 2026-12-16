import { Audio } from "@remotion/media";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Captions } from "./Captions";
import { Dust, Glow, Rain, TextOverlay, Vignette } from "./Fx";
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

const ShotView = ({ shot, dur, first, mouth }: {
  shot: ShotData; dur: number; first: boolean; mouth: number[];
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const vertical = height > width;
  const fx = shot.fx.split(",");
  const p = ease(Math.min(1, frame / dur));
  const m = MOVES[shot.move] ?? MOVES.push;
  const mix = (a: number, b: number) => a + (b - a) * p;
  const level = mouth[Math.floor((shot.start + frame / fps) * 30)] ?? 0;
  const scale = mix(m[0], m[1]) + level * 0.0025;
  const opacity = first ? 1 : interpolate(frame, [0, FADE], [0, 1], { extrapolateRight: "clamp" });
  const filter = fx.includes("sepia")
    ? "sepia(0.85) contrast(1.05) saturate(0.9) brightness(0.95)"
    : "contrast(1.06) saturate(1.08)";
  const t = frame / fps;
  const flash = Math.max(0, 1 - frame / 14) * (fx.includes("flash") ? 0.85 : 0)
    + (fx.includes("storm") && (t + 2) % 3.5 < 0.12 ? 0.5 : 0);

  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden" }}>
      <Img
        src={staticFile(`shots/${shot.id}_${vertical ? "v" : "h"}.jpg`)}
        style={{
          width: "100%", height: "100%", objectFit: "cover", filter,
          transform: `translate(${mix(m[2], m[3])}%, ${mix(m[4], m[5])}%) scale(${scale})`,
        }}
      />
      {fx.includes("rain") && <Rain />}
      {fx.includes("glow") && <Glow />}
      <Dust />
      {flash > 0 && <AbsoluteFill style={{ background: "white", opacity: flash }} />}
      {shot.text && shot.tstyle && <TextOverlay style={shot.tstyle} text={shot.text} />}
    </AbsoluteFill>
  );
};

export const Part = ({ part }: { part: number }) => {
  const data = timeline[part - 1];
  const shots = shotsOf(part);

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {shots.map((s, i) => {
        const dur = Math.max(1, Math.round((s.end - s.start) * FPS)) + FADE;
        return (
          <Sequence key={s.id} from={Math.round(s.start * FPS)} durationInFrames={dur}>
            <ShotView shot={s} dur={dur} first={i === 0} mouth={data.mouth} />
          </Sequence>
        );
      })}
      <Vignette />

      <Audio src={staticFile(`part${part}.wav`)} />
      <Audio src={staticFile("bgm.wav")} loop volume={0.2} />
      {data.cues.map((cue, i) => (
        <Sequence key={i} from={Math.round(cue.time * FPS)} layout="none">
          <Audio src={staticFile(`${cue.sound}.wav`)} volume={0.45} />
        </Sequence>
      ))}
      {part === 1 && (
        <Sequence durationInFrames={3 * FPS} layout="none">
          <Audio src={staticFile("heartbeat.wav")} volume={0.5} />
        </Sequence>
      )}

      <Captions captions={data.captions} />
    </AbsoluteFill>
  );
};