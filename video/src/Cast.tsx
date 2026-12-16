import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Character, Who } from "./Character";
import { timeline } from "./data";

const ORDER: Who[] = ["NARRATOR", "OLDMAN", "DAUGHTER", "SON"];

const PART_CAST: Record<number, Who[]> = {
  1: ["NARRATOR", "OLDMAN"],
  2: ["NARRATOR", "OLDMAN"],
  3: ["NARRATOR", "OLDMAN"],
  4: ["NARRATOR", "OLDMAN"],
  5: ["NARRATOR", "OLDMAN", "DAUGHTER"],
  6: ["NARRATOR", "OLDMAN", "DAUGHTER", "SON"],
};

export const Cast = ({ part }: { part: number }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const data = timeline[part - 1];
  const now = frame / fps;

  const started = data.captions.filter((c) => c.start <= now);
  const current = started[started.length - 1] ?? data.captions[0];
  const speaker = current.speaker as Who;
  const talking = now >= current.start && now < current.end;
  const mouth = data.mouth[Math.floor(now * 30)] ?? 0;

  const vertical = height > width;
  const previous = [...started].reverse().find((c) => c.speaker !== speaker)?.speaker as Who | undefined;
  const partner = previous ?? (speaker === "OLDMAN" ? "NARRATOR" : "OLDMAN");
  const visible = vertical ? [speaker, partner] : [...PART_CAST[part]];
  if (!visible.includes(speaker)) visible.push(speaker);
  visible.sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));

  const size = vertical ? height * 0.6 : height * 0.82;

  return (
    <AbsoluteFill style={{
      flexDirection: "row", alignItems: "flex-end", justifyContent: "space-evenly",
      paddingBottom: vertical ? height * 0.1 : height * 0.04,
    }}>
      {visible.map((who) => (
        <div key={who} style={{
          transform: `scale(${who === speaker ? 1.05 : 0.93})`,
          transformOrigin: "bottom center",
        }}>
          <Character who={who} height={size} mouth={mouth}
            talking={talking && who === speaker} emotion={current.emotion} />
        </div>
      ))}
    </AbsoluteFill>
  );
};