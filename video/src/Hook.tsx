import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "./Captions";
import { Watch } from "./Watch";

export const Hook = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const beat = 1 + 0.06 * Math.max(0, Math.sin((frame / fps) * Math.PI * 2));

  return (
    <AbsoluteFill style={{
      background: "#0b0f1a", alignItems: "center", justifyContent: "center", gap: 60,
    }}>
      <Audio src={staticFile("heartbeat.wav")} />
      <div style={{ transform: `scale(${beat})` }}>
        <Watch size={Math.min(width, height) * 0.55} />
      </div>
      <div style={{
        fontFamily, fontWeight: 700, fontSize: 80, color: "#ffd800",
        textAlign: "center", maxWidth: width * 0.85, lineHeight: 1.35,
      }}>
        ভিক্ষুকের হাতে ৫০ লাখের ঘড়ি?
      </div>
    </AbsoluteFill>
  );
};