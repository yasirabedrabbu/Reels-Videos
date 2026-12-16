import { loadFont } from "@remotion/google-fonts/HindSiliguri";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const { fontFamily } = loadFont("normal", {
  weights: ["700"],
  subsets: ["bengali", "latin"],
});

const KEYWORDS = ["রোলেক্স", "তালা", "থেমেছিল"];

type Caption = { start: number; end: number; text: string };

export const Captions = ({ captions }: { captions: Caption[] }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const current = captions.find((c) => frame >= c.start * fps && frame < c.end * fps);
  if (!current) return null;

  const pop = spring({ frame: frame - current.start * fps, fps, config: { damping: 14 } });
  const vertical = height > width;

  return (
    <AbsoluteFill style={{
      justifyContent: "flex-end", alignItems: "center",
      paddingBottom: vertical ? height * 0.22 : height * 0.08,
    }}>
      <div style={{
        fontFamily, fontWeight: 700, fontSize: vertical ? 76 : 62, lineHeight: 1.35,
        maxWidth: width * 0.86, textAlign: "center", color: "white",
        WebkitTextStroke: "14px black", paintOrder: "stroke fill",
        transform: `scale(${0.9 + 0.1 * pop})`,
      }}>
        {current.text.split(" ").map((word, i) => (
          <span key={i} style={{ color: KEYWORDS.some((k) => word.includes(k)) ? "#ffd800" : "white" }}>
            {word}{" "}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};