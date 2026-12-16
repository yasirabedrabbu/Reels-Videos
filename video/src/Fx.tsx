import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "./Captions";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Rain = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  const layer = (count: number, speed: number, len: number, w: number, op: number, seed: number) =>
    Array.from({ length: count }, (_, i) => {
      const x = (((i * 977 + seed * 131) % 1000) / 1000) * (width + 200) - 100;
      const y = ((((i * 613 + seed * 71) % 1000) / 1000) * height + t * speed) % (height + len) - len;
      return (
        <path key={`${seed}-${i}`} d={`M${x} ${y} l${-len * 0.25} ${len}`} stroke="#d6e8ff"
          strokeWidth={w} opacity={op} strokeLinecap="round" />
      );
    });
  return (
    <AbsoluteFill>
      <svg width={width} height={height}>
        {layer(90, 1800, 70, 2.5, 0.35, 1)}
        {layer(60, 2600, 110, 3.5, 0.45, 2)}
      </svg>
    </AbsoluteFill>
  );
};

export const Dust = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill>
      <svg width={width} height={height}>
        {Array.from({ length: 26 }, (_, i) => {
          const x = (((i * 373) % 1000) / 1000) * width + Math.sin(t * 0.6 + i) * 30;
          const raw = ((((i * 211) % 1000) / 1000) * height - t * (20 + (i % 5) * 8)) % height;
          const y = raw < 0 ? raw + height : raw;
          return <circle key={i} cx={x} cy={y} r={2 + (i % 3)} fill="white" opacity={0.12 + 0.1 * Math.sin(t * 2 + i)} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const Glow = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = 0.28 + 0.1 * Math.sin((frame / fps) * 2.2);
  return (
    <AbsoluteFill style={{
      mixBlendMode: "screen", opacity: o,
      background: "radial-gradient(circle at 50% 40%, rgba(255,190,90,0.85), rgba(255,140,40,0) 62%)",
    }} />
  );
};

export const Vignette = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }} />
);

export const TextOverlay = ({ style, text }: { style: string; text: string }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  const vertical = height > width;

  if (style === "hook") {
    if (t > 3) return null;
    return (
      <AbsoluteFill style={{
        alignItems: "center", justifyContent: "flex-start", paddingTop: height * 0.12,
        opacity: interpolate(t, [0, 0.3, 2.6, 3], [0, 1, 1, 0], clamp),
      }}>
        <div style={{
          fontFamily, fontWeight: 700, fontSize: vertical ? 96 : 72, color: "#ffd800", textAlign: "center",
          maxWidth: width * 0.86, lineHeight: 1.3, WebkitTextStroke: "14px black", paintOrder: "stroke fill",
        }}>{text}</div>
      </AbsoluteFill>
    );
  }

  if (style === "engrave") {
    const pop = spring({ frame, fps, config: { damping: 16 } });
    return (
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{
          fontFamily, fontWeight: 700, fontSize: vertical ? 84 : 62, lineHeight: 1.5, textAlign: "center",
          whiteSpace: "pre-line", color: "#fff1c4", opacity: interpolate(t, [0.1, 0.8], [0, 1], clamp),
          textShadow: "0 0 30px #ffb300, 0 0 70px #ff8a00", transform: `scale(${0.85 + 0.15 * pop})`,
        }}>{text}</div>
      </AbsoluteFill>
    );
  }

  if (style === "subscribe") {
    return (
      <AbsoluteFill style={{
        background: "rgba(10,5,20,0.5)", alignItems: "center", justifyContent: "center", gap: 50,
        opacity: interpolate(t, [0, 0.4], [0, 1], clamp),
      }}>
        <div style={{
          fontFamily, fontWeight: 700, fontSize: vertical ? 130 : 100, color: "#ffd800",
          WebkitTextStroke: "12px black", paintOrder: "stroke fill",
        }}>{text}</div>
        <div style={{
          fontFamily, fontWeight: 700, fontSize: 60, color: "white", background: "#e0242f",
          padding: "28px 70px", borderRadius: 999, transform: `scale(${1 + 0.05 * Math.sin(t * 6)})`,
        }}>সাবস্ক্রাইব করুন</div>
      </AbsoluteFill>
    );
  }
  return null;
};