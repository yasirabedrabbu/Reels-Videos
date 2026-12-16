import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "./Captions";
import { CAST } from "./rig/cast";
import { timeline } from "./data";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (s: number) => Math.round(clamp(((n >> s) & 255) * k, 0, 255));
  return `rgb(${c(16)},${c(8)},${c(0)})`;
};

type Cap = { start: number; end: number; text: string; speaker: string };

export const CaptionPill = ({ part }: { part: number }) => {
  const frame = useCurrentFrame();
  const { fps, width: W, height: H } = useVideoConfig();
  const t = frame / fps;
  const vertical = H > W;
  const caps = timeline[part - 1].captions as unknown as Cap[];
  const cap = caps.find((c) => t >= c.start && t < c.end);
  if (!cap) return null;

  const base = CAST[cap.speaker.toUpperCase()]?.outfit.top ?? "#2f6b4a";
  const pop = spring({ frame: frame - Math.round(cap.start * fps), fps, config: { damping: 14, stiffness: 220 } });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", alignItems: "center", justifyContent: "flex-end" }}>
      <div style={{
        marginBottom: vertical ? H * 0.2 : H * 0.045,
        transform: `scale(${0.85 + 0.15 * pop})`, opacity: Math.min(1, pop * 1.5),
        maxWidth: W * (vertical ? 0.86 : 0.7), textAlign: "center",
        padding: vertical ? "12px 34px" : "8px 28px", borderRadius: 44,
        background: shade(base, 0.55), border: `4px solid ${shade(base, 1.45)}`,
        boxShadow: "0 6px 18px rgba(0,0,0,0.35)",
        fontFamily, fontWeight: 700, fontSize: vertical ? 52 : 40, lineHeight: 1.35, color: "#fff6df",
      }}>
        {cap.text}
      </div>
    </AbsoluteFill>
  );
};